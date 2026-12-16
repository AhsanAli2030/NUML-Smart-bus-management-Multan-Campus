'use client';

import * as React from 'react';
import type * as Leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './map.css';
import { Crosshair, Maximize2, Minimize2, Minus, Plus, Route as RouteIcon, WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Crest } from '../brand';
import type { TrackedBus } from './data';
import { MULTAN, type Point, type Stop } from './geo';

const TILES = process.env.NEXT_PUBLIC_MAP_TILES || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const CREDIT = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const BUS =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6 2 7"/><path d="M10 6h4"/><path d="m22 7-2-1"/><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M8 15h.01"/><path d="M16 15h.01"/><path d="M6 19v2"/><path d="M18 21v-2"/></svg>';
const CONTROL =
  'inline-flex size-11 items-center justify-center bg-card text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:opacity-45';

const safe = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const pair = (p: Point): [number, number] => [p.lat, p.lng];

export interface TrackMapProps {
  buses?: TrackedBus[];
  chosen?: string;
  onChoose?: (id: string) => void;
  stops?: Stop[];
  nextStop?: string;
  myStop?: string;
  path?: Point[];
  me?: { at: Point; accuracy?: number };
  follow?: boolean;
  simple?: boolean;
  label: string;
  empty?: { title: string; text: string };
  className?: string;
}

