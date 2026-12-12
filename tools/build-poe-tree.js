#!/usr/bin/env node
/* =========================================================
   Path of Exile 2 passive tree -> assets/poe/tree/tree-<ver>.js

   Reads Path of Building (PoE2)'s tree data for a patch:
     https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2
     src/TreeData/<ver>/tree.lua, skills.webp, frame.webp, background-<class>.webp
   and writes a compact tree the guide's Passive Tree tab draws,
   one file per class: assets/poe/tree/tree-<ver>-<class>.js.

   Usage:
     node tools/build-poe-tree.js <folder with tree.lua + webp files> [ver=1_0] [class=Mercenary]

   Nothing is executed from tree.lua: it is parsed as a data table.
   Needs Python with Pillow to cut the ascendancy backgrounds.
   ========================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const SRC = process.argv[2];
const VER = process.argv[3] || "1_0";
const CLASS = process.argv[4] || "Mercenary";
if (!SRC) { console.error("usage: node tools/build-poe-tree.js <PoB TreeData/<ver> folder> [ver] [class]"); process.exit(1); }
const OUT = path.join(__dirname, "..", "assets", "poe", "tree");
fs.mkdirSync(OUT, { recursive: true });

/* ---------- Lua table literal -> JS value ---------- */
function parseLua(src) {
  src = src.replace(/^\s*return\s*/, "");
  let i = 0;
  const ws = () => { for (;;) { while (/\s/.test(src[i])) i++; if (src.startsWith("--", i)) { while (i < src.length && src[i] !== "\n") i++; } else break; } };
  const str = () => {
    const q = src[i++]; let s = "";
    while (src[i] !== q) { if (src[i] === "\\") { i++; const c = src[i++]; s += c === "n" ? "\n" : c === "t" ? "\t" : c; } else s += src[i++]; }
    i++; return s;
  };
  function val() {
    ws(); const c = src[i];
    if (c === "{") return table();
    if (c === '"' || c === "'") return str();
    const m = /^(-?\d+(\.\d+)?([eE][-+]?\d+)?|true|false|nil)/.exec(src.slice(i, i + 40));
    if (!m) throw new Error("tree.lua: unexpected text at " + i + ": " + src.slice(i, i + 40));
    i += m[0].length;
    return m[0] === "true" ? true : m[0] === "false" ? false : m[0] === "nil" ? null : Number(m[0]);
  }
  function table() {
    i++; const obj = {}; const arr = []; let n = 1;
    for (;;) {
      ws(); if (src[i] === "}") { i++; break; }
      let key = null;
      if (src[i] === "[") { i++; ws(); key = src[i] === '"' ? str() : val(); ws(); i++; ws(); i++; }
      else { const m = /^([A-Za-z_][A-Za-z0-9_]*)\s*=(?!=)/.exec(src.slice(i, i + 200)); if (m) { key = m[1]; i += m[0].length; } }
      const v = val();
      if (key === null) key = n++;
      if (typeof key === "number" && key === arr.length + 1) arr.push(v);
      obj[key] = v;
      ws(); if (src[i] === "," || src[i] === ";") i++;
    }
    return arr.length && arr.length === Object.keys(obj).length ? arr : obj;
  }
  return val();
}

const list = (v) => (Array.isArray(v) ? v : v ? Object.values(v) : []);
const T = parseLua(fs.readFileSync(path.join(SRC, "tree.lua"), "utf8"));
const C = T.constants;
const cls = list(T.classes).find((c) => c.name === CLASS);
if (!cls) throw new Error("class not found: " + CLASS);
const ASC = list(cls.ascendancies).map((a) => a.id);

/* ---------- node positions ---------- */
// Lua lists start at 1: a dense group table became a JS array starting at 0
const group = (g) => (Array.isArray(T.groups) ? T.groups[g - 1] : T.groups[g]);
function pos(n) {
  const g = group(n.group);
  const r = C.orbitRadii[n.orbit];
  const angles = C.orbitAnglesByOrbit && C.orbitAnglesByOrbit[n.orbit];
  const a = angles && angles[n.orbitIndex] !== undefined ? angles[n.orbitIndex] : (2 * Math.PI * n.orbitIndex) / C.skillsPerOrbit[n.orbit];
  return [g.x + r * Math.sin(a), g.y - r * Math.cos(a)];
}

/* ---------- icon sprite (skills.webp) ---------- */
const SPR = T.spriteCoords["skills.webp"];
const icons = [], iconIdx = {};
function iconOf(p) {
  if (!p || !SPR[p]) return -1;
  if (iconIdx[p] === undefined) { const s = SPR[p]; iconIdx[p] = icons.length; icons.push([s.x, s.y, s.w, s.h]); }
  return iconIdx[p];
}

