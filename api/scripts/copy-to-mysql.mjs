import 'dotenv/config';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { PGlite } = await import('@electric-sql/pglite');
const mariadb = require('mariadb');

const args = process.argv.slice(2);
const at = args.indexOf('--from');
const from = path.resolve(at >= 0 ? args[at + 1] : path.join(path.dirname(fileURLToPath(import.meta.url)), '../pgdata'));
const url = new URL(process.env.DATABASE_URL ?? '');
if (url.protocol !== 'mysql:') throw new Error('DATABASE_URL must be a mysql:// address');

const pg = new PGlite(from);
await pg.waitReady;
const my = await mariadb.createConnection({ host: url.hostname, port: Number(url.port || 3306), user: decodeURIComponent(url.username), password: decodeURIComponent(url.password), database: url.pathname.slice(1), allowPublicKeyRetrieval: true, bigIntAsNumber: true });

const tables = (await pg.query(`SELECT table_name AS t FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY 1`)).rows.map((r) => r.t).filter((t) => t !== '_prisma_migrations');
const count = async (t) => Number((await my.query(`SELECT COUNT(*) AS n FROM \`${t}\``))[0].n);

for (const t of tables) {
  if (await count(t)) {
    console.error(`${url.pathname.slice(1)} already has data in ${t}. Nothing was copied.`);
    process.exit(1);
  }
}

const pick = (c) => {
  const name = `"${c.column_name}"`;
  if (c.data_type.startsWith('timestamp')) return `to_char(${name}, 'YYYY-MM-DD HH24:MI:SS.MS') AS ${name}`;
  if (c.data_type === 'boolean') return `CASE WHEN ${name} THEN 1 WHEN NOT ${name} THEN 0 END AS ${name}`;
  return `${name}::text AS ${name}`;
};

let bad = 0;
await my.beginTransaction();
await my.query('SET FOREIGN_KEY_CHECKS = 0');
for (const t of tables) {
  const columns = (await pg.query(`SELECT column_name, data_type FROM information_schema.columns WHERE table_schema = 'public' AND table_name = $1 ORDER BY ordinal_position`, [t])).rows;
  const known = new Set((await my.query(`SHOW COLUMNS FROM \`${t}\``)).map((c) => c.Field));
  const use = columns.filter((c) => known.has(c.column_name));
  const dropped = columns.filter((c) => !known.has(c.column_name)).map((c) => c.column_name);
  const rows = (await pg.query(`SELECT ${use.map(pick).join(', ')} FROM "${t}"`)).rows;
  if (rows.length) await my.batch(`INSERT INTO \`${t}\` (${use.map((c) => `\`${c.column_name}\``).join(', ')}) VALUES (${use.map(() => '?').join(', ')})`, rows.map((r) => use.map((c) => r[c.column_name])));
  const n = await count(t);
  if (n !== rows.length) bad += 1;
  console.log(`${n === rows.length ? 'ok ' : 'BAD'} ${t}: ${rows.length} -> ${n}${dropped.length ? ` (not copied: ${dropped.join(', ')})` : ''}`);
}
await my.query('SET FOREIGN_KEY_CHECKS = 1');
if (bad) await my.rollback();
else await my.commit();

const links = await my.query(`SELECT TABLE_NAME t, COLUMN_NAME c, REFERENCED_TABLE_NAME rt, REFERENCED_COLUMN_NAME rc FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA = DATABASE() AND REFERENCED_TABLE_NAME IS NOT NULL`);
let broken = 0;
for (const l of links) broken += Number((await my.query(`SELECT COUNT(*) AS n FROM \`${l.t}\` a LEFT JOIN \`${l.rt}\` b ON a.\`${l.c}\` = b.\`${l.rc}\` WHERE a.\`${l.c}\` IS NOT NULL AND b.\`${l.rc}\` IS NULL`))[0].n);
await my.end();
await pg.close();
console.log(bad ? `\n${bad} tables did not match. Nothing was saved.` : `\nCopied ${tables.length} tables into ${url.pathname.slice(1)}. Broken links: ${broken}.`);
process.exit(bad || broken ? 1 : 0);