export function TrackMap({ buses = [], chosen, onChoose, stops = [], nextStop, myStop, path, me, follow = true, simple, label, empty, className }: TrackMapProps) {
  const frame = React.useRef<HTMLDivElement>(null);
  const box = React.useRef<HTMLDivElement>(null);
  const lib = React.useRef<typeof Leaflet | null>(null);
  const map = React.useRef<Leaflet.Map | null>(null);
  const busMarks = React.useRef(new Map<string, Leaflet.Marker>());
  const routeLayer = React.useRef<Leaflet.LayerGroup | null>(null);
  const meLayer = React.useRef<Leaflet.LayerGroup | null>(null);
  const fitted = React.useRef('');
  const held = React.useRef(false);
  const choose = React.useRef(onChoose);
  React.useEffect(() => {
    choose.current = onChoose;
  }, [onChoose]);
  const [ready, setReady] = React.useState(false);
  const [tiles, setTiles] = React.useState<'loading' | 'ok' | 'failed'>('loading');
  const [full, setFull] = React.useState(false);

  React.useEffect(() => {
    let gone = false;
    const marks = busMarks.current;
    let ro: ResizeObserver | undefined;
    void import('leaflet').then((mod) => {
      const L = (mod as unknown as { default?: typeof Leaflet }).default ?? mod;
      if (gone || !box.current) return;
      lib.current = L;
      const m = L.map(box.current, { zoomControl: false, center: pair(MULTAN), zoom: 12, minZoom: 5, maxZoom: 18, zoomSnap: 0.5, scrollWheelZoom: false });
      m.attributionControl.setPrefix(false);
      let bad = 0;
      const layer = L.tileLayer(TILES, { attribution: CREDIT, maxZoom: 19 });
      layer.on('tileload', () => setTiles('ok'));
      layer.on('tileerror', () => {
        bad += 1;
        if (bad > 4) setTiles((s) => (s === 'ok' ? s : 'failed'));
      });
      layer.addTo(m);
      routeLayer.current = L.layerGroup().addTo(m);
      meLayer.current = L.layerGroup().addTo(m);
      m.on('dragstart', () => (held.current = true));
      m.on('click', () => m.scrollWheelZoom.enable());
      m.on('mouseout', () => m.scrollWheelZoom.disable());
      m.on('zoomstart', () => box.current?.classList.remove('tk-glide'));
      m.on('zoomend', () => setTimeout(() => box.current?.classList.add('tk-glide'), 60));
      ro = new ResizeObserver(() => m.invalidateSize());
      ro.observe(box.current);
      map.current = m;
      setReady(true);
    });
    return () => {
      gone = true;
      ro?.disconnect();
      marks.clear();
      map.current?.remove();
      map.current = null;
      setReady(false);
    };
  }, []);

  React.useEffect(() => {
    const L = lib.current;
    const m = map.current;
    if (!ready || !L || !m) return;
    const seen = new Set<string>();
    for (const b of buses) {
      if (!b.at) continue;
      seen.add(b.id);
      const on = b.id === chosen;
      const html = `<span class="tk-bus-face">${BUS}</span><span class="tk-bus-name">${safe(b.name)}</span>`;
      const icon = L.divIcon({ className: 'tk-bus', html, iconSize: [100, 72], iconAnchor: [50, on ? 25 : 22] });
      let mark = busMarks.current.get(b.id);
      const look = `${b.name}|${b.motion}|${on}`;
      if (!mark) {
        mark = L.marker(pair(b.at), { icon, title: b.name, alt: `Bus ${b.name}`, keyboard: true, zIndexOffset: 500 }).addTo(m);
        mark.on('click', () => choose.current?.(b.id));
        busMarks.current.set(b.id, mark);
      } else {
        mark.setLatLng(pair(b.at));
        if ((mark as unknown as { look?: string }).look !== look) mark.setIcon(icon);
      }
      (mark as unknown as { look?: string }).look = look;
      const el = mark.getElement();
      if (el) {
        el.dataset.motion = b.motion;
        el.dataset.chosen = String(on);
      }
    }
    for (const [id, mark] of busMarks.current) {
      if (seen.has(id)) continue;
      mark.remove();
      busMarks.current.delete(id);
    }
  }, [ready, buses, chosen]);

  const placed = React.useMemo(() => stops.filter((s): s is Stop & { at: Point } => !!s.at), [stops]);
  React.useEffect(() => {
    const L = lib.current;
    const group = routeLayer.current;
    if (!ready || !L || !group) return;
    group.clearLayers();
    const line = (path ?? placed.map((s) => s.at)).map(pair);
    if (line.length > 1) {
      L.polyline(line, { color: '#ffffff', weight: 9, opacity: 0.9, lineJoin: 'round', interactive: false }).addTo(group);
      L.polyline(line, { color: '#0b3d73', weight: 5, opacity: 0.95, lineJoin: 'round', interactive: false }).addTo(group);
    }
    placed.forEach((s, i) => {
      const kind = s.id === myStop ? 'mine' : s.id === nextStop ? 'next' : i === 0 || i === placed.length - 1 ? 'end' : 'stop';
      const size = kind === 'next' || kind === 'mine' ? 32 : 26;
      const mark = L.marker(pair(s.at), { icon: L.divIcon({ className: 'tk-stop', html: String(s.order), iconSize: [size, size] }), alt: `Stop ${s.order}, ${s.name}`, keyboard: true });
      mark.bindTooltip(`${safe(s.name)}${s.landmark ? `<small>${safe(s.landmark)}</small>` : ''}${kind === 'mine' ? '<small>Your pickup stop</small>' : ''}`, { direction: 'top', offset: [0, -14] });
      mark.addTo(group);
      const el = mark.getElement();
      if (el) el.dataset.kind = kind;
    });
  }, [ready, placed, path, nextStop, myStop]);

  React.useEffect(() => {
    const L = lib.current;
    const group = meLayer.current;
    if (!ready || !L || !group) return;
    group.clearLayers();
    if (!me) return;
    if (me.accuracy) L.circle(pair(me.at), { radius: me.accuracy, color: '#1a73e8', weight: 1, fillOpacity: 0.12, interactive: false }).addTo(group);
    L.marker(pair(me.at), { icon: L.divIcon({ className: 'tk-me', iconSize: [20, 20] }), alt: 'Your location', interactive: false }).addTo(group);
  }, [ready, me]);

  const target = buses.find((b) => b.id === chosen);
  const points = React.useMemo(() => {
    const p = path?.length ? [...path] : placed.map((s) => s.at);
    if (target?.at) p.push(target.at);
    if (!p.length) for (const b of buses) if (b.at) p.push(b.at);
    if (me) p.push(me.at);
    return p;
  }, [path, placed, target?.at, buses, me]);

  const fitAll = React.useCallback(() => {
    const L = lib.current;
    const m = map.current;
    if (!L || !m || !points.length) return;
    held.current = false;
    if (points.length === 1) m.setView(pair(points[0]), 15, { animate: false });
    else m.fitBounds(L.latLngBounds(points.map(pair)), { paddingTopLeft: [36, 44], paddingBottomRight: [72, 56], maxZoom: 16, animate: false });
  }, [points]);

  const shape = `${chosen ?? ''}|${placed.map((s) => s.id).join()}|${path?.length ?? 0}|${points.length > 0}|${!!me}`;
  React.useEffect(() => {
    if (!ready || fitted.current === shape || !points.length) return;
    fitted.current = shape;
    fitAll();
  }, [ready, shape, points.length, fitAll]);

  const lat = target?.at?.lat;
  const lng = target?.at?.lng;
  React.useEffect(() => {
    const m = map.current;
    if (!ready || !m || !follow || held.current || lat === undefined || lng === undefined) return;
    if (!m.getBounds().pad(-0.15).contains([lat, lng])) m.panTo([lat, lng]);
  }, [ready, follow, lat, lng]);

  React.useEffect(() => {
    const m = map.current;
    if (!m || !ready || !follow || held.current || !me || target) return;
    const at = pair(me.at);
    if (!m.getBounds().pad(-0.15).contains(at)) m.panTo(at);
  }, [ready, follow, me, target]);

  React.useEffect(() => {
    const on = () => setFull(document.fullscreenElement === frame.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  const centre = () => {
    if (!target?.at || !map.current) return;
    held.current = false;
    map.current.setView(pair(target.at), Math.max(15, map.current.getZoom()));
  };
  const nothing = ready && !points.length && empty;

  return (
    <div ref={frame} className={cn('relative isolate overflow-hidden bg-muted', className)}>
      <div ref={box} role="region" aria-label={label} className="tk-map tk-glide absolute inset-0" />
      {!ready || tiles === 'loading' ? (
        <div role="status" className="absolute inset-0 z-[500] grid place-items-center bg-muted">
          <span className="grid justify-items-center gap-3.5">
            <Crest size={52} />
            <span className="pt-loader-bar" aria-hidden />
            <span className="text-sm text-muted-foreground">Loading the map</span>
          </span>
        </div>
      ) : null}
      {tiles === 'failed' ? (
        <p role="alert" className="absolute inset-x-3 top-3 z-[500] mx-auto flex w-fit items-center gap-2 rounded-lg bg-card px-4 py-2.5 text-sm font-medium shadow-md">
          <WifiOff aria-hidden className="size-4" />
          Street map unavailable. Bus positions still update.
        </p>
      ) : null}
      {nothing ? (
        <div className="absolute inset-0 z-[450] grid place-items-center p-6">
          <div className="pt-card max-w-sm px-6 py-5 text-center">
            <p className="text-[0.9375rem] font-semibold">{empty.title}</p>
            <p className="pt-note mt-1">{empty.text}</p>
          </div>
        </div>
      ) : null}
      <div data-no-print className="absolute bottom-7 right-3 z-[460] grid gap-2">
        <div className="grid divide-y divide-border overflow-hidden rounded-lg border border-border shadow-md">
          {target?.at ? (
            <button type="button" onClick={centre} aria-label="Centre the map on the bus" title="Centre on the bus" className={CONTROL}>
              <Crosshair aria-hidden className="size-5" />
            </button>
          ) : null}
          <button type="button" onClick={fitAll} disabled={!points.length} aria-label="Show the whole route" title="Show everything" className={CONTROL}>
            <RouteIcon aria-hidden className="size-5" />
          </button>
          {simple ? null : (
            <button
              type="button"
              onClick={() => (full ? void document.exitFullscreen() : void frame.current?.requestFullscreen?.())}
              aria-label={full ? 'Leave full screen' : 'Full screen'}
              title={full ? 'Leave full screen' : 'Full screen'}
              className={CONTROL}
            >
              {full ? <Minimize2 aria-hidden className="size-5" /> : <Maximize2 aria-hidden className="size-5" />}
            </button>
          )}
        </div>
        <div className={cn('grid divide-y divide-border overflow-hidden rounded-lg border border-border shadow-md', simple && 'hidden')}>
          <button type="button" onClick={() => map.current?.zoomIn()} aria-label="Zoom in" title="Zoom in" className={CONTROL}>
            <Plus aria-hidden className="size-5" />
          </button>
          <button type="button" onClick={() => map.current?.zoomOut()} aria-label="Zoom out" title="Zoom out" className={CONTROL}>
            <Minus aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
