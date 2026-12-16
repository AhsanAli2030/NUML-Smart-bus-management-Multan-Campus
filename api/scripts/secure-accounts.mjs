import 'dotenv/config';
import { randomBytes, randomInt } from 'node:crypto';
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const bcrypt = require('bcryptjs');
const mariadb = require('mariadb');

const api = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(process.env.LOGINS_FILE ?? path.join(api, '../demo-logins.txt'));
const envFile = path.resolve(process.env.ENV_FILE ?? path.join(api, '.env'));
const url = new URL(process.env.DATABASE_URL ?? '');

const letters = 'abcdefghjkmnpqrstuvwxyz23456789';
const part = () => Array.from({ length: 4 }, () => letters[randomInt(letters.length)]).join('');
const password = () => `Numl-${part()}-${part()}-${part()}`;

const db = await mariadb.createConnection({ host: url.hostname, port: Number(url.port || 3306), user: decodeURIComponent(url.username), password: decodeURIComponent(url.password), database: url.pathname.slice(1), allowPublicKeyRetrieval: true });
await db.beginTransaction();
try {
  const users = await db.query('SELECT id, email, role FROM `User` ORDER BY role, email');
  const lines = [];
  for (const u of users) {
    const pw = password();
    await db.query('UPDATE `User` SET passwordHash = ? WHERE id = ?', [bcrypt.hashSync(pw, 10), u.id]);
    lines.push(`${u.role.padEnd(16)}${u.email.padEnd(40)}${pw}`);
  }
  await db.query('UPDATE `RefreshToken` SET revoked = 1');
  await db.query('UPDATE `AppSession` SET endedAt = NOW(3) WHERE endedAt IS NULL');
  writeFileSync(`${out}.new`, `NUML Smart Bus sign-in details. Keep this file private.\n\n${lines.join('\n')}\n`, { mode: 0o600 });
  const env = readFileSync(envFile, 'utf8').replace(/^(JWT_(?:ACCESS|REFRESH)_SECRET)=.*$/gm, (_, name) => `${name}="${randomBytes(32).toString('hex')}"`);
  writeFileSync(envFile, env, { mode: 0o600 });
  await db.commit();
  renameSync(`${out}.new`, out);
  console.log(`New passwords set for ${users.length} accounts. They are in ${path.basename(out)}.`);
} catch (err) {
  await db.rollback();
  throw err;
} finally {
  await db.end();
}
