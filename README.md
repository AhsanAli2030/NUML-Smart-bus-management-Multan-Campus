<div align="center">

<a href="https://cdn.jsdelivr.net/gh/AhsanAli2030/NUML-Smart-bus-management-Multan-Campus@main/docs/video/numl-smart-bus-demo.mp4"><img src="docs/video/preview.gif" alt="Preview of the demo video. Click to watch the full video" width="860"></a>

**[🌐 Open the live demo](https://numl-smart-bus.vercel.app)** · **[▶ Watch the full demo video (6 minutes, with captions)](https://cdn.jsdelivr.net/gh/AhsanAli2030/NUML-Smart-bus-management-Multan-Campus@main/docs/video/numl-smart-bus-demo.mp4)**

<img src="web/public/brand/numl-crest.png" alt="NUML crest" width="96">

# NUML Smart Bus Management System

**Live bus tracking and transport management for NUML, Multan Campus**

A driver's phone becomes the bus GPS. Students see their bus move on a live map.<br>
The transport office runs applications, fees, bus cards, routes, trips and the fleet in one place.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232a?logo=react)
![NestJS](https://img.shields.io/badge/NestJS-10-e0234e?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2d3748?logo=prisma)
![MySQL](https://img.shields.io/badge/MySQL-8-4479a1?logo=mysql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)

[Try the live demo](#try-the-live-demo) · [Features](#features) · [Screenshots](#screenshots) · [How tracking works](#how-live-tracking-works) · [Get started](#get-started) · [Connect a phone](#connect-a-phone-as-gps) · [Troubleshooting](#troubleshooting)

<img src="docs/images/live-tracking.gif" alt="Live map with five buses moving through Multan" width="860">

</div>

> Final year project. The names, routes and records shown here are demo data, not official NUML information.

## Try the live demo

Open **https://numl-smart-bus.vercel.app** and sign in with any of these accounts to see each role.

| Role | Email | Password | What you see |
|---|---|---|---|
| Admin | `larsredmond@bustrackr.dev` | `Numl-8jj5-jdca-mc8a` | Everything, including users and settings |
| Transport Head | `imogendahl@bustrackr.dev` | `Numl-qcrb-ehvh-k59a` | The transport office: applications, fees, cards, routes, fleet map, connect phones |
| Driver | `sorenmacaulay@bustrackr.dev` | `Numl-wqej-7dhk-vrgf` | Trips, scanning cards, sharing location |
| Student | `zainablozano@bustrackr.dev` | `Numl-5duy-qrnv-3y7b` | Own bus on the live map, bus card, fees, complaints |

These passwords work only on the live demo site and open demo data only. A local install makes its own passwords (see [Demo accounts](#demo-accounts)).

## Features

**Students**
- Follow their own bus live, with its next stop and estimated arrival time
- Apply for transport and upload fee challans
- Get a digital bus card with a QR code, download it as PDF, print it and renew it
- File complaints and receive notifications

**Drivers**
- Share the bus location from any phone browser, with no app to install
- Start and finish trips, and report delays
- Report bus issues with photos

**Transport office (Admin and Transport Head)**
- See every bus on one live map
- Connect a phone to a bus with a QR code, and disconnect it at any time
- Review applications and fee vouchers, and issue bus cards
- Manage routes, stops, timetables, buses, drivers and maintenance
- Replay a finished trip on the map
- View reports and performance, and manage staff accounts

It works on phones, tablets and computers, and has light and dark modes.

## Screenshots

| Sign in | Office dashboard |
|---|---|
| ![Sign in page](docs/images/sign-in.png) | ![Office dashboard](docs/images/admin-dashboard.png) |
| **Live bus tracking** | **Connect a phone with a QR code** |
| ![Live map](docs/images/live-map.png) | ![QR code for pairing](docs/images/pairing-qr.png) |
| **Student: track my bus** | **Student: digital bus card** |
| ![Student tracking page](docs/images/student-tracking.png) | ![Bus card](docs/images/bus-card.png) |
| **Student dashboard** | **Connected phones** |
| ![Student dashboard](docs/images/student-dashboard.png) | ![Connected phones](docs/images/connect-phones.png) |
| **Applications** | **Reports** |
| ![Applications](docs/images/applications.png) | ![Reports](docs/images/reports.png) |

**On a phone**

| Driver shares the location | Student follows the bus | Driver home |
|:---:|:---:|:---:|
| <img src="docs/images/mobile-driver-phone.png" alt="Driver phone page" width="240"> | <img src="docs/images/mobile-student.png" alt="Student tracking on a phone" width="240"> | <img src="docs/images/mobile-driver.png" alt="Driver home on a phone" width="240"> |

## How live tracking works

```mermaid
flowchart LR
    P1["Driver phone<br/>Bus 1"] --> T
    P2["Driver phone<br/>Bus 2"] --> T
    P3["Driver phone<br/>Bus 3"] --> T
    T["Secure https address<br/>ngrok or Cloudflare"] --> W["Web app<br/>Next.js, port 5196"]
    W --> A["API<br/>NestJS, port 5197"]
    A --> D[("MySQL")]
    W --> S["Student map"]
    W --> O["Office map"]
```

1. The office creates a QR code for a bus. The server keeps only a hash of its secret key.
2. The driver scans it, presses **Start**, and allows location.
3. The phone sends its position about every 5 seconds. If the internet drops, positions wait on the phone and are sent later.
4. The server checks each position and ignores repeated ones. Readings less accurate than 200 m do not move the bus.
5. Open maps update every few seconds. During a trip, positions are also saved for replay.

Students can see only the bus on their own card. A bus is shown as offline when its phone stops sending.

## Technology

| Part | Built with |
|---|---|
| Web app | Next.js 16, React 19, TypeScript, Tailwind CSS 4, TanStack Query, Leaflet with OpenStreetMap |
| API | NestJS 10, Prisma 7, Zod, JWT sign-in with httpOnly cookies |
| Database | MySQL 8 |
| Phone access | ngrok or Cloudflare Tunnel |

## Get started

The scripts are written for macOS and have not been tested on Windows or Linux.

**You need:** [Node.js](https://nodejs.org) 22 or newer, [bun](https://bun.sh), MySQL 8 (Docker is fine), and [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/) or [ngrok](https://ngrok.com/download).

**1. Get the code and install**

```bash
git clone https://github.com/AhsanAli2030/NUML-Smart-bus-management-Multan-Campus.git
cd NUML-Smart-bus-management-Multan-Campus
bash setup.sh
```

**2. Create the database.** Import `database/numl_bus_db.sql` with phpMyAdmin, or with this command. It creates `numl_bus_db` with demo data.

```bash
mysql -u root -p < database/numl_bus_db.sql
```

**3. Add your MySQL details** to `api/.env`:

```env
DATABASE_URL="mysql://MYSQL_USER:MYSQL_PASSWORD@localhost:3306/numl_bus_db"
```

**4. Start**

```bash
bash start.sh
```

Open http://localhost:5196 in Chrome. Keep the terminal open; Ctrl+C stops everything.

### Demo accounts

The first start gives every account a new random password and saves them in `demo-logins.txt`. That file stays on your computer and is never committed.

| Role | Email |
|---|---|
| Admin | larsredmond@bustrackr.dev |
| Transport Head | imogendahl@bustrackr.dev |
| Driver | sorenmacaulay@bustrackr.dev |
| Student | zainablozano@bustrackr.dev |

## Connect a phone as GPS

1. Wait until `start.sh` says **Phones are ready**.
2. Sign in as Admin and open **GPS tracking > Connect phones**.
3. Press **Connect a phone** beside a bus.
4. Scan the QR code with the driver's phone.
5. Press **Start sharing my location** and allow location.

Repeat for each bus. Each bus has one phone, and many buses can be live at once.

### Keep the same phone address (recommended)

Cloudflare's free tunnel gives a new address each time, so phones must scan again. A free ngrok account keeps one address. Save its token once, and `start.sh` uses ngrok from then on:

```bash
ngrok config add-authtoken YOUR_TOKEN
```

On macOS you can double-click `connect-ngrok.command` instead. With ngrok, a phone may first see a warning page: press **Visit Site**.

### Limits

- The phone page must stay open with the screen on. Browsers stop location when the phone is locked.
- The computer running the system must stay on and online.

## Project structure

```text
├── web/                     Next.js web app
│   └── src/
│       ├── app/             Page addresses
│       ├── app-gen/         Page content, menus and colours
│       ├── appkit/          Shared tables, forms and tools
│       └── portal/          NUML design, maps, bus card, phone tracking
├── api/                     NestJS API
│   ├── src/
│   │   ├── bustrackr/       Students, buses, routes, trips, fees, cards
│   │   ├── tracking/        Phone pairing and live positions
│   │   └── auth/            Sign-in and roles
│   └── prisma/              Database schema and migrations
├── database/                MySQL export with demo data
├── docs/                    Demo video and screenshots
├── spec/                    The spec the app was first generated from
├── setup.sh                 First-time setup
└── start.sh                 Starts everything
```

## Development

Run each in its own terminal:

```bash
cd api && bun run start:dev
cd web && bun run dev
```

- API documentation: http://localhost:5197/apis/v1/docs
- After a schema change, add a folder to `api/prisma/migrations`, then run `bunx prisma migrate deploy` in `api/`.
- The base of the app was generated from `spec/`. Running the generator again would overwrite the custom work.

## Deploy online

The live demo runs the website on Vercel and the API, MySQL and uploaded files on Railway.

1. **Railway:** create a project with a MySQL database and a service built from `api/` (it uses `api/Dockerfile`). Attach a volume at `/data`.
2. Set these on the API service: `DATABASE_URL` (from the MySQL service), `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `COOKIE_SECURE=true`, `UPLOAD_DIR=/data/uploads`, `PORT=8080`, and both `APP_WEB_URL` and `PUBLIC_URL` set to the website address.
3. **Vercel:** deploy `web/` and set `APP_API_PROXY` to the API's Railway address.
4. Phones then use the website address directly, so no tunnel is needed.

The API loads `api/seed.sql` into an empty database on its first start, if that file is present. It is not in the repository, because it holds password hashes. On a small Railway database, creating the tables can take a long time.

## Troubleshooting

| Problem | Fix |
|---|---|
| The database did not answer | Start MySQL, then check `DATABASE_URL` in `api/.env` |
| Port is already in use | The system is already running in another window. Close that first |
| "did not give a working address" | The tunnel service is busy, or the ngrok token is wrong. It tries again by itself. See `.logs/tunnel.log` |
| Location is blocked on the phone | Allow location for the site in the browser settings, then press start again |
| The phone says the link has ended | Make a new QR code for that bus |
| The bus shows "GPS offline" | Open the page on the phone again and keep the screen on |

## Security

- `api/.env`, `demo-logins.txt` and tunnel tokens are never committed. The only passwords in this README are for the demo accounts on the live site.
- The first start replaces the sign-in secrets and every password.
- The API listens only on the local computer. Phones reach it through the web app over https.
- A connected phone can only send positions for its own bus.

## Known gaps

- No email service is connected, so password reset links appear only in the office **System mailbox**.
- Tracking needs an open browser page. Background tracking would need a mobile app.
- The audit log page exists, but the API does not write entries to it yet. Each record still shows its own status history.

## Credits

- Built by [Ahsan Ali](https://github.com/AhsanAli2030) as a final year project.
- Maps © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- The NUML name, crest and bus photograph belong to the National University of Modern Languages and come from its websites. Ask the university before reusing them.
