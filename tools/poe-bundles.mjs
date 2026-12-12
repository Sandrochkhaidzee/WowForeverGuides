// Read Path of Exile 2's Bundles2 archive (the game install) to list and extract files.
// Needs: npm i ooz-wasm (the Oodle decompressor). Set POE2_BUNDLES to your install's Bundles2 folder.
// usage: node tools/poe-bundles.mjs list <regex>          -> prints matching paths
//        node tools/poe-bundles.mjs get <outdir> <regex>  -> writes matching files (.dds: open with Pillow)
import fs from "node:fs";
import path from "node:path";
import { decompress } from "ooz-wasm";

const ROOT = process.env.POE2_BUNDLES || "E:/Steam/steamapps/common/Path of Exile 2/Bundles2";

function readBundle(buf) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const uncompressed = Number(dv.getBigUint64(12 + 8, true));
  const blockCount = dv.getUint32(12 + 24, true);
  const gran = dv.getUint32(12 + 28, true);
  let p = 12 + 48;
  const sizes = [];
  for (let i = 0; i < blockCount; i++) { sizes.push(dv.getUint32(p, true)); p += 4; }
  const out = new Uint8Array(uncompressed);
  let o = 0;
  for (let i = 0; i < blockCount; i++) {
    const raw = Math.min(gran, uncompressed - o);
    out.set(decompress(buf.subarray(p, p + sizes[i]), raw), o);
    o += raw; p += sizes[i];
  }
  return out;
}

// murmurhash64a, seed 0x1337b33f, of the lowercased path
const M = 0xc6a4a7935bd1e995n, MASK = (1n << 64n) - 1n;
function murmur64a(str) {
  const key = Buffer.from(str.toLowerCase(), "utf8");
  let h = (0x1337b33fn ^ (BigInt(key.length) * M)) & MASK;
  const n = key.length >> 3;
  for (let i = 0; i < n; i++) {
    let k = key.readBigUInt64LE(i * 8);
    k = (k * M) & MASK; k ^= k >> 47n; k = (k * M) & MASK;
    h ^= k; h = (h * M) & MASK;
  }
  const rem = key.length & 7;
  if (rem) {
    let t = 0n;
    for (let i = rem - 1; i >= 0; i--) t = (t << 8n) | BigInt(key[n * 8 + i]);
    h ^= t; h = (h * M) & MASK;
  }
  h ^= h >> 47n; h = (h * M) & MASK; h ^= h >> 47n;
  return h;
}

function loadIndex() {
  const idx = readBundle(fs.readFileSync(path.join(ROOT, "_.index.bin")));
  const dv = new DataView(idx.buffer, idx.byteOffset, idx.byteLength);
  let p = 0;
  const u32 = () => { const v = dv.getUint32(p, true); p += 4; return v; };
  const bundles = [];
  const nb = u32();
  for (let i = 0; i < nb; i++) { const l = u32(); bundles.push(Buffer.from(idx.subarray(p, p + l)).toString("utf8")); p += l; u32(); }
  const files = new Map();
  const nf = u32();
  for (let i = 0; i < nf; i++) { const h = dv.getBigUint64(p, true); p += 8; files.set(h, { b: u32(), off: u32(), size: u32() }); }
  const reps = [];
  const nr = u32();
  for (let i = 0; i < nr; i++) { p += 8; reps.push([u32(), u32(), u32()]); }
  const pathData = readBundle(idx.subarray(p));
  const paths = [];
  for (const [off, size] of reps) {
    const d = new DataView(pathData.buffer, pathData.byteOffset + off, size);
    let q = 0, base = false, names = [];
    while (q + 4 <= size) {
      let i = d.getUint32(q, true); q += 4;
      if (i === 0) { base = !base; if (base) names = []; continue; }
      i -= 1;
      let e = q; while (pathData[pathData.byteOffset + off + e] !== 0) e++;
      let s = Buffer.from(pathData.subarray(off + q, off + e)).toString("utf8"); q = e + 1;
      if (i < names.length) s = names[i] + s;
      if (base) names.push(s); else paths.push(s);
    }
  }
  return { bundles, files, paths };
}

const [, , cmd, a, b] = process.argv;
const I = loadIndex();
if (cmd === "list") {
  const re = new RegExp(a, "i");
  const hits = I.paths.filter((x) => re.test(x));
  console.log(hits.join("\n"));
  console.error(`${hits.length} of ${I.paths.length} files`);
} else if (cmd === "get") {
  const re = new RegExp(b, "i");
  const cache = new Map();
  let n = 0;
  for (const x of I.paths.filter((x) => re.test(x))) {
    const f = I.files.get(murmur64a(x));
    if (!f) { console.error("no hash", x); continue; }
    if (!cache.has(f.b)) { cache.clear(); cache.set(f.b, readBundle(fs.readFileSync(path.join(ROOT, I.bundles[f.b] + ".bundle.bin")))); }
    const data = cache.get(f.b).subarray(f.off, f.off + f.size);
    const out = path.join(a, x);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, data);
    n++;
  }
  console.error(`wrote ${n} files`);
}
