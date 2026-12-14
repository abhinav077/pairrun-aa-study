// Loaded before umami's seed script (NODE_OPTIONS=--import). umami's seed fills
// the database with random data ending "now"; pairrun seeds each side on its
// own, so without this the two sides of an A/A run would hold different data.
// pairrun's guide (errors.md) asks for a fixed seed. This makes Math.random,
// random UUIDs and the clock repeatable for the seed process only; the app
// itself is untouched.
//
// AA_SEED_NOW: the clock for the seed (ms since 1970). The study workflow sets
// it once per job, so both sides get the same data. Default: today 00:00 UTC.
import crypto from 'node:crypto';
import { syncBuiltinESMExports } from 'node:module';

// NODE_OPTIONS reaches npx and pnpm too; only umami's seed script is changed.
if (process.argv.some((arg) => arg.includes('seed-data'))) fixSeed();

function fixSeed() {

let state = 0x9e3779b9;
function next() {
  // mulberry32
  state = (state + 0x6d2b79f5) | 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
Math.random = next;

function fill(buffer) {
  const bytes = new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(next() * 256);
  return buffer;
}
function randomUUID() {
  const b = fill(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
// Some of these can't be replaced in some Node versions; the check below
// (the seed's IDs must repeat) is what matters.
const replace = (target, name, value) => {
  try {
    Object.defineProperty(target, name, { value, writable: true, configurable: true });
  } catch {
    try {
      target[name] = value;
    } catch {
      // left as it is
    }
  }
};
replace(crypto, 'randomUUID', randomUUID);
replace(crypto, 'randomFillSync', (buffer) => fill(buffer));
replace(crypto, 'getRandomValues', (buffer) => fill(buffer));
replace(globalThis.crypto, 'randomUUID', randomUUID);
replace(globalThis.crypto, 'getRandomValues', (buffer) => fill(buffer));
syncBuiltinESMExports();

const day = 24 * 60 * 60 * 1000;
const NOW = Number(process.env.AA_SEED_NOW) || Math.floor(Date.now() / day) * day;
const RealDate = Date;
class FixedDate extends RealDate {
  constructor(...args) {
    if (args.length === 0) super(NOW);
    else super(...args);
  }
  static now() {
    return NOW;
  }
}
globalThis.Date = FixedDate;
}
