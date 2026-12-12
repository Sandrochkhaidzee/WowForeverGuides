/* =========================================================
   Path of Exile 2 passive tree viewer.
   Draws window.POE_TREE (assets/poe/tree/tree-<ver>-<class>.js, made by
   tools/build-poe-tree.js) on a canvas with the game's node art,
   and lights up one act of a build (window.POE_BUILD_TREE).

   PoeTree.mount(el, actId, prevActId) draws the main tree;
   PoeTree.ascendancy(el, actId, name) draws an ascendancy.
   ========================================================= */

(function () {
  "use strict";
  const T = window.POE_TREE, B = window.POE_BUILD_TREE;
  if (!T || !B) return;
  const BASE = new URL("../poe/tree/", document.currentScript.src).href;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- data ---------- */
  const N = {};
  T.nodes.forEach((n) => { N[n.i] = n; });
  // nodes with no links (Sinister jewel sockets, notables only jewels grant) are not on the tree you walk
  const DEG = {};
  T.links.forEach(([a, b]) => { DEG[a] = 1; DEG[b] = 1; });
  const INBUILD = new Set();
  Object.values(B).forEach((a) => ["main", "set1", "set2", "bridges"].forEach((k) => (a[k] || []).forEach((i) => INBUILD.add(i))));
  const MAIN = T.nodes.filter((n) => !n.a && (DEG[n.i] || INBUILD.has(n.i)));
  /* the build's Ascendancy, drawn inside the centre circle the way 1.0 shows it: its start sits just inside
     your class's socket and the rest fans in towards the middle (rotated and scaled from the tree data) */
  const ASC_NAME = ((window.POE_GUIDE || {}).ascendancy || {}).name || ((T.ascendancies || [])[0] || {}).name;
  const CENTRE = (() => {
    const ns = T.nodes.filter((n) => n.a === ASC_NAME), st0 = ns.find((n) => n.k === "ascstart"), sock = T.nodes.find((n) => n.i === T.start);
    if (!ns.length || !st0 || !sock) return [];
    let mx = 1, dx = 0, dy = 0;
    ns.forEach((n) => { mx = Math.max(mx, Math.hypot(n.x - st0.x, n.y - st0.y)); dx += n.x - st0.x; dy += n.y - st0.y; });
    const R0 = Math.hypot(sock.x, sock.y), sa = Math.atan2(sock.y, sock.x);
    const S = [Math.cos(sa) * (R0 - 140), Math.sin(sa) * (R0 - 140)];              // start: just inside the socket
    const rot = Math.atan2(-S[1], -S[0]) - Math.atan2(dy, dx), k = 1080 / mx;      // fan points at the centre
    const c = Math.cos(rot), si = Math.sin(rot);
    return ns.map((n) => { const x = (n.x - st0.x) * k, y = (n.y - st0.y) * k;
      return Object.assign({}, n, { x: S[0] + x * c - y * si, y: S[1] + x * si + y * c, g: undefined, o: undefined }); });
  })();
  const CN = {}; CENTRE.forEach((n) => { CN[n.i] = n; });
  /* the centre: the game's ring (PassiveTreeMainCircle), the class art inside it, and the lit socket
     of your class. 1 px of the 4008 px game image = 0.938 tree units (sockets sit 1567 px out, starts 1470 units). */
  const PX = 0.938, RING = 4008 * PX, ART_R = 1330;
  const PLAYABLE = ["Warrior", "Ranger", "Huntress", "Mercenary", "Sorceress", "Witch", "Monk", "Druid", "Duelist", "Shadow"];
  const startLabel = (n) => (n.cs || []).filter((c) => PLAYABLE.includes(c)).join(" · ");
  const SIZE = { normal: 30, attr: 24, notable: 44, keystone: 60, jewel: 38, start: 50, ascstart: 30 };
  const FRAME = {
    normal: ["PSSkillFrame", "PSSkillFrameActive", 1.42],
    attr: ["PSSkillFrame", "PSSkillFrameActive", 1.42],
    notable: ["NotableFrameUnallocated", "NotableFrameAllocated", 1.55],
    keystone: ["KeystoneFrameUnallocated", "KeystoneFrameAllocated", 1.6],
    jewel: ["JewelFrameUnallocated", "JewelFrameAllocated", 1.5],
  };
  const ASCFRAME = { normal: ["AscendancyFrameNormalUnallocated", "AscendancyFrameNormalAllocated", 1.5], notable: ["AscendancyFrameNotableUnallocated", "AscendancyFrameNotableAllocated", 1.5] };
  const COL = { main: "#e8b04a", set1: "#e0603a", set2: "#4fc0c8", travel: "#f4efe4", off: "#3a332b", attr: { str: "+5 to Strength", dex: "+5 to Dexterity", int: "+5 to Intelligence" } };

  const img = (f) => { const i = new Image(); i.src = BASE + f; return i; };
  const SKILLS = img("skills.webp"), FRAMES = img("frame.webp");
  const RINGIMG = img("centre-ring.webp"), ACTIVE = img("centre-active.webp"), CLASSART = img("class-" + String(T.cls).toLowerCase() + ".webp");
  const ready = Promise.all([SKILLS, FRAMES, RINGIMG, ACTIVE, CLASSART].map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve())));

  /* which sets each node belongs to in an act */
  function roles(actId) {
    const a = B[actId] || B.a4;
    const r = {};
    const add = (ids, k) => ids.forEach((i) => { (r[i] = r[i] || new Set()).add(k); });
    add(a.main, "main"); add(a.set1, "set1"); add(a.set2, "set2"); add(a.bridges || [], "travel"); add(a.asc || [], "main");
    if (T.start) add([T.start], "main");
    return r;
  }
  /* a choice node (e.g. Deadeye's Projectile Proximity Specialisation) shows the option the build picked */
  function pick(n, actId) {
    const a = B[actId] || B.a4, id = a && a.choice && a.choice[n.i];
    const o = id && (n.opt || []).find((p) => p.id === id);
    return o ? Object.assign({}, n, { n: o.n, s: o.s, c: o.c >= 0 ? o.c : n.c, chose: n.n }) : n;
  }
  const primary = (s) => (!s ? null : s.has("main") ? "main" : s.has("travel") ? "travel" : s.has("set1") ? "set1" : "set2");

  /* ---------- drawing ---------- */
  /* two nodes on the same ring of the same group: follow the ring, the short way round */
  function ringPath(ctx, a, b, X, Y) {
    const c = T.groups[a.g], R = T.orbitRadii[a.o];
    const a1 = Math.atan2(a.y - c[1], a.x - c[0]);
    let diff = Math.atan2(b.y - c[1], b.x - c[0]) - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    ctx.moveTo(X(a.x), Y(a.y));
    ctx.arc(X(c[0]), Y(c[1]), R * (X(1) - X(0)), a1, a1 + diff, diff < 0);
  }
  function arcPath(ctx, a, b, orb, X, Y) {
    const R = T.orbitRadii[Math.abs(orb)];
    const x1 = X(a.x), y1 = Y(a.y), x2 = X(b.x), y2 = Y(b.y);
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    if (!R || R < d / 2) { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); return; }
    const h = Math.sqrt(R * R - (d * d) / 4), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const s = orb > 0 ? 1 : -1;
    const cx = mx - (s * h * dy) / d, cy = my + (s * h * dx) / d;
    const a1 = Math.atan2(a.y - cy, a.x - cx), a2 = Math.atan2(b.y - cy, b.x - cx);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    const sc = (X(1) - X(0));
    ctx.moveTo(x1, y1);
    ctx.arc(X(cx), Y(cy), R * sc, a1, a1 + diff, diff < 0);
  }

  function drawNode(ctx, n, X, Y, s, on, frameSet) {
    const r = (SIZE[n.k] || 30) * s;
    const x = X(n.x), y = Y(n.y);
    if (r < 1.6) { // far out: just a dot
      ctx.fillStyle = on ? COL[on] : "#4a4238";
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      return;
    }
    if (n.k === "start") { // class start: the socket is part of the centre ring; label it with its classes
      if (s > 0.025) {
        const d = Math.hypot(n.x, n.y) || 1, out = 330; // just outside the socket, away from the centre
        const lx = X(n.x + (n.x / d) * out), ly = Y(n.y + (n.y / d) * out);
        ctx.font = `${Math.max(10, 64 * s)}px Cinzel, serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.lineWidth = Math.max(2, 10 * s); ctx.strokeStyle = "rgba(0,0,0,.85)"; ctx.strokeText(startLabel(n).toUpperCase(), lx, ly);
        ctx.fillStyle = on ? "#f0d48a" : "#8f8676"; ctx.fillText(startLabel(n).toUpperCase(), lx, ly);
        ctx.textBaseline = "alphabetic";
      }
      return;
    }
    const ic = T.icons[n.c];
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.closePath();
    ctx.fillStyle = "#0b0908"; ctx.fill();
    if (ic && SKILLS.complete) { ctx.clip(); ctx.drawImage(SKILLS, ic[0], ic[1], ic[2], ic[3], x - r, y - r, r * 2, r * 2); }
    ctx.restore();
    if (!on) { ctx.fillStyle = "rgba(6,5,4,.62)"; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    const fr = (frameSet || FRAME)[n.k] || (frameSet || FRAME).normal;
    const f = fr && T.frames[on ? fr[1] : fr[0]];
    if (f && FRAMES.complete) { const R = r * fr[2]; ctx.drawImage(FRAMES, f[0], f[1], f[2], f[3], x - R, y - R, R * 2, R * 2); }
    if (on && on !== "main") { // colour ring for weapon set / travel nodes
      ctx.strokeStyle = COL[on]; ctx.lineWidth = Math.max(2, 7 * s);
      if (on === "travel") ctx.setLineDash([Math.max(3, 10 * s), Math.max(3, 8 * s)]);
      ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    }
  }

  function drawLinks(ctx, nodes, R, X, Y, s, filterAsc) {
    const lw = Math.max(1, 9 * s);
    const groups = { off: [], main: [], set1: [], set2: [], travel: [] };
    for (const l of T.links) {
      const a = N[l[0]], b = N[l[1]];
      if (!a || !b || !!a.a !== !!filterAsc || (filterAsc && a.a !== filterAsc)) continue;
      if (a.k === "start" || b.k === "start") { if (!(R[a.i] && R[b.i])) continue; }
      const pa = primary(R[a.i]), pb = primary(R[b.i]);
      let k = "off";
      if (pa && pb) k = pa === "travel" || pb === "travel" ? "travel" : pa === "main" ? pb : pa === "main" || pb === "main" ? (pa === "main" ? pb : pa) : pa;
      groups[k].push(l);
    }
    for (const k of ["off", "set1", "set2", "travel", "main"]) {
      if (!groups[k].length) continue;
      ctx.beginPath();
      for (const l of groups[k]) {
        const a = N[l[0]], b = N[l[1]];
        if (a.g !== undefined && a.g === b.g && a.o === b.o && a.o) ringPath(ctx, a, b, X, Y);
        else if (l[2]) arcPath(ctx, a, b, l[2], X, Y);
        else { ctx.moveTo(X(a.x), Y(a.y)); ctx.lineTo(X(b.x), Y(b.y)); }
      }
      ctx.strokeStyle = k === "off" ? "#2c2620" : COL[k];
      ctx.lineWidth = k === "off" ? lw * 0.75 : lw * 1.35;
      if (k !== "off") { ctx.shadowColor = COL[k]; ctx.shadowBlur = 8; }
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  /* ---------- tooltip ---------- */
  let tip = null;
  function showTip(n, on, actId, isNew, ev) {
    n = pick(n, actId);
    if (!tip) { tip = document.createElement("div"); tip.className = "ptip"; document.body.appendChild(tip); }
    const a = B[actId] || B.a4;
    const attr = a.attr && a.attr[n.i];
    const kindName = { notable: "Notable", keystone: "Keystone", jewel: "Jewel socket", attr: "Attribute", start: "Class start", ascstart: "Ascendancy start" }[n.k] || (n.a ? n.a : "Passive");
    const where = { main: "Taken", set1: "Taken with weapon set 1 points", set2: "Taken with weapon set 2 points", travel: "Travel node: needed to connect the path" }[on];
    tip.innerHTML = `<div class="ptip-h ${n.k}">${esc(n.k === "attr" && attr ? COL.attr[attr].replace("+5 to ", "") : n.n)}</div>
      <div class="ptip-kind">${esc(kindName)}${n.a ? " · " + esc(n.a) : ""}</div>
      ${n.chose ? `<p class="ptip-f">Your pick on <b>${esc(n.chose)}</b></p>` : !n.chose && n.opt ? `<p class="ptip-f">A choice node: ${n.opt.map((o) => esc(o.n)).join(" or ")}</p>` : ""}
      <ul>${(n.k === "attr" && attr ? [COL.attr[attr]] : n.s).map((x) => `<li>${esc(x)}</li>`).join("") || (n.k === "attr" ? "<li>+5 to Strength, Dexterity or Intelligence: you choose</li>" : "")}</ul>
      ${n.f ? `<p class="ptip-f">${esc(n.f)}</p>` : ""}
      ${where ? `<p class="ptip-on ${on}">${where}${isNew ? " · new this act" : ""}</p>` : ""}`;
    tip.hidden = false;
    const W = innerWidth, H = innerHeight, r = tip.getBoundingClientRect();
    let x = ev.clientX + 18, y = ev.clientY + 14;
    if (x + r.width > W - 8) x = ev.clientX - r.width - 18;
    if (y + r.height > H - 8) y = Math.max(8, H - r.height - 8);
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  const hideTip = () => { if (tip) tip.hidden = true; };
  addEventListener("scroll", hideTip, { passive: true });

  /* ---------- the main tree ---------- */
  function mount(el, actId, prevId) {
    el.innerHTML = `
      <div class="tree-view">
        <canvas></canvas>
        <div class="tree-ctl">
          <button type="button" data-z="in" aria-label="Zoom in">+</button>
          <button type="button" data-z="out" aria-label="Zoom out">−</button>
          <button type="button" data-z="fit">Fit my path</button>
          <button type="button" data-z="all">Whole tree</button>
        </div>
        <div class="tree-hint">Drag to move · scroll or +/− to zoom · point at a node to read it</div>
      </div>`;
    const cv = el.querySelector("canvas"), ctx = cv.getContext("2d");
    const R = roles(actId), P = prevId ? roles(prevId) : {};
    const isNew = (i) => R[i] && !P[i] && N[i].k !== "start";
    let s = 0.05, ox = 0, oy = 0, W = 0, H = 0, dpr = 1;
    const X = (x) => x * s + ox, Y = (y) => y * s + oy;

    function fit(ids, pad) {
      const pts = ids.map((i) => N[i]).filter(Boolean);
      if (!pts.length) return;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      pts.forEach((n) => { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); });
      pad = pad || 500; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
      s = Math.min(W / (x1 - x0), H / (y1 - y0));
      ox = W / 2 - ((x0 + x1) / 2) * s; oy = H / 2 - ((y0 + y1) / 2) * s;
    }
    const mine = () => Object.keys(R).map(Number).filter((i) => !N[i] || !N[i].a);
    const fitPath = () => fit(mine(), 700);
    const fitAll = () => fit(MAIN.map((n) => n.i), 200);

    let raf = 0;
    const draw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); };
    function paint() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      drawCentre();
      drawLinks(ctx, MAIN, R, X, Y, s, null);
      const vis = (n, m) => { const x = X(n.x), y = Y(n.y); return x > -m && y > -m && x < W + m && y < H + m; };
      for (const n of MAIN) if (!R[n.i] && vis(n, 60)) drawNode(ctx, n, X, Y, s, null);
      for (const n of MAIN) if (R[n.i] && vis(n, 60)) drawNode(ctx, n, X, Y, s, primary(R[n.i]));
      drawAscCentre();
      // "new this act" glow
      if (prevId) for (const n of MAIN) if (isNew(n.i) && vis(n, 60)) {
        const r = Math.max(5, (SIZE[n.k] || 30) * s * 1.6);
        ctx.strokeStyle = "rgba(255,240,180,.9)"; ctx.lineWidth = 2; ctx.shadowColor = "#ffd27a"; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(X(n.x), Y(n.y), r, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
      }
    }
    function drawAscCentre() {
      if (!CENTRE.length || s < 0.02) return;
      const lw = Math.max(1, 9 * s);
      for (const on of [false, true]) { // dark links first, taken ones on top
        ctx.beginPath();
        for (const l of T.links) {
          const a = CN[l[0]], b = CN[l[1]];
          if (!a || !b || !!(R[a.i] && R[b.i]) !== on) continue;
          ctx.moveTo(X(a.x), Y(a.y)); ctx.lineTo(X(b.x), Y(b.y));
        }
        ctx.strokeStyle = on ? COL.main : "#3b342b"; ctx.lineWidth = on ? lw * 1.35 : lw;
        if (on) { ctx.shadowColor = COL.main; ctx.shadowBlur = 8; }
        ctx.stroke(); ctx.shadowBlur = 0;
      }
      const order = (B[actId] || B.a4).asc || [];
      for (const n0 of CENTRE) {
        const n = pick(n0, actId), on = R[n.i] ? "main" : null, x = X(n.x), y = Y(n.y);
        if (n.k === "ascstart") { // the gold diamond
          const r = 16 * s * 1.6; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
          ctx.fillStyle = "#d9b25e"; ctx.strokeStyle = "#2a1c08"; ctx.lineWidth = 2; ctx.fillRect(-r, -r, r * 2, r * 2); ctx.strokeRect(-r, -r, r * 2, r * 2); ctx.restore();
          continue;
        }
        const k = n.k === "notable" ? "notable" : "normal";
        if (on) { const rr = SIZE[k] * s * 1.25; ctx.save(); ctx.shadowColor = "#ffcf6a"; ctx.shadowBlur = 14; ctx.fillStyle = "rgba(232,176,74,.5)"; ctx.beginPath(); ctx.arc(x, y, rr * 1.3, 0, 7); ctx.fill(); ctx.restore(); }
        drawNode(ctx, Object.assign({}, n, { k }), X, Y, s * 1.25, on, ASCFRAME);
        const o = order.indexOf(n.i);
        if (o >= 0 && s > 0.06) { const rr = SIZE[k] * s * 1.25, bx = x + rr * 0.85, by = y - rr * 0.85, br = Math.max(7, 9 * s * 4);
          ctx.fillStyle = "#e8c27a"; ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fill();
          ctx.fillStyle = "#1a0f00"; ctx.font = `bold ${Math.round(br * 1.3)}px sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(o + 1, bx, by + 1); ctx.textBaseline = "alphabetic"; }
      }
    }
    function drawCentre() {
      const cx = X(0), cy = Y(0);
      if (CLASSART.complete && CLASSART.naturalWidth) { // the class art inside the ring
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, ART_R * s, 0, 7); ctx.clip();
        ctx.globalAlpha = 0.55; ctx.drawImage(CLASSART, cx - ART_R * s * 1.04, cy - ART_R * s * 1.04, ART_R * s * 2.08, ART_R * s * 2.08);
        ctx.globalAlpha = 1;
        const g = ctx.createRadialGradient(cx, cy, ART_R * s * 0.55, cx, cy, ART_R * s);
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.8)"); ctx.fillStyle = g; ctx.fillRect(cx - ART_R * s, cy - ART_R * s, ART_R * s * 2, ART_R * s * 2);
        ctx.restore();
      }
      if (RINGIMG.complete && RINGIMG.naturalWidth) ctx.drawImage(RINGIMG, cx - (RING / 2) * s, cy - (RING / 2) * s, RING * s, RING * s);
      const st = N[T.start];
      if (st && ACTIVE.complete && ACTIVE.naturalWidth) { // your class's socket, lit (the art is drawn for the top socket)
        const size = 600 * PX * s;
        ctx.save(); ctx.translate(X(st.x), Y(st.y)); ctx.rotate(Math.atan2(st.y, st.x) + Math.PI / 2);
        ctx.drawImage(ACTIVE, -size / 2, -size / 2, size, size); ctx.restore();
      }
    }
    function resize() {
      const r = cv.getBoundingClientRect();
      const first = !W;
      dpr = Math.min(2, devicePixelRatio || 1);
      const cx = (W / 2 - ox) / s, cy = (H / 2 - oy) / s;
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      if (first) fitPath(); else { ox = W / 2 - cx * s; oy = H / 2 - cy * s; }
      draw();
    }
    function zoomAt(f, px, py) {
      const ns = Math.max(0.012, Math.min(0.6, s * f));
      ox = px - ((px - ox) * ns) / s; oy = py - ((py - oy) * ns) / s; s = ns; draw();
    }
    window.PoeTree._focus = (id) => { const n = N[id]; if (!n) return; s = Math.max(s, 0.22); ox = W / 2 - n.x * s; oy = H / 2 - n.y * s; draw(); };

    // interaction
    let drag = null;
    cv.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, ox, oy }; cv.setPointerCapture(e.pointerId); cv.classList.add("grab"); hideTip(); });
    cv.addEventListener("pointerup", () => { drag = null; cv.classList.remove("grab"); });
    cv.addEventListener("pointermove", (e) => {
      if (drag) { ox = drag.ox + e.clientX - drag.x; oy = drag.oy + e.clientY - drag.y; draw(); return; }
      const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      let best = null, bd = Infinity;
      for (const n of MAIN.concat(s >= 0.02 ? CENTRE : [])) {
        if (n.k === "ascstart") continue;
        const d = Math.hypot(X(n.x) - mx, Y(n.y) - my);
        const lim = Math.max(8, (SIZE[n.k] || 30) * s * (n.a ? 1.5 : 1.2));
        if (d < lim && d < bd) { bd = d; best = n; }
      }
      if (best && best.k !== "start") { cv.style.cursor = "help"; showTip(best, primary(R[best.i]), actId, prevId && isNew(best.i), e); }
      else { cv.style.cursor = ""; hideTip(); }
    });
    cv.addEventListener("pointerleave", hideTip);
    cv.addEventListener("wheel", (e) => { e.preventDefault(); const r = cv.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    el.querySelector(".tree-ctl").addEventListener("click", (e) => {
      const z = e.target.dataset.z; if (!z) return;
      if (z === "in") zoomAt(1.3, W / 2, H / 2); else if (z === "out") zoomAt(1 / 1.3, W / 2, H / 2);
      else if (z === "fit") { fitPath(); draw(); } else { fitAll(); draw(); }
    });
    new ResizeObserver(resize).observe(cv);
    ready.then(draw);
  }

  /* ---------- an ascendancy, on its own background ---------- */
  function ascendancy(el, actId, name) {
    const A = (T.ascendancies || []).find((a) => a.name === name);
    const nodes = T.nodes.filter((n) => n.a === name);
    const R = roles(actId);
    const order = (B[actId] || B.a4).asc || [];
    el.innerHTML = `<div class="asc-view">${A && A.bg ? `<img src="${BASE}${A.bg}" alt="">` : ""}<canvas></canvas></div>`;
    const cv = el.querySelector("canvas"), ctx = cv.getContext("2d");
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    nodes.forEach((n) => { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); });
    let s = 1, ox = 0, oy = 0, W = 0, dpr = 1;
    const X = (x) => x * s + ox, Y = (y) => y * s + oy;
    function paint() {
      const r = cv.getBoundingClientRect(); W = r.width; dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = W * dpr; cv.height = W * dpr;
      const pad = 160; s = W / Math.max(x1 - x0 + pad * 2, y1 - y0 + pad * 2);
      ox = W / 2 - ((x0 + x1) / 2) * s; oy = W / 2 - ((y0 + y1) / 2) * s;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, W);
      drawLinks(ctx, nodes, R, X, Y, s, name);
      for (const n of nodes) {
        const on = R[n.i] ? "main" : null;
        const k = n.k === "notable" ? "notable" : "normal";
        if (on) { // taken: gold glow behind the node
          const rr = (k === "notable" ? SIZE.notable : SIZE.normal) * s * 2.1 * 1.35;
          ctx.save(); ctx.shadowColor = "#ffcf6a"; ctx.shadowBlur = 16; ctx.fillStyle = "rgba(232,176,74,.55)";
          ctx.beginPath(); ctx.arc(X(n.x), Y(n.y), rr, 0, 7); ctx.fill(); ctx.restore();
        }
        drawNode(ctx, Object.assign({}, pick(n, actId), { k }), X, Y, s * 2.1, on, ASCFRAME);
        const o = order.indexOf(n.i);
        if (o >= 0) { // pick order badge
          const rr = (k === "notable" ? SIZE.notable : SIZE.normal) * s * 2.1 * 1.1, x = X(n.x) + rr * 0.75, y = Y(n.y) - rr * 0.75;
          ctx.fillStyle = "#e8c27a"; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
          ctx.fillStyle = "#1a0f00"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(o + 1, x, y + 1);
        }
      }
    }
    cv.addEventListener("pointermove", (e) => {
      const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      const n = nodes.find((n) => Math.hypot(X(n.x) - mx, Y(n.y) - my) < Math.max(10, 70 * s));
      if (n) showTip(n, R[n.i] ? "main" : null, actId, false, e); else hideTip();
    });
    cv.addEventListener("pointerleave", hideTip);
    new ResizeObserver(() => paint()).observe(cv);
    ready.then(paint);
  }

  /* small icon from the sprite, for lists */
  function iconHTML(id, cls) {
    const n = N[id], ic = n && T.icons[n.c];
    if (!ic) return "";
    const z = 40 / ic[2];
    return `<span class="${cls || "nico"}" style="background-image:url(${BASE}skills.webp);background-size:${1176 * z}px auto;background-position:-${ic[0] * z}px -${ic[1] * z}px"></span>`;
  }

  window.PoeTree = { mount, ascendancy, iconHTML, node: (i) => N[i], focus: (i) => window.PoeTree._focus && window.PoeTree._focus(i) };
})();
