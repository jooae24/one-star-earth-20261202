// one-star-earth-20261202: validates the one-line 1-star review of Planet
// Earth and writes it to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written
// by hand. Gate: 1-159 Unicode code points, one line, a review of the planet.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 159;
const ENTRY =
  'One star. Beautiful from space, but breathing costs rent, the oceans keep rising, and customer service has been "experiencing high volume" since 1973.';

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A review with a doubled space reads as a typo, not a joke.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The line must read as a review of the planet itself, with a star rating
// and a specific, recognisable complaint about Earth. The 1973 customer
// service queue is the angle no other review takes.
if (!/^One star/i.test(ENTRY)) {
  throw new Error("entry should open with the one-star rating");
}
if (!/customer service/i.test(ENTRY)) {
  throw new Error("entry should name the customer-service complaint");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
