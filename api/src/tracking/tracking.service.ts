import { ConflictException, ForbiddenException, Injectable, Logger, NotFoundException, OnApplicationBootstrap, OnModuleDestroy, UnauthorizedException } from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { AuthUser } from '../common/decorators/current-user.decorator';
import { LiveBus } from '../platform/live';
import { PrismaService } from '../prisma/prisma.service';
import type { PositionBatch } from './tracking.schema';

export const TOKEN_PREFIX = 'trk_';

const OFFLINE_AFTER = 120_000;
const CHECK_EVERY = 30_000;
const MAX_AGE = 24 * 3_600_000;
const CLOCK_SLACK = 10_000;
/** A fix less exact than this is kept in the history but does not move the bus. */
const WORST_ACCURACY = 200;
const RUNNING = ['ONGOING', 'DELAYED'] as const;

interface Fix {
  lat: number;
  lng: number;
  accuracy: number;
  speed: number | null;
  at: Date;
}

const hash = (token: string) => createHash('sha256').update(token).digest('hex');

function metres(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 12_742_000 * Math.asin(Math.min(1, Math.sqrt(h)));
}

@Injectable()
export class TrackingService implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly log = new Logger('Tracking');
  private timer?: ReturnType<typeof setInterval>;

  constructor(
    private prisma: PrismaService,
    private live: LiveBus,
  ) {}

  onApplicationBootstrap(): void {
    this.timer = setInterval(() => void this.markOffline().catch((err) => this.log.error(err)), CHECK_EVERY);
  }

  onModuleDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  async markOffline(now = new Date()): Promise<void> {
    const silent = await this.prisma.ioTDevice.updateMany({
      where: { isOnline: true, OR: [{ lastPingAt: null }, { lastPingAt: { lt: new Date(now.getTime() - OFFLINE_AFTER) } }] },
      data: { isOnline: false },
    });
    if (silent.count) {
      this.live.touched('IoTDevice');
      this.live.touched('LiveBusLocation');
    }
  }

  /** The address phones can reach, written by start.sh when the tunnel opens. */
  async setup(): Promise<{ publicUrl: string | null }> {
    const given = process.env.PUBLIC_URL ?? (await readFile(join(process.cwd(), '.public-url'), 'utf8').catch(() => ''));
    const url = given.trim().replace(/\/+$/, '');
    return { publicUrl: /^https:\/\/[^\s/]+$/.test(url) ? url : null };
  }

  async phones() {
    const buses = await this.prisma.bus.findMany({
      where: { state: { not: 'RETIRED' } },
      orderBy: { busNumber: 'asc' },
      include: {
        phones: { where: { revokedAt: null }, orderBy: { createdAt: 'desc' }, take: 1 },
        devices: { include: { live: true } },
        routeAssignments: { where: { removedAt: null }, orderBy: { assignedAt: 'desc' }, take: 1, include: { route: { select: { name: true } } } },
        trips: { where: { state: { in: [...RUNNING] } }, orderBy: { actualStart: 'desc' }, take: 1, include: { route: { select: { name: true } } } },
      },
    });
    return {
      data: buses.map((b) => {
        const p = b.phones[0];
        const at = b.devices?.live;
        const fromPhone = !!p && at?.source === 'PHONE';
        return {
          busId: b.id,
          busNumber: b.busNumber,
          plate: b.registrationPlate,
          routeName: b.trips[0]?.route.name ?? b.routeAssignments[0]?.route.name ?? null,
          onTrip: b.trips.length > 0,
          phone: p ? { id: p.id, label: p.label, createdAt: p.createdAt, lastSeenAt: p.lastSeenAt } : null,
          recordedAt: fromPhone ? at.recordedAt : null,
          accuracy: fromPhone && at.accuracy !== null ? Number(at.accuracy) : null,
        };
      }),
    };
  }

  async connect(user: AuthUser, busId: string, label?: string) {
    const bus = await this.prisma.bus.findUnique({ where: { id: busId } });
    if (!bus) throw new NotFoundException({ message: 'That bus no longer exists', statusCode: 404 });
    if (bus.state === 'RETIRED') throw new ConflictException({ message: 'This bus is retired', statusCode: 409 });
    const token = TOKEN_PREFIX + randomBytes(24).toString('base64url');
    const now = new Date();
    const phone = await this.prisma.$transaction(async (tx) => {
      await tx.phoneTracker.updateMany({ where: { busId, revokedAt: null }, data: { revokedAt: now } });
      return tx.phoneTracker.create({ data: { busId, label: label || `Phone for ${bus.busNumber}`, tokenHash: hash(token), createdById: user.id } });
    });
    return { id: phone.id, token, busNumber: bus.busNumber, label: phone.label };
  }

  async disconnect(id: string): Promise<void> {
    const done = await this.prisma.phoneTracker.updateMany({ where: { id, revokedAt: null }, data: { revokedAt: new Date() } });
    if (!done.count) throw new NotFoundException({ message: 'That phone is already disconnected', statusCode: 404 });
  }

  private async phoneOf(token: string) {
    const phone = await this.prisma.phoneTracker.findUnique({ where: { tokenHash: hash(token) }, include: { bus: true } });
    if (!phone || phone.revokedAt) throw new UnauthorizedException({ message: 'This phone is not connected any more. Ask the transport office for a new QR code.', statusCode: 401 });
    return phone;
  }

  private async driverBus(user: AuthUser): Promise<string> {
    const account = await this.prisma.user.findUnique({ where: { id: user.id }, select: { email: true } });
    const driver = account && (await this.prisma.driver.findUnique({ where: { email: account.email } }));
    if (!driver) throw new ConflictException({ message: 'Your account is not linked to a driver record. Ask the office to use your sign-in email on it.', statusCode: 409 });
    const trip = await this.prisma.trip.findFirst({ where: { driverId: driver.id, state: { in: [...RUNNING] } }, orderBy: { actualStart: 'desc' } });
    if (trip) return trip.busId;
    const given = await this.prisma.busDriverAssignment.findFirst({ where: { driverId: driver.id, removedAt: null }, orderBy: { assignedAt: 'desc' } });
    if (!given) throw new ConflictException({ message: 'No bus is assigned to you yet. Ask the transport office.', statusCode: 409 });
    return given.busId;
  }

  /** Which bus a message is for: the one its link names, else the signed-in driver's own. */
  private async sender(token: string | undefined, user: AuthUser | undefined): Promise<{ busId: string; phoneId?: string; label?: string }> {
    if (token) {
      const phone = await this.phoneOf(token);
      return { busId: phone.busId, phoneId: phone.id, label: phone.label };
    }
    if (!user) throw new UnauthorizedException({ message: 'Open the link from the QR code, or sign in as a driver', statusCode: 401 });
    if (user.role !== 'DRIVER') throw new ForbiddenException({ message: 'Only drivers can share a bus location', statusCode: 403 });
    return { busId: await this.driverBus(user) };
  }

  private runningTrip(busId: string) {
    return this.prisma.trip.findFirst({ where: { busId, state: { in: [...RUNNING] } }, orderBy: { actualStart: 'desc' }, include: { route: { select: { id: true, name: true } } } });
  }

  async session(token: string | undefined, user: AuthUser | undefined) {
    const from = await this.sender(token, user);
    const [bus, trip, given] = await Promise.all([
      this.prisma.bus.findUniqueOrThrow({ where: { id: from.busId } }),
      this.runningTrip(from.busId),
      this.prisma.busRouteAssignment.findFirst({ where: { busId: from.busId, removedAt: null }, orderBy: { assignedAt: 'desc' }, include: { route: { select: { id: true, name: true } } } }),
    ]);
    return { busNumber: bus.busNumber, plate: bus.registrationPlate, label: from.label ?? null, routeName: trip?.route.name ?? given?.route.name ?? null, tripReference: trip?.reference ?? null };
  }

  async receive(token: string | undefined, user: AuthUser | undefined, batch: PositionBatch) {
    const { busId, phoneId } = await this.sender(token, user);
    const now = new Date();
    // a phone whose clock is wrong says so with sentAt: its times are moved onto the server's clock
    const drift = now.getTime() - batch.sentAt;
    const shift = Math.abs(drift) > CLOCK_SLACK ? drift : 0;
    const fixes: Fix[] = batch.points
      .map((p) => ({ lat: p.lat, lng: p.lng, accuracy: p.accuracy, speed: p.speed ?? null, at: new Date(Math.min(p.at + shift, now.getTime())) }))
      .filter((p) => now.getTime() - p.at.getTime() < MAX_AGE)
      .sort((a, b) => a.at.getTime() - b.at.getTime());

    const bus = await this.prisma.bus.findUniqueOrThrow({ where: { id: busId }, select: { busNumber: true } });
    const device = await this.prisma.ioTDevice.upsert({
      where: { busId },
      update: { isOnline: true, isSimulated: false, lastPingAt: now },
      create: { busId, deviceUID: `PHONE-${bus.busNumber}`, isOnline: true, lastPingAt: now },
    });
    if (phoneId) await this.prisma.phoneTracker.update({ where: { id: phoneId }, data: { lastSeenAt: now } });

    const known = fixes.length ? await this.prisma.gpsLog.findMany({ where: { deviceId: device.id, recordedAt: { in: fixes.map((f) => f.at) } }, select: { recordedAt: true } }) : [];
    const had = new Set(known.map((k) => k.recordedAt?.getTime()));
    const fresh = fixes.filter((f, i) => !had.has(f.at.getTime()) && fixes.findIndex((x) => x.at.getTime() === f.at.getTime()) === i);

    const last = await this.prisma.liveBusLocation.findUnique({ where: { deviceId: device.id } });
    let before = last?.recordedAt && last.positionLat !== null && last.positionLng !== null ? { lat: last.positionLat, lng: last.positionLng, at: last.recordedAt } : undefined;
    for (const f of fresh) {
      if (f.accuracy > WORST_ACCURACY) continue;
      if (f.speed === null && before) {
        const seconds = (f.at.getTime() - before.at.getTime()) / 1000;
        const far = metres(before, f);
        if (seconds >= 2 && seconds <= 120) f.speed = far <= f.accuracy / 2 ? 0 : Math.min(150, (far / seconds) * 3.6);
      }
      before = { lat: f.lat, lng: f.lng, at: f.at };
    }

    if (fresh.length) {
      const trip = await this.runningTrip(busId);
      await this.prisma.gpsLog.createMany({ data: fresh.map((f) => ({ deviceId: device.id, tripId: trip && (!trip.actualStart || f.at >= trip.actualStart) ? trip.id : null, positionLat: f.lat, positionLng: f.lng, speed: f.speed, recordedAt: f.at })) });
      const best = fresh.filter((f) => f.accuracy <= WORST_ACCURACY).at(-1);
      if (best) {
        const place = { positionLat: best.lat, positionLng: best.lng, speed: best.speed, accuracy: best.accuracy, recordedAt: best.at, source: 'PHONE' };
        if (!last) await this.prisma.liveBusLocation.create({ data: { deviceId: device.id, ...place } });
        else await this.prisma.liveBusLocation.updateMany({ where: { deviceId: device.id, OR: [{ recordedAt: null }, { recordedAt: { lt: best.at } }] }, data: place });
      }
      this.live.touched('GpsLog');
    }
    this.live.touched('LiveBusLocation');
    if (!device.lastPingAt || !last) this.live.touched('IoTDevice');
    return { accepted: fresh.length, busNumber: bus.busNumber };
  }

  async positions(user: AuthUser) {
    const own = user.role === 'STUDENT' ? ((await this.prisma.busCard.findFirst({ where: { student: { userId: user.id } }, select: { busId: true } }))?.busId ?? '') : undefined;
    const rows = await this.prisma.liveBusLocation.findMany({
      where: own === undefined ? {} : { device: { busId: own } },
      include: {
        device: {
          include: {
            bus: {
              include: {
                routeAssignments: { where: { removedAt: null }, orderBy: { assignedAt: 'desc' }, take: 1, include: { route: { select: { id: true, name: true } } } },
                trips: { where: { state: { in: [...RUNNING] } }, orderBy: { actualStart: 'desc' }, take: 1, include: { route: { select: { id: true, name: true } }, driver: { select: { firstName: true, lastName: true, phone: true } } } },
              },
            },
          },
        },
      },
    });
    return {
      now: new Date(),
      data: rows.map((r) => {
        const { bus } = r.device;
        const trip = bus.trips[0];
        const route = trip?.route ?? bus.routeAssignments[0]?.route;
        return {
          id: r.id,
          deviceId: r.deviceId,
          deviceName: r.device.deviceUID,
          busId: bus.id,
          busNumber: bus.busNumber,
          plate: bus.registrationPlate,
          position: r.positionLat === null || r.positionLng === null ? null : { lat: r.positionLat, lng: r.positionLng },
          speed: r.speed === null ? null : Number(r.speed),
          accuracy: r.accuracy === null ? null : Number(r.accuracy),
          recordedAt: r.recordedAt,
          source: r.source === 'PHONE' ? 'PHONE' : r.device.isSimulated ? 'SIMULATED' : 'TRACKER',
          routeId: route?.id ?? null,
          routeName: route?.name ?? null,
          trip: trip ? { id: trip.id, reference: trip.reference, state: trip.state, delayMinutes: trip.delayMinutes, driver: user.role === 'STUDENT' ? null : trip.driver } : null,
        };
      }),
    };
  }
}