/* ---------- nodes ---------- */
const keep = {};
const nodes = [];
const groupsOut = [], groupIdx = {};   // centres of the rings, for links that follow a ring
for (const [id, n0] of Object.entries(T.nodes)) {
  if (n0.isOnlyImage || n0.group === undefined || !group(n0.group)) continue;
  if (n0.ascendancyName && !ASC.includes(n0.ascendancyName)) continue;
  // nodes shared with another class show this class's version
  const n = n0.options && !Array.isArray(n0.options) && n0.options[CLASS] ? Object.assign({}, n0, n0.options[CLASS]) : n0;
  const [x, y] = pos(n0);
  const kind = n0.classesStart ? "start" : n0.isAscendancyStart ? "ascstart" : n0.isKeystone ? "keystone"
    : n0.isJewelSocket ? "jewel" : n0.isAttribute ? "attr" : n0.isNotable ? "notable" : "normal";
  const o = { i: +id, x: Math.round(x), y: Math.round(y), k: kind, c: iconOf(n.icon), n: n.name, s: list(n.stats) };
  if (n0.orbit) {
    if (groupIdx[n0.group] === undefined) { const g = group(n0.group); groupIdx[n0.group] = groupsOut.length; groupsOut.push([Math.round(g.x), Math.round(g.y)]); }
    o.g = groupIdx[n0.group]; o.o = n0.orbit;
  }
  if (n0.ascendancyName) o.a = n0.ascendancyName;
  if (n0.classesStart) o.cs = n0.classesStart;
  if (n0.flavourText) o.f = n0.flavourText;
  // choice nodes (e.g. Deadeye's Projectile Proximity Specialisation): the options you pick between, keyed by effect id
  if (n0.isMultipleChoiceVariant && n0.options) o.opt = list(n0.options).map((p) => ({ id: p.effectId, n: p.name, c: iconOf(p.icon), s: list(p.stats) }));
  nodes.push(o); keep[id] = 1;
}

/* ---------- links (each once; orbit != 0 means an arc of that radius) ---------- */
const links = [], seen = {};
for (const [id, n] of Object.entries(T.nodes)) {
  if (!keep[id]) continue;
  for (const l of list(n.connections)) {
    if (!keep[l.id]) continue;
    const k = Math.min(+id, l.id) + "-" + Math.max(+id, l.id);
    if (seen[k]) continue;
    seen[k] = 1;
    const a = T.nodes[id], b = T.nodes[l.id];
    if ((a.ascendancyName || "") !== (b.ascendancyName || "")) continue; // class start <-> ascendancy is not drawn
    links.push(l.orbit ? [+id, l.id, l.orbit] : [+id, l.id]);
  }
}

/* ---------- frames (frame.webp) ---------- */
const FR = T.spriteCoords["frame.webp"];
const frames = {};
for (const k of ["PSSkillFrame", "PSSkillFrameActive", "NotableFrameUnallocated", "NotableFrameAllocated",
  "KeystoneFrameUnallocated", "KeystoneFrameAllocated", "JewelFrameUnallocated", "JewelFrameAllocated",
  "AscendancyFrameNormalUnallocated", "AscendancyFrameNormalAllocated", "AscendancyFrameNotableUnallocated", "AscendancyFrameNotableAllocated", "AscendancyMiddle"]) {
  if (FR[k]) frames[k] = [FR[k].x, FR[k].y, FR[k].w, FR[k].h];
}

/* ---------- copy sprites, cut each ascendancy's background ---------- */
fs.copyFileSync(path.join(SRC, "skills.webp"), path.join(OUT, "skills.webp"));
fs.copyFileSync(path.join(SRC, "frame.webp"), path.join(OUT, "frame.webp"));
const bgFile = "background-" + CLASS.toLowerCase() + ".webp";
const BG = T.spriteCoords[bgFile] || {};
const cuts = list(cls.ascendancies).map((a) => {
  const s = BG[a.background && a.background.image];
  return s ? { name: a.id, x: s.x, y: s.y, w: s.w, h: s.h, out: "asc-" + a.id.toLowerCase().replace(/[^a-z]+/g, "-") + ".webp" } : null;
}).filter(Boolean);
if (cuts.length && fs.existsSync(path.join(SRC, bgFile))) {
  const py = `
import sys, json
from PIL import Image
src, out, cuts = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
im = Image.open(src)
for c in cuts:
    p = im.crop((c["x"], c["y"], c["x"] + c["w"], c["y"] + c["h"]))
    p.thumbnail((900, 900))
    p.save(out + "/" + c["out"], quality=80)
`;
  execFileSync("python", ["-c", py, path.join(SRC, bgFile), OUT, JSON.stringify(cuts)], { stdio: "inherit" });
}

/* ---------- write ---------- */
const startNode = nodes.find((n) => n.k === "start" && String(n.cs).includes(CLASS));
const data = {
  ver: VER.replace("_", "."),
  orbitRadii: list(C.orbitRadii),
  cls: CLASS,
  start: startNode ? startNode.i : null,
  ascendancies: list(cls.ascendancies).map((a) => ({ name: a.id, bg: (cuts.find((c) => c.name === a.id) || {}).out || null })),
  icons, frames, groups: groupsOut, nodes, links,
};
const file = path.join(OUT, "tree-" + VER + "-" + CLASS.toLowerCase() + ".js");
fs.writeFileSync(file,
  "/* Path of Exile 2 passive tree " + data.ver + " for the " + CLASS + ", made by tools/build-poe-tree.js\n" +
  "   from Path of Building (PoE2) TreeData/" + VER + ". Don't edit by hand. */\n" +
  "window.POE_TREE = " + JSON.stringify(data) + ";\n");
console.log(`wrote ${path.relative(process.cwd(), file)}: ${nodes.length} nodes, ${links.length} links, ${icons.length} icons, ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
