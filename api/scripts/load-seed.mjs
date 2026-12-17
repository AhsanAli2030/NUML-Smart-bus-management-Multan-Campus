import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const mariadb = require('mariadb');
const url = new URL(process.env.DATABASE_URL);
const db = await mariadb.createConnection({ host: url.hostname, port: Number(url.port || 3306), user: decodeURIComponent(url.username), password: decodeURIComponent(url.password), database: url.pathname.slice(1), allowPublicKeyRetrieval: true, connectTimeout: 30000 });
const attempt = (sql) => db.query(sql).catch((err) => console.log(`skipped: ${sql} (${err.code})`));
const t0 = Date.now();
const say = (text) => console.log(`[data ${((Date.now() - t0) / 1000).toFixed(1)}s] ${text}`);
say('connected');
for (const v of await db.query("SHOW VARIABLES WHERE Variable_name IN ('version','innodb_flush_method','innodb_use_native_aio','log_bin','innodb_doublewrite','innodb_use_fdatasync','performance_schema','datadir','innodb_redo_log_capacity','innodb_buffer_pool_size')")) say(`${v.Variable_name} = ${v.Value}`);

// sessions left behind by a start that was cut off still hold their locks: end them
const mine = Number((await db.query('SELECT CONNECTION_ID() AS id'))[0].id);
for (const o of await db.query('SHOW FULL PROCESSLIST')) {
  if (Number(o.Id) === mine || o.User !== decodeURIComponent(url.username)) continue;
  say(`ending old session ${o.Id}: ${o.Command} ${o.Time}s ${o.State ?? ''} ${String(o.Info ?? '').slice(0, 60)}`);
  await attempt(`KILL ${Number(o.Id)}`);
}
const watch = await mariadb.createConnection({ host: url.hostname, port: Number(url.port || 3306), user: decodeURIComponent(url.username), password: decodeURIComponent(url.password), allowPublicKeyRetrieval: true, connectTimeout: 30000 });
const watching = setInterval(async () => {
  const rows = await watch.query('SHOW FULL PROCESSLIST').catch(() => []);
  for (const o of rows) if (o.Command !== 'Sleep' && o.Command !== 'Daemon' && !String(o.Info ?? '').startsWith('SHOW FULL')) say(`  db thread ${o.Id} ${o.User}: ${o.Command} ${o.Time}s [${o.State ?? ''}] ${String(o.Info ?? '').slice(0, 50)}`);
}, 15000);
await attempt('SET SESSION lock_wait_timeout = 600');

// a small hosted disk is slow to confirm every write: let MySQL confirm once a second instead
await attempt('SET GLOBAL innodb_flush_log_at_trx_commit = 2');
await attempt('SET GLOBAL innodb_buffer_pool_size = 268435456');
await attempt('SET GLOBAL innodb_log_writer_threads = OFF');
await attempt('SET GLOBAL sync_binlog = 0');
await attempt('SET SESSION sql_log_bin = 0');
say('settings applied');

const file = 'seed.sql';
const done = await db.query("SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = '_seed_done'");
say(Number(done[0].n) ? 'data is already loaded' : 'loading data');
if (existsSync(file) && Number(done[0].n) === 0) {
  const start = Date.now();
  const took = () => `${((Date.now() - start) / 1000).toFixed(0)}s`;
  await db.query('SET FOREIGN_KEY_CHECKS = 0');
  const old = await db.query("SELECT table_name AS t FROM information_schema.tables WHERE table_schema = DATABASE() AND table_type = 'BASE TABLE'");
  for (const { t } of old) {
    await db.query(`DROP TABLE \`${t}\``);
    say(`removed ${t}`);
  }
  if (old.length) console.log(`Removed ${old.length} half-loaded tables (${took()})`);
  const statements = readFileSync(file, 'utf8').split(/;[ \t]*\r?\n/).map((s) => s.trim()).filter((s) => s && !/^(CREATE DATABASE|USE) /i.test(s));
  let tables = 0;
  for (const sql of statements) {
    await db.query(sql);
    const made = /^CREATE TABLE `([^`]+)`/.exec(sql);
    if (made) console.log(`Table ${++tables}: ${made[1]} (${took()})`);
  }
  await db.query('SET FOREIGN_KEY_CHECKS = 1');
  await db.query('CREATE TABLE `_seed_done` (`at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP)');
  console.log(`Demo data loaded in ${took()}.`);
}
clearInterval(watching);
await watch.end();
await db.end();
