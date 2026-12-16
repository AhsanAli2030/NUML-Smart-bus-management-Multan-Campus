import { createRequire } from 'node:module';
import { cpSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const at = args.indexOf('--api-folder');
const api = path.resolve(at >= 0 ? args[at + 1] : path.join(path.dirname(fileURLToPath(import.meta.url)), '../../api'));
const folder = path.join(api, 'pgdata');

if (args.includes('--help') || !existsSync(path.join(folder, 'PG_VERSION'))) {
  console.log(`Replaces the generated placeholder records (Student 1, Bus 12, Maple Route Stop) with Pakistani names and real Multan places.
Only records that still look like generated placeholders change. Sign-in emails and passwords stay the same. Nothing is deleted.

  node scripts/multan-demo-data.mjs            show what would change
  node scripts/multan-demo-data.mjs --apply    back up api/pgdata, then make the changes
  --api-folder <path>                          another copy of the api folder

Stop the API first: the database file can only be open once.`);
  process.exit(existsSync(folder) ? 0 : 1);
}

if (apply) {
  const backup = `${folder}.backup-${new Date().toISOString().replace(/[:.]/g, '-')}`;
  cpSync(folder, backup, { recursive: true });
  console.log(`Backup: ${backup}`);
}

const { PGlite } = await import(pathToFileURL(createRequire(path.join(api, 'package.json')).resolve('@electric-sql/pglite')).href);
const db = new PGlite(folder);
await db.waitReady;

const STUDENTS = [
  ['Ayesha', 'Ahmed', 'Tariq Ahmed', 'FEMALE', 'English', 'BS English', 5, '2024-2028'],
  ['Muhammad', 'Abdullah', 'Khalid Mehmood', 'MALE', 'Computer Science', 'BS Computer Science', 3, '2025-2029'],
  ['Fatima', 'Noor', 'Noor Muhammad', 'FEMALE', 'Management Sciences', 'BBA', 7, '2023-2027'],
  ['Ali', 'Hassan', 'Ghulam Hassan', 'MALE', 'Computer Science', 'BS Software Engineering', 5, '2024-2028'],
  ['Maryam', 'Fatima', 'Abdul Rasheed', 'FEMALE', 'Psychology', 'BS Psychology', 1, '2026-2030'],
  ['Usman', 'Ali', 'Liaqat Ali', 'MALE', 'Mass Communication', 'BS Media Studies', 3, '2025-2029'],
  ['Zainab', 'Malik', 'Malik Riaz', 'FEMALE', 'Education', 'B.Ed', 2, '2026-2028'],
  ['Ahmad', 'Raza', 'Raza Hussain', 'MALE', 'Islamic Studies', 'BS Islamic Studies', 5, '2024-2028'],
];
const DRIVERS = [
  'Muhammad Aslam',
  'Ghulam Mustafa',
  'Abdul Rehman',
  'Riaz Hussain',
  'Muhammad Sajid',
  'Nasir Mehmood',
  'Allah Ditta',
  'Shahid Iqbal',
  'Muhammad Akram',
  'Tanveer Abbas',
  'Imran Khan',
  'Zafar Iqbal',
  'Muhammad Yousaf',
  'Khalid Javed',
];
const STAFF = {
  ADMIN: [['Muhammad', 'Ahmed']],
  TRANSPORT_HEAD: [['Sadia', 'Batool']],
  DRIVER: [
    ['Muhammad', 'Aslam'],
    ['Ghulam', 'Mustafa'],
  ],
};
const CONTACTS = [
  ['Tariq Ahmed', 'Father'],
  ['Saima Tariq', 'Mother'],
  ['Khalid Mehmood', 'Father'],
  ['Nasreen Akhtar', 'Mother'],
  ['Hamza Khalid', 'Brother'],
  ['Noor Muhammad', 'Father'],
  ['Rukhsana Bibi', 'Mother'],
  ['Bilal Hassan', 'Brother'],
  ['Abdul Rasheed', 'Father'],
  ['Samina Rasheed', 'Mother'],
  ['Liaqat Ali', 'Father'],
  ['Hina Liaqat', 'Sister'],
  ['Malik Riaz', 'Father'],
  ['Raza Hussain', 'Father'],
];
const CAMPUS = ['NUML Multan Campus', 'Bosan Road, opposite BZU', 30.26402, 71.50829];
const ROUTES = [
  [
    'Gulgasht Route',
    'Ghanta Ghar',
    11.2,
    35,
    [
      ['Ghanta Ghar', 'Clock Tower', 30.19883, 71.46796],
      ['Chungi No 9', 'Bosan Road', 30.20836, 71.47155],
      ['Gol Bagh', 'Gulgasht Colony', 30.22149, 71.47305],
      ['Chungi No 6', 'Bosan Road', 30.22678, 71.47785],
      CAMPUS,
    ],
  ],
  ['Bosan Road Route', 'Daulat Gate', 11.8, 35, [['Daulat Gate', 'Hussain Agahi Road', 30.19777, 71.47855], ['Emerson College', 'Bosan Road', 30.2215, 71.4778], CAMPUS]],
  [
    'Cantt Route',
    'Aziz Hotel Chowk',
    13.6,
    45,
    [['Aziz Hotel Chowk', 'Multan Cantt', 30.18333, 71.44111], ['Dera Adda', 'Sher Shah Road', 30.18895, 71.45124], ['Nishtar Hospital', 'Nishtar Road', 30.20264, 71.44349], CAMPUS],
  ],
  [
    'Vehari Road Route',
    'Vehari Chowk',
    15.1,
    45,
    [['Vehari Chowk', 'Vehari Road', 30.1737, 71.50878], ['General Bus Stand', 'Old Budhla Road', 30.17902, 71.50807], ['Chowk Kumharanwala', 'Khanewal Road', 30.21, 71.51424], CAMPUS],
  ],
  ['Shah Rukn-e-Alam Route', 'Pak Gate', 12.4, 40, [['Pak Gate', 'Circular Road', 30.18838, 71.47273], ['Shah Rukn-e-Alam', 'Near the shrine', 30.19913, 71.47165], CAMPUS]],
  ['Mumtazabad Route', 'Mumtazabad', 14.3, 45, [['Mumtazabad', 'Mumtazabad', 30.17562, 71.48764], ['Haram Gate', 'Circular Road', 30.19012, 71.46944], CAMPUS]],
];
const MAKES = [
  ['Hino', 'AK'],
  ['Hino', 'AK'],
  ['Isuzu', 'NQR'],
  ['Daewoo', 'BH117'],
  ['Hino', 'RK'],
  ['Toyota', 'Coaster'],
];
const BANKS = ['Habib Bank', 'Allied Bank', 'MCB Bank', 'United Bank', 'National Bank of Pakistan', 'Bank Alfalah'];
const COMPLAINTS = [
  'Bus was late at Chungi No 9',
  'Air conditioning not working',
  'Bus did not stop at Gol Bagh',
  'Seats are damaged',
  'Overcrowded in the morning',
  'Driver left before departure time',
  'Bus card not scanning at the door',
];
const ISSUES = {
  BREAKDOWN: 'Engine overheated near Chungi No 6. Students moved to the next bus.',
  ACCIDENT: 'Minor contact with a motorcycle at Vehari Chowk. Nobody was hurt.',
  DELAY: 'Heavy traffic on Bosan Road.',
  ROUTE_DEVIATION: 'Road closed at Ghanta Ghar, used the Circular Road instead.',
  DRIVER_ABSENT: 'Driver on sick leave. A replacement is needed.',
  OTHER: 'Rear door lock needs attention.',
};
const JOBS = ['Engine oil and filter change', 'Brake pad replacement', 'Tyre replacement', 'Air conditioning service', 'Battery replacement', 'Annual fitness inspection'];
const PLACEHOLDER = /^(Student|Driver|Bus|Route|Io Tdevice|Transport Application|Emergency Contact|Maintenance Log|Fee Voucher) \d+$/i;
const TERMS = [
  ['2026-2027', 'Fall 2026'],
  ['2025-2026', 'Spring 2026'],
  ['2025-2026', 'Fall 2025'],
  ['2024-2025', 'Spring 2025'],
  ['2024-2025', 'Fall 2024'],
  ['2023-2024', 'Spring 2024'],
];
const pad = (n, w = 3) => String(n).padStart(w, '0');
const phone = (n) => `+92 300 55501${pad(n % 100, 2)}`;
const pick = (from, i) => from[i % from.length];
let changed = 0;

await db.transaction(async (tx) => {
  const rows = async (table) => (await tx.query(`SELECT * FROM "${table}" ORDER BY "createdAt", "id"`)).rows;
  const change = async (table, row, values, label) => {
    const keys = Object.keys(values);
    await tx.query(`UPDATE "${table}" SET ${keys.map((k, i) => `"${k}" = $${i + 2}`).join(', ')} WHERE "id" = $1`, [row.id, ...keys.map((k) => values[k])]);
    if (label) console.log(label);
    changed += 1;
  };

  const people = new Map();
  for (const [i, s] of (await rows('Student')).filter((x) => PLACEHOLDER.test(x.studentId)).entries()) {
    const [firstName, lastName, fatherName, gender, department, program, semester, sessionYear] = pick(STUDENTS, i);
    people.set(s.userId, [firstName, lastName]);
    await change(
      'Student',
      s,
      {
        studentId: `MTN-FA${sessionYear.slice(2, 4)}-${pad(i + 1)}`,
        firstName,
        lastName,
        fatherName,
        gender,
        department,
        program,
        semester,
        sessionYear,
        phone: phone(i + 10),
        dateOfBirth: `${2003 + (i % 4)}-0${(i % 8) + 1}-1${i % 9}`,
        address: `House ${12 + i * 7}, Gulgasht Colony, Multan`,
      },
      `${s.studentId}: ${firstName} ${lastName}`,
    );
  }
  const used = {};
  const driverAccounts = [];
  for (const u of (await rows('User')).filter((x) => /@bustrackr\.dev$/.test(x.email))) {
    const name = people.get(u.id) ?? STAFF[u.role]?.[(used[u.role] = (used[u.role] ?? -1) + 1)];
    if (u.role === 'DRIVER') driverAccounts.push(u.email);
    if (name) await change('User', u, { firstName: name[0], lastName: name[1] }, `Account ${u.email}: ${name.join(' ')}`);
  }
  for (const [i, d] of (await rows('Driver')).filter((x) => PLACEHOLDER.test(x.employeeId)).entries()) {
    const [firstName, ...rest] = pick(DRIVERS, i).split(' ');
    await change(
      'Driver',
      d,
      {
        firstName,
        lastName: rest.join(' '),
        employeeId: `DRV-${pad(i + 1)}`,
        licenseNumber: `MN-${2014 + (i % 8)}-${4100 + i * 37}`,
        phone: phone(i + 30),
        experience: 4 + (i % 14),
        ...(driverAccounts[i] ? { email: driverAccounts[i] } : {}),
      },
      `${d.employeeId}: ${pick(DRIVERS, i)}`,
    );
  }

  const routes = (await rows('Route')).filter((r) => PLACEHOLDER.test(r.startPoint)).sort((a, b) => a.routeCode.localeCompare(b.routeCode));
  const stops = (await rows('RouteStop')).filter((s) => / Route Stop$/.test(s.stopName));
  const wanted = [];
  for (const [i, r] of routes.entries()) {
    const [name, startPoint, distanceKm, estimatedTime, places] = pick(ROUTES, i);
    await change(
      'Route',
      r,
      {
        name,
        startPoint,
        endPoint: CAMPUS[0],
        distanceKm,
        estimatedTime,
        fareAmount: 18000 + i * 1000,
        description: 'Demonstration route using real Multan locations. Not an official NUML transport route.',
      },
      `${r.routeCode}: ${name}`,
    );
    places.forEach(([stopName, landmark, locationLat, locationLng], n) =>
      wanted.push({ routeId: r.id, stopName, landmark, stopOrder: n + 1, locationLat, locationLng, estimatedETA: Math.round((estimatedTime * n) / (places.length - 1)) }),
    );
  }
  if (wanted.length) {
    for (const [i, s] of stops.entries()) await tx.query('UPDATE "RouteStop" SET "stopOrder" = $2 WHERE "id" = $1', [s.id, 900 + i]);
    for (const [i, w] of wanted.entries()) {
      if (stops[i]) await change('RouteStop', stops[i], w, `${stops[i].stopName}: ${w.stopName}`);
      else {
        const keys = Object.keys(w);
        await tx.query(`INSERT INTO "RouteStop" ("id", "createdAt", "updatedAt", ${keys.map((k) => `"${k}"`).join(', ')}) VALUES ($1, now(), now(), ${keys.map((_, k) => `$${k + 2}`).join(', ')})`, [
          `demo-multan-stop-${i + 1}`,
          ...keys.map((k) => w[k]),
        ]);
        console.log(`New stop: ${w.stopName}`);
        changed += 1;
      }
    }
  }

  for (const [i, b] of (await rows('Bus')).filter((x) => PLACEHOLDER.test(x.registrationPlate)).entries()) {
    const [make, model] = pick(MAKES, i);
    await change('Bus', b, { registrationPlate: `MNA-${1401 + i * 13}`, make, model, capacity: make === 'Toyota' ? 29 : 52, notes: 'Demonstration record' }, `${b.busNumber}: ${make} ${model}`);
  }
  const buses = new Map((await rows('Bus')).map((b) => [b.id, b.busNumber]));
  for (const [i, d] of (await rows('IoTDevice')).filter((x) => PLACEHOLDER.test(x.deviceUID)).entries())
    await change('IoTDevice', d, { deviceUID: `GPS-${buses.get(d.busId)}`, simNumber: phone(i + 60), simProvider: 'Jazz' }, `${d.deviceUID}: GPS-${buses.get(d.busId)}`);

  const placed = await rows('RouteStop');
  const all = await rows('TransportApplication');
  const taken = new Set(all.map((a) => `${a.studentId}|${a.semester}`));
  for (const a of all.filter((x) => PLACEHOLDER.test(x.semester)).reverse()) {
    const term = TERMS.find(([, semester]) => !taken.has(`${a.studentId}|${semester}`));
    if (!term) continue;
    taken.add(`${a.studentId}|${term[1]}`);
    const own = placed.filter((s) => s.routeId === a.routeId).sort((x, y) => x.stopOrder - y.stopOrder);
    const values = { academicYear: term[0], semester: term[1], remarks: 'I travel to campus daily.' };
    if (own.length > 1) Object.assign(values, { pickupStopId: own[Math.min(1, own.length - 2)].id, dropoffStopId: own[own.length - 1].id });
    await change('TransportApplication', a, values, `${a.reference}: ${values.semester}`);
  }
  for (const [i, f] of (await rows('FeeVoucher')).entries())
    if (/ Fee Voucher$/.test(f.bankName ?? '')) await change('FeeVoucher', f, { bankName: pick(BANKS, i) }, `${f.reference}: ${pick(BANKS, i)}`);
  for (const [i, c] of (await rows('EmergencyContact')).filter((x) => PLACEHOLDER.test(x.relationship)).entries())
    await change('EmergencyContact', c, { name: pick(CONTACTS, i)[0], relationship: pick(CONTACTS, i)[1], phone: phone(i + 70) }, `${c.name}: ${pick(CONTACTS, i)[0]}`);
  for (const [i, c] of (await rows('Complaint')).filter((x) => / Complaint$/.test(x.subject)).entries())
    await change('Complaint', c, { subject: pick(COMPLAINTS, i), description: `${pick(COMPLAINTS, i)}. Please look into it.` }, `${c.reference}: ${pick(COMPLAINTS, i)}`);
  for (const x of (await rows('BusIssue')).filter((y) => / Bus Issue\./.test(y.description ?? '')))
    await change('BusIssue', x, { description: ISSUES[x.issueType], locationLat: 30.22678, locationLng: 71.47785 }, `${x.reference}: ${x.issueType}`);
  for (const [i, m] of (await rows('MaintenanceLog')).filter((x) => / Maintenance Log$/.test(x.title) || PLACEHOLDER.test(x.title)).entries())
    await change('MaintenanceLog', m, { title: pick(JOBS, i), description: `${pick(JOBS, i)} at the campus workshop.`, serviceProvider: 'Multan Motors Workshop' }, `${m.reference}: ${pick(JOBS, i)}`);

  const notices = { STUDENT: 'Please keep your bus card ready when you board.', DRIVER: 'Please check your route and departure time before each trip.', ADMIN: 'Please review pending applications every morning.' };
  for (const n of (await rows('Announcement')).filter((x) => x.id.startsWith('seed-'))) await change('Announcement', n, { body: notices[n.targetRole] ?? notices.STUDENT }, `Announcement: ${n.title}`);
  for (const [i, f] of (await rows('FeeVoucher')).filter((x) => x.id.startsWith('seed-')).entries()) await change('FeeVoucher', f, { amount: 18000 + (i % 6) * 1000 });
  const day = 86_400_000;
  for (const [i, t] of (await rows('Trip')).filter((x) => x.id.startsWith('seed-')).entries()) {
    const running = ['ONGOING', 'DELAYED'].includes(t.state);
    const start = new Date(Math.floor(Date.now() / day) * day + (t.state === 'SCHEDULED' ? 1 + i : -2 - i) * day + 3 * 3_600_000);
    const end = new Date(start.getTime() + 45 * 60_000);
    await change('Trip', t, { state: running ? 'COMPLETED' : t.state, scheduledStart: start, scheduledEnd: end, actualStart: t.state === 'SCHEDULED' ? null : start, actualEnd: t.state === 'SCHEDULED' ? null : end, delayedAt: null, stateNote: null, notes: null }, `${t.reference}: ${running ? 'completed' : t.state.toLowerCase()}`);
  }
  const applications = await rows('TransportApplication');
  for (const c of (await rows('BusCard')).filter((x) => /^BC-0000\d$/.test(x.reference))) {
    const own = applications.find((a) => a.id === c.applicationId && a.studentId === c.studentId) ?? applications.find((a) => a.studentId === c.studentId);
    const onRoute = placed.filter((s) => s.routeId === c.routeId).sort((x, y) => x.stopOrder - y.stopOrder);
    if (!own || onRoute.length < 2) continue;
    await change('TransportApplication', own, { routeId: c.routeId, pickupStopId: onRoute[Math.min(1, onRoute.length - 2)].id, dropoffStopId: onRoute[onRoute.length - 1].id, state: 'APPROVED' });
    await change('BusCard', c, { applicationId: own.id }, `${c.reference}: ${own.reference}`);
  }
  for (const t of ['TransportApplication', 'FeeVoucher', 'Bus', 'Route', 'BusCard', 'Complaint', 'BusIssue']) {
    const has = (await tx.query(`SELECT 1 FROM information_schema.columns WHERE table_name = $1 AND column_name = 'stateNote'`, [t])).rows.length;
    if (has) await tx.query(`UPDATE "${t}" SET "stateNote" = NULL WHERE "stateNote" ~ '(catch-up|next week|after five|Thursday|by email|weekend times|for now|anything new|the manager)'`);
  }

  if (!apply) await tx.rollback();
});
await db.close();
console.log(`\n${changed} ${apply ? 'changes made.' : 'changes planned. Run again with --apply to make them.'}`);
