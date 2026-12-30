import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { getDb } from './db.js';

const db = getDb();
await db.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));
console.log('Table ready');
await db.end();
