/**
 * Seed the two demo accounts the login screen's quick-access buttons use.
 * Idempotent (upsert by email) so it can run repeatedly. Passwords are bcrypt-hashed.
 */
import "dotenv/config";
import { PrismaClient, Role } from "../src/prisma/client";
import * as bcrypt from "bcryptjs";
import { createPrismaAdapter } from "../src/prisma/create-prisma-adapter";
import { seedBustrackr } from "./seed-bustrackr";

const prisma = new PrismaClient({ adapter: createPrismaAdapter() });

// [modctl:accounts] a generated app has no starter accounts (their passwords are public); see tools/modctl/src/app/setup-admin.ts
import { createHash } from "node:crypto";
import { existsSync as envExists, readFileSync as readEnv } from "node:fs";
import { join as joinPath } from "node:path";
import { parse as parseEnv } from "dotenv";
const STARTER_EMAILS = ["admin@codecraft.dev","sam@codecraft.dev"];
// the app's own secret first: a parent process (Studio, a test runner) may have set a different one in the environment
const APP_ENV = joinPath(__dirname, "..", ".env");
const SETUP_SECRET = (envExists(APP_ENV) ? parseEnv(readEnv(APP_ENV)).JWT_ACCESS_SECRET : undefined) ?? process.env.JWT_ACCESS_SECRET;
const demoUsers = false
  ? [{ email: "setup-admin@app.local", password: createHash("sha256").update(`setup-admin:${SETUP_SECRET}`).digest("base64url").slice(0, 24), firstName: "Setup", lastName: "Admin", role: Role.ADMIN }]
  : [];
// [/modctl:accounts]

async function main() {
  await prisma.user.updateMany({ where: { email: { in: STARTER_EMAILS } }, data: { isActive: false } });
  for (const u of demoUsers) {
    const passwordHash = bcrypt.hashSync(u.password, 10);
    await prisma.user.upsert({
      where: { email: u.email },
      update: { firstName: u.firstName, lastName: u.lastName, role: u.role, isActive: true },
      create: { email: u.email, passwordHash, firstName: u.firstName, lastName: u.lastName, role: u.role },
    });
    console.log(`Seeded ${u.role.padEnd(5)} ${u.email}`);
  }
  await seedBustrackr(prisma);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
