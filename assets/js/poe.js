/* =========================================================
   Path of Exile build-guide engine.
   Draws window.POE_GUIDE (poe/data/<build>.js) into the page's tabs,
   with POE_BUILD_TREE (passive tree per act, drawn by poe-tree.js)
   and POE_GEAR (items per act).

   Like the WoW guides, one place in the guide (an act and a step)
   drives everything: Skills & Gems, Passive Tree and Gear all show the
   act you're on. Ticks, the open tab and your place are saved per
   guide in the browser.
   ========================================================= */

(function () {
  "use strict";
  const G = window.POE_GUIDE;
  if (!G) return;
  const GEAR = window.POE_GEAR || {};
  /* build-specific words and pictures; the defaults are the Grenade Mercenary's */
  const UIX = Object.assign({
    set1: "Weapon set 1 points (grenades)", set2: "Weapon set 2 points (Explosive Shot, ballistas)",
    swap: null, gearTip: "To compare two crossbows, equip each one and look at your grenade's damage on the skill page. Count the extra grenades and runes.",
    changesLead: "From the official 1.0.0 patch notes, only what matters to a grenade Mercenary.",
    sourcesLead: "1.0 came out on December 11, 2026. This guide was put together on " + G.checked + ". Very few guides had been updated for 1.0 by then: Maxroll archived its grenade guide because of the 1.0 grenade changes, and most others were written for early access.",
    end: "Keep your Act 4 setup into maps and watch for 1.0 guide updates.",
    feat: {}, type: {}, weapon: null, offhand: null,
  }, G.ui || {});
  const CLS = G.cls || "Mercenary";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "poe.guide." + G.id;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
  const state = Object.assign({ tab: "overview", act: G.acts[0].id, step: {}, view: "step", done: {} }, load());
  state.step = state.step || {};
  const TABS = ["overview", "leveling", "skills", "tree", "gear"];
  /* the old tabs live on as sections of the merged ones; their links still work */
  const ALIAS = { gems: ["skills", "sec-gems"], combat: ["skills", "sec-combat"], words: ["overview", "sec-words"], changes: ["overview", "sec-changes"], sources: ["overview", "sec-sources"] };
  let jumpTo = null;
  const goTab = (h) => { if (ALIAS[h]) { state.tab = ALIAS[h][0]; jumpTo = ALIAS[h][1]; } else if (TABS.includes(h)) state.tab = h; };
  const fromHash = () => goTab(location.hash.slice(1));
  fromHash();

  /* ---------- icons: assets/poe/icons/<slug>.webp, slug = gem name without its tier ---------- */
  const ROOT = new URL("../", document.currentScript.src).href;     // assets/
  const ICON_URL = ROOT + "poe/icons/", ITEM_URL = ROOT + "poe/items/";
  const slug = (name) => String(name).replace(/\s+(I|II|III)$/, "").toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
  const img = (file, cls) => `<img class="${cls || "pi"}" src="${ICON_URL}${file}.webp" alt="" loading="lazy" onerror="this.remove()">`;
  const icon = (name, cls) => img(slug(name), cls);
  const iconURL = (name) => `${ICON_URL}${slug(name)}.webp`;
  // site.js's welcome box asks WF.icon for its pictures
  window.WF = window.WF || {};
  if (!window.WF.icon) window.WF.icon = (name) => img(name, "");

  const gemChip = (name, cls) => `<span class="gem ${cls || ""}">${icon(name)}${esc(name)}</span>`;
  const gemRow = ([skill, sup, note]) => `
    <li class="gemrow">
      <div class="gem-main"><span class="gem-ico">${icon(skill, "big")}</span><span><b>${esc(skill)}</b>${note ? `<small>${esc(note)}</small>` : ""}</span></div>
      <div class="gem-sup">${sup.length ? sup.map((s) => gemChip(s, "sup")).join('<i aria-hidden="true">+</i>') : '<span class="hint">no supports needed</span>'}</div>
    </li>`;
  /* "Skill name|note" -> icon, name, small note */
  const chain = (steps) => `<ol class="chain">${steps.map((x) => {
    const [n, note] = x.split("|");
    return `<li>${icon(n)}<span>${esc(n)}${note ? ` <small>${esc(note)}</small>` : ""}</span></li>`;
  }).join("")}</ol>`;

  /* ---------- your place ---------- */
  const actOf = (id) => G.acts.find((a) => a.id === id) || G.acts[0];
  const curAct = () => actOf(state.act);
  const actIdx = () => G.acts.indexOf(curAct());
  const prevAct = () => G.acts[actIdx() - 1] || null;
  // Acts 5-6 reuse the Act 4 tree/gear/bar unless the build has its own
  const dataAct = (id) => (id === "a56" && !((window.POE_BUILD_TREE || {}).a56 || (G.skillbar || {}).a56) ? "a4" : id);
  const stepOf = (a) => Math.min(state.step[a.id] || 0, a.todo.length - 1);
  const ticked = (a) => a.todo.filter((_, i) => state.done[a.id + ":" + i]).length;
  const TYPE = {
    gem: ["Gems", "item-uncut"], tree: ["Passive tree", null], ascend: ["Ascendancy", UIX.type.ascend || "class-tactician"],
    gear: ["Gear", UIX.type.gear || "item-crossbow"], tip: ["How to play", UIX.type.tip || "node-tactician"],
  };
  const typeOf = (a, i) => ((G.stepTypes || {})[a.id] || [])[i] || "tip";
  const badge = (t) => {
    const [label, ic] = TYPE[t] || TYPE.tip;
    const pic = ic ? img(ic, "") : window.PoeTree ? window.PoeTree.iconHTML(58714, "nico") : "";
    return `<span class="sbadge ${t}">${pic}${label}</span>`;
  };

  /* journey strip: every act, with how far you are; shared by the act-based tabs */
  function journey(label) {
    const a = curAct();
    return `<nav class="journey" aria-label="${esc(label || "Acts")}">${G.acts.map((x) => {
      const n = ticked(x), full = x.todo.length && n === x.todo.length;
      const pct = x.todo.length ? Math.round((100 * n) / x.todo.length) : 0;
      return `<button type="button" data-act="${x.id}" class="${x === a ? "on" : ""} ${full ? "full" : ""}" aria-pressed="${x === a}">
        <b>${esc(x.name)}</b><small>${esc(x.levels.replace(/^Level /, "Lv "))}</small><i style="--w:${pct}%"></i></button>`;
    }).join("")}</nav>`;
  }
  const follows = (what) => `<p class="follows">${what} for <b>${esc(curAct().name)}</b>. It follows your place in the Leveling tab; pick another act above to look ahead.</p>`;

  /* ---------- Overview ---------- */
  function overview() {
    const acts = G.acts.filter((a) => a.todo.length);
    const total = acts.reduce((n, a) => n + a.todo.length, 0);
    const done = acts.reduce((n, a) => n + ticked(a), 0);
    return `
      <div class="frame"><div class="frame-title">The build in short</div><div class="frame-body">
        ${G.summary.map((p) => `<p>${p}</p>`).join("")}
        <div class="vs">
          <div><h3>Good at</h3><ul class="pro">${G.verdict.good.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div><h3>Watch out for</h3><ul class="con">${G.verdict.bad.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        </div>
        <h3>Your progress</h3>
        <div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span style="width:${total ? (100 * done) / total : 0}%"></span></div>
        <p class="hint">${done} of ${total} leveling steps ticked off · you're in <b>${esc(curAct().name)}</b>. Saved in this browser.</p>
        <p class="foot"><button type="button" class="wowbtn" data-go="leveling">${done ? "Continue leveling ›" : "Start leveling ›"}</button></p>
      </div></div>
      ${changes()}${words()}${sources()}`;
  }

  /* ---------- Leveling: one step at a time (or the whole act) ---------- */
  function leveling() {
    const a = curAct();
    const idx = actIdx();
    const head = `${journey("Your journey")}
      <div class="viewpick" role="group" aria-label="View">
        <button type="button" data-view="step" class="${state.view !== "list" ? "on" : ""}">One step at a time</button>
        <button type="button" data-view="list" class="${state.view === "list" ? "on" : ""}">Whole act</button>
      </div>`;
    const actInfo = `
      ${a.gems.length ? `<details class="more"><summary>Gems at the end of ${esc(a.name)}</summary><ul class="gems">${a.gems.map(gemRow).join("")}</ul></details>` : ""}
      <h3>Boss order in ${esc(a.name)}</h3>${chain(a.boss)}
      ${a.tip ? `<p class="tipbox">${esc(a.tip)}</p>` : ""}`;

    if (state.view === "list") {
      return `${head}
        <div class="frame"><div class="frame-title">${esc(a.name)} · ${esc(a.levels)}</div><div class="frame-body">
          ${a.unsure ? `<p class="unsure"><b>Not tested yet.</b> ${esc(a.unsure)}</p>` : ""}
          <p class="lead"><b>Goal:</b> ${esc(a.goal)}</p>
          <ul class="todo">${a.todo.map((t, i) => {
            const k = a.id + ":" + i;
            return `<li><label><input type="checkbox" data-k="${k}" ${state.done[k] ? "checked" : ""}>${badge(typeOf(a, i))}<span>${t}</span></label></li>`;
          }).join("")}</ul>
          ${actInfo}
          <div class="actnav">
            ${idx > 0 ? `<button type="button" class="wowbtn alt" data-act="${G.acts[idx - 1].id}">‹ ${esc(G.acts[idx - 1].name)}</button>` : "<span></span>"}
            ${idx < G.acts.length - 1 ? `<button type="button" class="wowbtn" data-act="${G.acts[idx + 1].id}">${esc(G.acts[idx + 1].name)} ›</button>` : ""}
          </div>
        </div></div>`;
    }

    const i = stepOf(a), k = a.id + ":" + i, t = typeOf(a, i);
    const last = i === a.todo.length - 1, lastAct = idx === G.acts.length - 1;
    const next = !last ? [a, i + 1] : !lastAct ? [G.acts[idx + 1], 0] : null;
    const linkTo = { gem: "skills", tree: "tree", ascend: "tree", gear: "gear" }[t];
    return `${head}
      <div class="frame stepcard"><div class="frame-title">${esc(a.name)} · ${esc(a.levels)}</div><div class="frame-body">
        ${i === 0 ? `<p class="lead"><b>Goal of this act:</b> ${esc(a.goal)}</p>` : ""}
        ${a.unsure && i === 0 ? `<p class="unsure"><b>Not tested yet.</b> ${esc(a.unsure)}</p>` : ""}
        <div class="stephead">${badge(t)}<span class="stepnum">Step ${i + 1} of ${a.todo.length}</span>
          <span class="dots" aria-hidden="true">${a.todo.map((_, j) => `<i class="${j === i ? "on" : ""} ${state.done[a.id + ":" + j] ? "done" : ""}"></i>`).join("")}</span></div>
        <div class="steptext">${a.todo[i]}</div>
        <label class="stepdone"><input type="checkbox" data-k="${k}" ${state.done[k] ? "checked" : ""}><span>Done</span></label>
        ${linkTo ? `<p class="hint">See it on the <a href="#${linkTo}" data-go="${linkTo}">${{ skills: "Skills & Gems", tree: "Passive Tree", gear: "Gear" }[linkTo]}</a> tab.</p>` : ""}
        <div class="stepnav">
          <button type="button" class="wowbtn alt" data-step="-1" ${i === 0 && idx === 0 ? "disabled" : ""}>‹ Back</button>
          <button type="button" class="wowbtn ${state.done[k] ? "go" : ""}" id="nextstep" data-step="1" ${!next ? "disabled" : ""}>${last && !lastAct ? `On to ${esc(G.acts[idx + 1].name)} ›` : "Next step ›"}</button>
        </div>
        ${next ? `<p class="upnext"><span>Up next</span> ${badge(typeOf(next[0], next[1]))} ${next[0].todo[next[1]].replace(/<[^>]+>/g, "").slice(0, 110)}${next[0].todo[next[1]].length > 110 ? "…" : ""}</p>` : `<p class="upnext"><span>That's the campaign</span> ${UIX.end}</p>`}
        ${actInfo}
      </div></div>`;
  }
  function moveStep(d) {
    const a = curAct(), idx = actIdx();
    let i = stepOf(a) + d;
    if (i >= a.todo.length) { if (idx < G.acts.length - 1) { state.act = G.acts[idx + 1].id; state.step[state.act] = 0; } }
    else if (i < 0) { if (idx > 0) { const p = G.acts[idx - 1]; state.act = p.id; state.step[p.id] = p.todo.length - 1; } }
    else state.step[a.id] = i;
    render();
  }

  /* ---------- Skill Bar: the game's HUD, filled in for the act ----------
     The frames are the game's own art (assets/poe/hud, taken from the PoE2 install).
     Positions are pixels of the 1280x456 frame images. */
  const HUD = ROOT + "poe/hud/";
  const MOUSE = { LMB: "Left mouse button", MMB: "Middle mouse button", RMB: "Right mouse button" };
  const FW = 1280, FH = 456;
  const at = (x1, y1, x2, y2) => `left:${(x1 / FW * 100).toFixed(2)}%;top:${(y1 / FH * 100).toFixed(2)}%;width:${((x2 - x1) / FW * 100).toFixed(2)}%;height:${((y2 - y1) / FH * 100).toFixed(2)}%`;
  const cap = (x, y, label) => `<span class="hcap" style="left:${(x / FW * 100).toFixed(2)}%;top:${(y / FH * 100).toFixed(2)}%">${label}</span>`;
  const mouseIcon = (k) => `<svg class="mouse" viewBox="0 0 12 16" aria-hidden="true"><rect x="1" y="1" width="10" height="14" rx="5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M6 1v6M1 7h10" stroke="currentColor" stroke-width="1.2"/>${k === "LMB" ? '<path d="M1.7 6.3V6a4.3 4.3 0 0 1 3.6-4.3v4.6z" fill="currentColor"/>' : k === "RMB" ? '<path d="M10.3 6.3V6a4.3 4.3 0 0 0-3.6-4.3v4.6z" fill="currentColor"/>' : '<rect x="5" y="3" width="2" height="3" rx="1" fill="currentColor"/>'}</svg>`;
  const R_SLOTS = { LMB: [410, 204, 497, 292], MMB: [512, 204, 599, 292], RMB: [614, 204, 701, 292],
    Q: [203, 333, 291, 422], E: [305, 333, 393, 422], R: [408, 333, 496, 422], T: [510, 333, 598, 422], F: [613, 333, 701, 422] };
  const L_FLASKS = { flask1: [580, 245, 662, 420, "1"], flask2: [678, 245, 762, 420, "2"] };
  const L_CHARMS = { charm1: [793, 337, 875, 420], charm2: [892, 337, 974, 420], charm3: [992, 337, 1074, 420] };
  function skills() {
    const a = curAct(), bar = (G.skillbar || {})[dataAct(a.id)];
    const prev = prevAct() && (G.skillbar || {})[dataAct(prevAct().id)];
    if (!bar) return journey() + `<div class="frame"><div class="frame-body"><p>No skill bar for this act.</p></div></div>` + gems() + combat();
    const set = GEAR[dataAct(a.id)] || {};
    const before = {};
    if (prev) prev.keys.forEach(([k, sk]) => { before[k] = sk; });
    const changed = prev ? bar.keys.filter(([k, sk]) => sk && before[k] !== sk) : [];
    const gemsOf = {};
    curActGems().forEach(([sk, sup]) => { gemsOf[sk] = sup; });
    const slot = ([k, sk, note]) => {
      const [x1, y1, x2, y2] = R_SLOTS[k];
      const isNew = changed.some((c) => c[0] === k);
      return `<button type="button" class="hs ${isNew ? "new" : ""}" style="${at(x1, y1, x2, y2)}" data-hud="skill" data-k="${k}" aria-label="${esc(MOUSE[k] || "Key " + k)}: ${esc(sk || "empty")}">
          ${sk ? `<img src="${iconURL(sk)}" alt="">` : ""}
          ${note === "set 2" ? `<img class="hset" src="${HUD}set2.webp" alt="weapon set 2">` : ""}
        </button>${cap((x1 + x2) / 2, y2, MOUSE[k] ? mouseIcon(k) : k)}`;
    };
    const flask = ([k, [x1, y1, x2, y2, key]]) => { const it = set[k];
      return `<button type="button" class="hf" style="${at(x1, y1, x2, y2)}" data-hud="item" data-slot="${k}" aria-label="Flask ${key}">${it ? `<img src="${ITEM_URL}${it.icon}.webp" alt="${esc(it.base)}">` : ""}</button>${cap((x1 + x2) / 2, y2, key)}`; };
    const charm = ([k, [x1, y1, x2, y2]], i) => { const it = set[k];
      return `<button type="button" class="hc" style="${at(x1, y1, x2, y2)}" data-hud="item" data-slot="${k}" aria-label="Charm ${i + 1}"><img src="${it ? ITEM_URL + it.icon + ".webp" : HUD + "charm-cover" + (i + 1) + ".webp"}" alt="${it ? esc(it.base) : "empty charm slot"}" class="${it ? "" : "cover"}"></button>`; };
    return `${journey()}${follows("Your skill bar, gems and boss fights")}
      <div class="frame"><div class="frame-title">Your screen · ${esc(a.name)}</div><div class="frame-body">
        <p class="lead">This is the bottom of your game screen at the end of ${esc(a.name)}. Point at or tap anything on it to see what goes there.</p>
        <div class="hudscreen">
          <div class="hudhalf left">
            <img class="horb" src="${HUD}orb-life.webp" style="${at(206, 92, 518, 404)}" alt="">
            <img class="hframe" src="${HUD}hud-left.webp" alt="">
            <span class="hlabel" style="left:2%;top:-6%">Life</span>
            ${Object.entries(L_FLASKS).map(flask).join("")}
            <span class="hbtn" style="${at(838, 226, 928, 282)}"><img src="${HUD}menu.webp" alt=""></span>
            <span class="hbtn" style="${at(938, 226, 1030, 282)}"><img src="${HUD}shop.webp" alt=""></span>
            ${Object.entries(L_CHARMS).map(charm).join("")}
          </div>
          <div class="hudhalf right">
            <img class="horb" src="${HUD}orb-mana.webp" style="${at(762, 89, 1074, 401)}" alt="">
            <img class="hframe" src="${HUD}hud-right.webp" alt="">
            <span class="hlabel" style="right:2%;top:-6%">Mana</span>
            <button type="button" class="hswapbtn" style="${at(244, 221, 360, 287)}" data-hud="swap" aria-label="Weapon set swap"><img class="sf" src="${HUD}swap-frame.webp" alt=""><img class="si" src="${HUD}swap.webp" alt=""></button>
            ${bar.keys.map(slot).join("")}
          </div>
        </div>
        <div id="hudtip" class="hudtip" role="tooltip" hidden></div>
        ${bar.buffs.length ? `<h3>Always on (Spirit)</h3><div class="buffs">${bar.buffs.map((b) => `<span class="gem skill">${icon(b)}${esc(b)}</span>`).join("")}</div><p class="hint">Persistent buffs don't go on a key: turn them on once in the skill panel and they stay on.</p>` : ""}
        ${changed.length ? `<h3>New on your bar this act</h3><ul class="changes">${changed.map(([k, sk]) => `<li class="new"><span class="tag">${esc(k)}</span><span>${icon(sk, "pi")} <b>${esc(sk)}</b>${before[k] ? ` replaces ${esc(before[k])}` : ""}${gemsOf[sk] && gemsOf[sk].length ? ` · link ${gemsOf[sk].map(esc).join(", ")}` : ""}</span></li>`).join("")}</ul>` : ""}
        <p class="tipbox">${G.barNote || `The keys are a suggestion: the 1.0 guide doesn't fix them. This layout is for <b>WASD movement</b>: you walk with W A S D, so left click is free and gets Explosive Grenade, the skill you press most. Q E R T F don't clash with WASD. A skill with the green <img src="${HUD}set2.webp" alt="II" style="height:1.1em;vertical-align:-2px"> badge lives on weapon set 2: pressing it swaps weapons for you.`} Charms have no key: they fire by themselves.</p>
      </div></div>
      <div id="sec-gems">${gems()}</div>
      <div id="sec-combat">${combat()}</div>`;
  }
  function hudTip(el) {
    const box = $("#hudtip"); if (!box || !el) return;
    $$(".hudscreen [data-hud]").forEach((x) => x.classList.toggle("sel", x === el));
    const t = el.dataset.hud;
    let html;
    if (t === "swap") html = `<div class="itip"><div class="itip-h">Weapon Set Swap</div><div class="itip-b"><p>${UIX.swap || `Swaps between <b>weapon set I</b> (grenades) and <b>weapon set II</b> (Explosive Shot${curAct().id !== "a1" ? ", ballista passives" : ""}).`}</p><p>Skills with the <img src="${HUD}set2.webp" alt="II" style="height:1.1em;vertical-align:-2px"> badge swap for you when you press them.</p></div></div>`;
    else if (t === "item") {
      const it = (GEAR[dataAct(curAct().id)] || {})[el.dataset.slot];
      const label = { flask1: "Life Flask · key 1", flask2: "Mana Flask · key 2" }[el.dataset.slot] || "Charm · triggers by itself";
      html = it ? itemTip(it, label) : `<div class="itip"><div class="itip-h">Empty ${/charm/.test(el.dataset.slot) ? "Charm Slot" : "Flask Slot"}</div><div class="itip-b"><p>${/charm/.test(el.dataset.slot) ? "Your belt decides how many charm slots you have. A better belt opens this one." : "Put a flask here."}</p></div></div>`;
    } else {
      const bar = (G.skillbar || {})[dataAct(curAct().id)];
      const [k, sk, note] = bar.keys.find((x) => x[0] === el.dataset.k) || [];
      if (!sk) html = `<div class="gtip"><div class="gtip-h"><b>Empty</b></div><div class="gtip-b"><p>${esc(MOUSE[k] || "Key " + k)} is free. Put a skill you pick up later here.</p></div></div>`;
      else {
        const g = curActGems().find((x) => x[0] === sk);
        html = `<div class="gtip"><div class="gtip-h"><img src="${iconURL(sk)}" alt=""><b>${esc(sk)}</b></div>
          <div class="gtip-row"><span>${esc(MOUSE[k] || "Key " + k)}</span><span class="ws">Weapon Set <img src="${HUD}${note === "set 2" ? "set2" : "set1"}.webp" alt="${note === "set 2" ? "II" : "I"}"></span></div>
          <div class="gtip-b">${g && g[2] ? `<p>${esc(g[2])}</p>` : ""}
          ${g && g[1].length ? `<p class="gtip-sub">Support gems to link</p><div class="gem-sup">${g[1].map((x) => gemChip(x, "sup")).join("")}</div>` : `<p class="gtip-sub">No support gems needed.</p>`}</div></div>`;
      }
    }
    box.innerHTML = html; box.hidden = false;
    const r = el.getBoundingClientRect(), bw = box.offsetWidth, bh = box.offsetHeight;
    let x = r.left + r.width / 2 - bw / 2, y = r.top - bh - 10;
    if (y < 8) y = r.bottom + 10;
    x = Math.max(8, Math.min(innerWidth - bw - 8, x));
    box.style.left = x + "px"; box.style.top = y + "px";
  }
  const hideHud = () => { const b = $("#hudtip"); if (b) b.hidden = true; $$(".hudscreen .sel").forEach((x) => x.classList.remove("sel")); };
  addEventListener("scroll", hideHud, { passive: true });
  document.addEventListener("mouseout", (e) => { if (e.target.closest && e.target.closest(".hudscreen [data-hud]") && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".hudscreen [data-hud]"))) hideHud(); });

  function curActGems() { const a = curAct(); return a.gems.length ? a.gems : (G.acts.find((x) => x.id === dataAct(a.id)) || a).gems; }

  /* ---------- Passive Tree ---------- */
  function tree() {
    const a = curAct(), id = dataAct(a.id), p = prevAct();
    const BT = window.POE_BUILD_TREE && window.POE_BUILD_TREE[id];
    if (!BT || !window.PoeTree) return journey() + `<div class="frame"><div class="frame-body"><p>The passive tree couldn't be loaded.</p></div></div>`;
    const prevBT = p && window.POE_BUILD_TREE[dataAct(p.id)];
    const had = new Set(prevBT ? [...prevBT.main, ...prevBT.set1, ...prevBT.set2, ...(prevBT.bridges || [])] : []);
    const all = [...BT.main, ...BT.set1, ...BT.set2, ...(BT.bridges || [])];
    const nd = window.PoeTree.node;
    const notables = [...new Set(all)].filter((i) => nd(i) && ["notable", "keystone", "jewel"].includes(nd(i).k));
    const fresh = notables.filter((i) => !had.has(i));
    const now = new Set(all);
    const gone = [...had].filter((i) => !now.has(i) && nd(i) && !["start", "ascstart"].includes(nd(i).k));
    const attrs = { str: 0, dex: 0, int: 0 };
    Object.values(BT.attr || {}).forEach((x) => { attrs[x] = (attrs[x] || 0) + 1; });
    const where = (i) => (BT.set1.includes(i) && !BT.main.includes(i) ? "set1" : BT.set2.includes(i) && !BT.main.includes(i) ? "set2" : (BT.bridges || []).includes(i) ? "travel" : "main");
    const nlist = (ids) => `<ul class="nlist">${ids.map((i) => `<li><button type="button" data-node="${i}">${window.PoeTree.iconHTML(i)}<span><b>${esc(nd(i).n)}</b><small>${esc(nd(i).s.join(" · "))}</small></span>${where(i) !== "main" ? `<i class="ntag ${where(i)}">${{ set1: "Set 1", set2: "Set 2", travel: "Travel" }[where(i)]}</i>` : ""}</button></li>`).join("")}</ul>`;
    const A = G.ascendancy;
    return `${journey()}${follows("The passive tree")}
      <div class="frame"><div class="frame-title">Passive tree · ${esc(a.name)} · patch 1.0</div><div class="frame-body">
        <div class="treestats">
          <span><b>${BT.main.length}</b> passive points</span>
          <span class="set1"><b>${BT.set1.length}</b> weapon set 1</span>
          <span class="set2"><b>${BT.set2.length}</b> weapon set 2</span>
          ${(BT.bridges || []).length ? `<span class="travel"><b>${BT.bridges.length}</b> travel</span>` : ""}
          <span>Attributes: <b>${attrs.str}</b> Str · <b>${attrs.dex}</b> Dex · <b>${attrs.int}</b> Int</span>
        </div>
        <div id="treebox"></div>
        <div class="legend">
          <span><i class="lg main"></i>Taken</span><span><i class="lg set1"></i>${esc(UIX.set1)}</span>
          <span><i class="lg set2"></i>${esc(UIX.set2)}</span>${(BT.bridges || []).length ? `<span><i class="lg travel"></i>Travel node</span>` : ""}
          ${p ? `<span><i class="lg newring"></i>New since ${esc(p.name)}</span>` : ""}
        </div>
        ${(BT.bridges || []).length ? `<p class="hint"><b>Travel nodes</b> are points the guide's planner didn't list but the 1.0 tree needs to connect the path. 1.0 moved a few links; take them on the way.</p>` : ""}
        ${fresh.length ? `<h3>New big nodes this act</h3>${nlist(fresh)}` : ""}
        ${gone.length ? `<h3>Refunded this act (${gone.length})</h3><p class="hint">The guide takes these back out. Refunding passive points costs gold.</p><ul class="nlist">${gone.map((i) => `<li><span class="gone">${window.PoeTree.iconHTML(i)}<span><b>${esc(nd(i).n)}</b><small>${esc(nd(i).s.join(" · "))}</small></span></span></li>`).join("")}</ul>` : ""}
        <details class="more" ${fresh.length ? "" : "open"}><summary>Every big node you have by the end of ${esc(a.name)} (${notables.length})</summary>${nlist(notables)}</details>
      </div></div>
      <div class="frame"><div class="frame-title">Ascendancy: ${esc(A.name)}</div><div class="frame-body">
        <div class="ascgrid">
          <div id="ascbox"></div>
          <div>
            ${BT.asc.length ? "" : `<p class="unsure">You do your first Ascendancy trial in Act 2. No points yet in ${esc(a.name)}.</p>`}
            <ol class="rot">${A.order.map(([when, n, ic, t]) => `<li><span class="slot">${img(ic, "big")}</span><div><small class="when">${esc(when)}</small><b>${esc(n)}</b><p>${esc(t)}</p></div></li>`).join("")}</ol>
            <p class="hint">${A.hint || "In the game data these nodes are called <b>Unleash Hell!</b> (grants Supporting Fire) and <b>A Solid Plan</b>. Numbers on the picture show the order."}</p>
          </div>
        </div>
        <h3>Other ${esc(CLS)} ascendancies</h3>
        <ul class="others">${A.others.map(([n, ic, t]) => `<li>${img(ic, "asc-port sm")}<div><b>${esc(n)}</b><p>${esc(t)}</p></div></li>`).join("")}</ul>
      </div></div>
      <div class="frame"><div class="frame-title">How to spend your points</div><div class="frame-body">
        <ul>${G.passives.map((x) => `<li>${x}</li>`).join("")}</ul>
        <h3>${esc(G.questsTitle || "Quest rewards worth taking")}</h3>${G.questsLead ? `<p>${esc(G.questsLead)}</p>` : ""}
        <dl class="defs">${G.quests.map(([w, t]) => `<dt>${esc(w)}</dt><dd>${esc(t)}</dd>`).join("")}</dl>
      </div></div>`;
  }
  function afterTree() {
    const a = curAct(), id = dataAct(a.id), p = prevAct();
    if ($("#treebox")) window.PoeTree.mount($("#treebox"), id, p ? dataAct(p.id) : null);
    if ($("#ascbox")) window.PoeTree.ascendancy($("#ascbox"), id, G.ascendancy.name);
  }

  /* ---------- the game's windows (art from the PoE2 install, assets/poe/ui) ---------- */
  const UI = ROOT + "poe/ui/";
  const pc = (v, t) => (v / t * 100).toFixed(3) + "%";
  const place = (W, H, [x1, y1, x2, y2]) => `left:${pc(x1, W)};top:${pc(y1, H)};width:${pc(x2 - x1, W)};height:${pc(y2 - y1, H)}`;
  const pwin = (title, body, cls) => `<section class="pwin ${cls || ""}"><div class="pwin-title"><img src="${UI}titlebar.webp" alt=""><span>${esc(title)}</span></div><div class="pwin-body">${body}</div></section>`;
  /* one floating hover box for every window, placed next to what you point at, like the game's */
  let FT = null;
  function floatTip(el, html) {
    if (!FT) { FT = document.createElement("div"); FT.className = "hudtip"; FT.setAttribute("role", "tooltip"); document.body.append(FT); }
    FT.innerHTML = html; FT.hidden = false;
    const r = el.getBoundingClientRect(), bw = FT.offsetWidth, bh = FT.offsetHeight;
    let x = r.right + 10, y = r.top;
    if (x + bw > innerWidth - 8) x = r.left - bw - 10;
    if (x < 8) { x = Math.max(8, Math.min(innerWidth - bw - 8, r.left + r.width / 2 - bw / 2)); y = r.bottom + 8; }
    y = Math.max(8, Math.min(innerHeight - bh - 8, y));
    FT.style.left = x + "px"; FT.style.top = y + "px";
  }
  const hideFloat = () => { if (FT) FT.hidden = true; $$(".pwin .sel").forEach((x) => x.classList.remove("sel")); };
  addEventListener("scroll", hideFloat, { passive: true });

  /* ---------- Gems: the Skills panel and the Gemcutting window ---------- */
  const RW = 848, RH = 192, SUP_X = [241, 361, 481, 598, 716];
  const firstAct = (gem) => { for (const a of G.acts) if (a.gems.some(([sk, sup]) => sk === gem || sup.includes(gem))) return a; return null; };
  function gems() {
    const a = curAct(), list = curActGems();
    const bar = (G.skillbar || {})[dataAct(a.id)] || { keys: [] };
    const setOf = (sk) => ((bar.keys.find((k) => k[1] === sk) || [])[2] === "set 2" ? 2 : 1);
    const rows = list.map(([sk, sup, note], i) => `
      <div class="skrow" style="aspect-ratio:${RW}/${RH}">
        <img class="bg" src="${UI}skills-row.webp" alt="">
        <span class="skicon" style="${place(RW, RH, [78, 10, 136, 72])}">${icon(sk, "")}</span>
        <span class="skname" style="${place(RW, RH, [160, 10, 570, 72])}"><b>${esc(sk)}</b>${note ? `<small>${esc(note)}</small>` : ""}</span>
        <span class="skset" style="${place(RW, RH, [580, 18, 760, 60])}"><img src="${HUD}set${setOf(sk)}.webp" alt="weapon set ${setOf(sk)}"> Weapon set</span>
        <button type="button" class="sksock act" style="${place(RW, RH, [57, 90, 153, 186])}" data-gem="${esc(sk)}" data-row="${i}"><img class="ring" src="${UI}socket-active.webp" alt="">${icon(sk, "g")}</button>
        ${sup.slice(0, 5).map((x, j) => `<button type="button" class="sksock" style="${place(RW, RH, [SUP_X[j] - 40, 93, SUP_X[j] + 40, 173])}" data-gem="${esc(x)}" data-row="${i}" data-sup="1"><img class="ring" src="${UI}socket-support.webp" alt="">${icon(x, "g")}</button>`).join("")}
      </div>`).join("");
    const owned = new Set(list.flatMap(([sk, sup]) => [sk, ...sup]));
    const GC = G.gemcut;
    const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
    const cut = GC ? GC.tiers.map(([t, names]) => `
      <div class="gcrow">
        <img class="gctier" src="${UI}tier${t}.webp" alt="Tier ${ROMAN[t]}">
        <div class="gcgems">${names.map((n) => { const f = firstAct(n), mine = owned.has(n) || !!f;
          return `<button type="button" class="gcgem ${mine ? "mine" : ""}" data-cut="${esc(n)}" data-tier="${t}">
            <span class="gcsq"><img class="sq" src="${UI}gem-square.webp" alt="">${icon(n, "g")}${mine ? `<img class="plus" src="${UI}upgrade-plus.webp" alt="used by this build">` : ""}</span>
            <b>${esc(n)}</b>${f ? `<small>${esc(f.name)}</small>` : ""}</button>`; }).join("")}</div>
      </div>`).join("") : "";
    return `
      <div class="wins one">
      ${pwin("Skills", `<div class="skhead">Gems at the end of ${esc(a.name)}</div>
        <div class="skrows">${rows}</div>
        <p class="pwin-note">The big socket is the skill gem, the small ones are its support gems. Point at or tap a gem to read it. <img src="${HUD}set2.webp" alt="II" style="height:1.1em;vertical-align:-2px"> means the skill lives on weapon set 2.</p>`, "skills")}
      </div>
      <div class="frame"><div class="frame-title">Spirit</div><div class="frame-body">
        <p>${G.spiritText ? esc(G.spiritText[a.id] || G.spiritText[dataAct(a.id)] || G.spiritText.a3 || "") : `${a.id === "a1" || a.id === "a2" ? "Only War Banner (30 Spirit) so far. In Act 3 you add Projected Mirage (60) and Time of Need (30): 120 in all." : "War Banner 30, Time of Need 30, Projected Mirage 60: 120 Spirit from Act 3 on."} The Tactician's <b>A Solid Plan</b> (50% less reservation, 2nd trial in Act 3) is what makes room for Time of Need.`}</p>
      </div></div>
      ${GC ? `<div class="wins one">${pwin("Gemcutting", `<div class="gcsub">Skill Gems · ${esc(GC.category)}</div>
        <div class="gcwrap"><div class="gctabs"><span class="gctab on">${GC.category === "Crossbow" ? `<img src="${UI}cat-crossbow.webp" alt="">` : ""}${esc(GC.category)}</span></div>
        <div class="gcpaper">${cut}</div></div>
        <p class="pwin-note">${GC.partial ? `This build's ${esc(GC.category)} gems, by the Uncut Skill Gem level you need (the numeral). The game's page has more gems than this. ${esc(GC.elsewhere || "")}</p>` : `The game's Crossbow page. Gems with the <img src="${UI}upgrade-plus.webp" alt="+" style="height:1em"> are the ones this build cuts, with the act you first need them. The numeral is the Uncut Skill Gem level you need.${(() => { const all = new Set(GC.tiers.flatMap((t) => t[1])); const other = [...new Set(G.acts.flatMap((x) => x.gems.map((g) => g[0])))].filter((n) => !all.has(n)); return other.length ? ` Not on this page: ${other.filter((n) => n !== "Supporting Fire").map(esc).join(", ")} are cut from other categories, and Supporting Fire comes from the Tactician, not from a gem.` : ""; })()}</p>`}`, "gemcut")}</div>` : ""}`;
  }
  const SKILLSET = new Set(G.acts.flatMap((x) => x.gems.map((g) => g[0])));
  function gemTip(el) {
    const n = el.dataset.gem || el.dataset.cut, row = curActGems().find((g) => g[0] === n);
    const f = firstAct(n), t = el.dataset.tier;
    return `<div class="gtip"><div class="gtip-h">${icon(n, "")}<b>${esc(n)}</b></div>
      <div class="gtip-row"><span>${el.dataset.sup ? (SKILLSET.has(n) ? "Skill gem socketed into " + esc(curActGems()[+el.dataset.row][0]) : "Support gem") : "Skill gem"}${t ? ` · cut from an Uncut Skill Gem (level ${esc(t)}+)` : ""}</span></div>
      <div class="gtip-b">${row && row[2] ? `<p>${esc(row[2])}</p>` : ""}${f ? `<p>This build uses it from <b>${esc(f.name)}</b>.</p>` : t ? "<p>Not used by this build.</p>" : ""}
      ${row && row[1].length ? `<p class="gtip-sub">Linked supports</p><div class="gem-sup">${row[1].map((x) => gemChip(x, "sup")).join("")}</div>` : ""}</div></div>`;
  }

  /* ---------- Gear: the Inventory and Character windows ---------- */
  const SLOTS = [
    ["weapon", "Weapon", "w"], ["offhand", "Off hand", "o"], ["helmet", "Helmet", "h"], ["amulet", "Amulet", "am"],
    ["body", "Body Armour", "b"], ["ring1", "Ring", "r1"], ["ring2", "Ring", "r2"], ["gloves", "Gloves", "g"],
    ["boots", "Boots", "bo"], ["belt", "Belt", "be"], ["flask1", "Life Flask", "f1"], ["charm1", "Charm", "c1"],
    ["charm2", "Charm", "c2"], ["charm3", "Charm", "c3"], ["flask2", "Mana Flask", "f2"],
  ];
  const IW = 980, IH = 764;
  const INV = { weapon: [97, 73, 262, 395], offhand: [709, 73, 874, 395], helmet: [402, 54, 568, 218], body: [402, 229, 568, 471],
    belt: [402, 482, 568, 568], amulet: [594, 210, 682, 298], ring1: [288, 307, 376, 395], ring2: [594, 307, 682, 395],
    gloves: [211, 404, 376, 569], boots: [594, 404, 760, 569], flask1: [253, 586, 339, 749], flask2: [647, 586, 731, 749],
    charm1: [372, 629, 451, 706], charm2: [453, 629, 532, 706], charm3: [534, 629, 612, 706] };
  const rarity = (it) => (!it ? "" : /Flask/.test(it.base) ? "magic" : it.mods.length >= 3 ? "rare" : it.mods.length ? "magic" : "normal");
  function itemTip(it, label) {
    const r = it.aim ? "normal" : rarity(it);
    return `<div class="itip ${r}"><div class="itip-h">${it.aim ? "Aim for: " : r === "rare" ? "Rare " : r === "magic" ? "Magic " : ""}${esc(it.base)}</div>
      <div class="itip-b"><p class="itip-slot">${esc(label)}</p>
      ${it.lvl ? `<p>Requires <b>Level ${esc(it.lvl)}</b>${it.ilvl ? ` · Item level ${esc(it.ilvl)}` : ""}</p>` : ""}
      ${it.note ? `<hr><p class="mod">${esc(it.note)}</p>` : ""}
      ${it.note && !it.mods.length ? "" : `<hr>${it.mods.length ? it.mods.map((m) => { const c = /^\[(\w+)\]\s*/.exec(m); return `<p class="mod ${c ? c[1] : ""}">${esc(m.replace(/^\[\w+\]\s*/, ""))}${c ? ` <small>(${esc(c[1])})</small>` : ""}</p>`; }).join("") : "<p class=\"mod\">No modifiers</p>"}`}</div></div>`;
  }
  /* add up what the gear's mods give (the item data has no base armour/evasion, so those show mods only) */
  function gearStats(set) {
    const s = { life: 0, mana: 0, es: 0, spirit: 0, str: 0, dex: 0, int: 0, armour: 0, eva: 0, fire: 0, cold: 0, light: 0, chaos: 0 };
    const rules = [[/^\+(\d+) to maximum Life/, ["life"]], [/^\+(\d+) to maximum Mana/, ["mana"]], [/^\+(\d+) to maximum Energy Shield/, ["es"]],
      [/^\+(\d+) to Spirit/, ["spirit"]], [/^\+(\d+) to Strength/, ["str"]], [/^\+(\d+) to Dexterity/, ["dex"]], [/^\+(\d+) to Intelligence/, ["int"]],
      [/^\+(\d+) to all Attributes/, ["str", "dex", "int"]], [/^\+(\d+) to Armour/, ["armour"]], [/^\+(\d+) to Evasion Rating/, ["eva"]],
      [/^\+(\d+)% to Fire Resistance/, ["fire"]], [/^\+(\d+)% to Cold Resistance/, ["cold"]], [/^\+(\d+)% to Lightning Resistance/, ["light"]],
      [/^\+(\d+)% to Chaos Resistance/, ["chaos"]], [/^\+(\d+)% to all Elemental Resistances/, ["fire", "cold", "light"]]];
    Object.entries(set).forEach(([k, it]) => { if (!it || !it.mods || k === "jewel") return;
      it.mods.forEach((m0) => { const m = m0.replace(/^\[\w+\]\s*/, ""); rules.forEach(([re, keys]) => { const r = re.exec(m); if (r) keys.forEach((k2) => { s[k2] += +r[1]; }); }); }); });
    return s;
  }
  /* the guide's own target for a slot the planner left empty (the bow and quiver for the Deadeye) */
  const aimFor = (k, id) => {
    const W = UIX.weapon, o = k === "weapon" && W ? W[id] || W[dataAct(id)] || W.a4 : k === "offhand" ? UIX.offhand : null;
    return o ? Object.assign({ aim: 1, mods: [] }, o) : null;
  };
  /* weapon set II: what the guide puts there (POE_GUIDE.ui.set2gear, per act or "all"); without it the set tabs are only pictures */
  const set2For = (id) => { const S = UIX.set2gear; return S ? S[id] || S[dataAct(id)] || S.all || null : null; };
  const wsetOn = () => (state.wset === 2 && set2For(curAct().id) ? 2 : 1);
  const slotItem = (set, k) => {
    if (wsetOn() === 2 && (k === "weapon" || k === "offhand")) { const o = set2For(curAct().id)[k]; return o ? Object.assign({ aim: 1, mods: [] }, o) : null; }
    return set[k] || aimFor(k, curAct().id);
  };
  const slotLabel = (k) => { const l = (SLOTS.find((x) => x[0] === k) || [])[1] || ""; return wsetOn() === 2 && (k === "weapon" || k === "offhand") ? "Weapon set II · " + l : l; };
  function inventoryWin(set, changed) {
    const ws = wsetOn(), s2 = set2For(curAct().id);
    const slot = (k) => { const it = slotItem(set, k), label = slotLabel(k);
      const w = ws === 1 ? set.weapon || aimFor("weapon", curAct().id) : s2 && s2.weapon && s2.weapon.twoHand ? s2.weapon : null;
      if (k === "offhand" && !it) return w ? `<span class="ib ghost" style="${place(IW, IH, INV.offhand)}" title="${esc((ws === 2 && typeof w.twoHand === "string" ? w.twoHand : "") || UIX.twoHand || "Crossbows use both hands")}"><img src="${ITEM_URL}${w.icon}.webp" alt=""></span>` : "";
      if (!it) return /charm/.test(k) ? `<span class="ib" style="${place(IW, IH, INV[k])}"><img class="cover" src="${UI}charm-blocker.webp" alt="empty charm slot"></span>` : "";
      return `<button type="button" class="ib ${it.aim ? "aim" : rarity(it)} ${changed.includes(k) && !(ws === 2 && (k === "weapon" || k === "offhand")) ? "new" : ""}" style="${place(IW, IH, INV[k])}" data-inv="${k}" aria-label="${esc(label)}: ${esc(it.base)}"><img src="${ITEM_URL}${it.icon}.webp" alt=""></button>`; };
    return pwin("Inventory", `<div class="invart" style="aspect-ratio:${IW}/${IH}">
        <img class="bg" src="${UI}inventory-bg.webp" alt="">
        ${s2 ? [1, 2].map((n) => `<button type="button" class="settab ${ws === n ? "" : "off"}" data-wset="${n}" style="${place(IW, IH, n === 1 ? [128, 40, 164, 71] : [168, 40, 204, 71])}" aria-pressed="${ws === n}" aria-label="Show weapon set ${n === 1 ? "I" : "II"}" title="Show weapon set ${n === 1 ? "I" : "II"}"><img src="${UI}set${n}-tab.webp" alt=""></button>`).join("")
          : `<img class="settab" src="${UI}set1-tab.webp" style="${place(IW, IH, [128, 40, 164, 71])}" alt="weapon set I">
        <img class="settab off" src="${UI}set2-tab.webp" style="${place(IW, IH, [168, 40, 204, 71])}" alt="weapon set II">`}
        <img class="fslot" src="${UI}flask-life-slot.webp" style="${place(IW, IH, INV.flask1)}" alt="">
        <img class="fslot" src="${UI}flask-mana-slot.webp" style="${place(IW, IH, INV.flask2)}" alt="">
        <img class="fslot" src="${UI}charm-slots.webp" style="${place(IW, IH, [368, 625, 616, 710])}" alt="">
        ${Object.keys(INV).map(slot).join("")}
      </div>${s2 ? `<p class="pwin-note">${ws === 2 ? `<b>Weapon set II.</b> ${s2.note || ""}` : "<b>Weapon set I.</b> Click the <b>II</b> tab above the weapon to see weapon set II."}</p>` : ""}`, "inventory");
  }
  function characterWin(a, set) {
    const g = gearStats(set), BT = (window.POE_BUILD_TREE || {})[dataAct(a.id)] || {};
    const at = Object.assign({ str: 11, dex: 11, int: 7 }, G.baseAttr);   // the class's starting attributes (1.0 tree data); Mercenary by default
    const at0 = Object.assign({}, at);
    Object.values(BT.attr || {}).forEach((k) => { if (at[k] !== undefined) at[k] += 5; });
    // attributes on the other main-tree nodes too (e.g. Nimble Hands: +5 to Dexterity and Intelligence)
    const TN = {}; ((window.POE_TREE || {}).nodes || []).forEach((n) => { TN[n.i] = n; });
    (BT.main || []).forEach((i) => { const n = TN[i]; if (!n || n.k === "attr") return;
      (n.s || []).forEach((t) => { const m = /^\+(\d+) to (.+)$/.exec(t); if (!m) return;
        const v = +m[1], what = m[2];
        if (/^all Attributes$/.test(what)) ["str", "dex", "int"].forEach((k) => { at[k] += v; });
        else [["Strength", "str"], ["Dexterity", "dex"], ["Intelligence", "int"]].forEach(([w, k]) => { if (new RegExp("^(" + w + "( and |$)|.* and " + w + "$)").test(what)) at[k] += v; }); }); });
    ["str", "dex", "int"].forEach((k) => { at[k] += g[k]; });
    const lvl = (/(\d+)(?!.*\d)/.exec(a.levels) || [])[1];
    const bar = (G.skillbar || {})[dataAct(a.id)] || { keys: [], buffs: [] };
    const spirit = [...bar.keys.map((k) => k[1]), ...bar.buffs].reduce((t, n) => t + ((G.spirit || {})[n] || 0), 0);
    const HW = 980, HH = 188, CW = 896, CH = 545;
    const t = (box, html, cls) => `<span class="ct ${cls || ""}" style="${place(HW, HH, box)}">${html}</span>`;
    const c = (box, html, cls) => `<span class="ct ${cls || ""}" style="${place(CW, CH, box)}">${html}</span>`;
    const plus = (v) => (v ? "+" + v : "—");
    const main = [["Life", plus(g.life)], ["Energy Shield", plus(g.es)], ["Mana", plus(g.mana)], ["Spirit", spirit ? spirit + " used" : "—"]];
    const def = [["Armour", plus(g.armour)], ["Evasion", plus(g.eva)], ["Block", "—"]];
    const res = [["Fire", g.fire, [108, 372, 425, 428]], ["Cold", g.cold, [528, 372, 845, 428]], ["Lightning", g.light, [108, 458, 425, 512]], ["Chaos", g.chaos, [528, 458, 845, 512]]];
    return pwin("Character", `<div class="charart">
        <div class="charhead" style="aspect-ratio:${HW}/${HH}"><img class="bg" src="${UI}character-head.webp" alt="">
          ${t([345, 12, 635, 48], `Your ${esc(CLS)}`, "cname")}
          ${t([95, 58, 380, 92], `Level ${esc(lvl || "?")} ${esc(CLS)}`, "crow")}
          ${t([95, 94, 380, 128], (BT.asc || []).length ? esc(G.ascendancy.name) : "No Ascendancy yet", "crow dim")}
          ${t([95, 130, 380, 165], esc(a.name), "crow dim small")}
          <img class="cport" src="${UI}${G.portrait || "portrait-mercenary"}.webp" style="${place(HW, HH, [404, 54, 566, 174])}" alt="">
          ${[["Strength", at.str, 58], ["Dexterity", at.dex, 94], ["Intelligence", at.int, 130]].map(([n, v, y]) => t([600, y, 870, y + 34], `<u>${n}</u><b>${v}</b>`, "crow attr")).join("")}
        </div>
        <div class="charbody" style="aspect-ratio:${CW}/${CH}"><img class="bg" src="${UI}character-content.webp" alt="">
          ${main.map(([n, v], i) => c([8 + i * 222, 84, 218 + i * 222, 132], `<span>${n}</span><b>${v}</b>`, "cstat")).join("")}
          ${def.map(([n, v], i) => c([[113, 345, 577][i], 244, [313, 545, 777][i], 290], `<span>${n}</span><b>${v}</b>`, "cstat")).join("")}
          <span class="ct cres-h" style="${place(CW, CH, [300, 318, 596, 352])}">Resistances</span>
          ${res.map(([n, v, box]) => c(box, `<span>${n}</span><b>${v}%</b>`, "cres")).join("")}
        </div>
      </div>
      <p class="pwin-note">Attributes: the ${esc(CLS)}'s starting ${at0.str} / ${at0.dex} / ${at0.int}, plus the attribute nodes in the tree and the gear. The other numbers are only what the <b>gear's mods</b> add; your base armour, evasion and level life aren't counted. Cap Fire, Cold and Lightning at 75% before maps.</p>`, "character");
  }
  function gear() {
    const a = curAct(), set = GEAR[dataAct(a.id)] || {}, p = prevAct(), pset = p ? GEAR[dataAct(p.id)] || {} : {};
    const changedS = SLOTS.filter(([k]) => set[k] && p && (!pset[k] || pset[k].base !== set[k].base || pset[k].mods.join() !== set[k].mods.join()));
    return `${journey()}${follows("Your gear")}
      <div class="wins">${inventoryWin(set, changedS.map((c) => c[0]))}${characterWin(a, set)}</div>
      ${set.jewel ? `<div class="jewelrow"><img src="${ITEM_URL}${set.jewel.icon}.webp" alt=""><div><b>Jewel in the passive tree</b><p>${set.jewel.mods.map(esc).join(" · ")}</p></div></div>` : ""}
      <p class="hint">These are the items the 1.0 guide's creator actually wore at the end of ${esc(a.name)}. You won't find the same ones: look for the same <i>kind</i> of mods. Point at or tap an item to read it; a gold edge means it changed this act.</p>
      ${p && changedS.length ? `<div class="frame"><div class="frame-title">Upgraded since ${esc(p.name)}</div><div class="frame-body"><ul class="nlist">${changedS.map(([k, label]) => `<li><button type="button" data-slot="${k}"><img class="nico" src="${ITEM_URL}${set[k].icon}.webp" alt=""><span><b>${esc(label)}: ${esc(set[k].base)}</b><small>${esc(set[k].mods.slice(0, 2).join(" · ").replace(/\[\w+\]\s*/g, ""))}</small></span></button></li>`).join("")}</ul></div></div>` : ""}
      <div class="frame"><div class="frame-title">What to look for, most important first</div><div class="frame-body">
        <ol class="rot gear">${G.gear.map(([s2, t2, ic], i) => `<li><span class="slot item">${ic ? img(ic, "big") : ""}<span class="num">${i + 1}</span></span><div><b>${esc(s2)}</b><p>${t2}</p></div></li>`).join("")}</ol>
        <p class="tipbox">${img("item-exalted", "inl")} ${UIX.gearTip}</p>
      </div></div>`;
  }
  function showSlot(k) {
    const el = document.querySelector(`.invart [data-inv="${k}"]`), it = slotItem(GEAR[dataAct(curAct().id)] || {}, k);
    if (!el || !it) return;
    $$(".pwin .sel").forEach((x) => x.classList.remove("sel")); el.classList.add("sel");
    floatTip(el, itemTip(it, slotLabel(k)));
  }
  const winHover = (e) => {
    const inv = e.target.closest && e.target.closest(".invart [data-inv]"); if (inv) { showSlot(inv.dataset.inv); return; }
    const gm = e.target.closest && e.target.closest(".pwin [data-gem], .pwin [data-cut]"); if (gm) { $$(".pwin .sel").forEach((x) => x.classList.remove("sel")); gm.classList.add("sel"); floatTip(gm, gemTip(gm)); }
  };
  document.addEventListener("mouseover", winHover);
  document.addEventListener("focusin", winHover);
  document.addEventListener("click", winHover);
  document.addEventListener("mouseout", (e) => { const t = e.target.closest && e.target.closest(".pwin [data-inv], .pwin [data-gem], .pwin [data-cut]"); if (t && !(e.relatedTarget && t.contains(e.relatedTarget))) hideFloat(); });

  /* ---------- Bosses & clearing ---------- */
  function combat() {
    return `
      <div class="frame"><div class="frame-title">Boss fights</div><div class="frame-body">
        <p class="lead">${esc(G.rotationLead || "Once you have Mortar Cannon (Act 4), do this every boss:")}</p>
        <ol class="rot">${G.rotation.map(([s, t], i) => {
          const [n, note] = s.split("|");
          return `<li><span class="slot">${icon(n, "big")}<span class="num">${i + 1}</span></span><div><b>${esc(n)}${note ? ` ${esc(note)}` : ""}</b><p>${esc(t)}</p></div></li>`;
        }).join("")}</ol>
        <h3>Earlier acts</h3>
        ${G.acts.filter((a) => a.id !== "a56").map((a) => `<p class="hint" style="margin-bottom:2px"><b>${esc(a.name)}</b></p>${chain(a.boss)}`).join("")}
      </div></div>
      <div class="frame"><div class="frame-title">Clearing packs</div><div class="frame-body">
        <ul>${G.clear.map((x) => `<li>${x}</li>`).join("")}</ul>
        <h3>Weapon set swaps</h3>
        <p>${G.weaponSets || "Weapon set 1 holds your grenades, weapon set 2 holds Explosive Shot. In 1.0 your crossbow ammo keeps reloading in the background while you use the other set: shoot until empty, swap, shoot, swap back, and you're already reloaded."}</p>
      </div></div>`;
  }

  /* ---------- Words ---------- */
  function words() {
    return `
      <div class="frame" id="sec-words"><div class="frame-title">Game words</div><div class="frame-body">
        <p class="lead">New to Path of Exile? Every word this guide uses, in plain English.</p>
        <input type="search" class="wsearch" id="wsearch" placeholder="Search a word…" aria-label="Search the word list">
        <dl class="glossary" id="wlist">${G.words.map(([w, d]) => `<div class="frame wcard" data-w="${esc((w + " " + d).toLowerCase())}"><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
        <p class="hint" id="wnone" hidden>No word matches. Try a shorter search.</p>
      </div></div>`;
  }

  /* ---------- 1.0 changes ---------- */
  function changes() {
    const L = { buff: "Better", nerf: "Worse", change: "Changed", new: "New" };
    return `
      <div class="frame" id="sec-changes"><div class="frame-title">What 1.0 changed for this build</div><div class="frame-body">
        <p class="lead">${esc(UIX.changesLead)}</p>
        <ul class="changes">${G.changes.map(([k, t]) => `<li class="${k}"><span class="tag">${L[k]}</span><span>${t}</span></li>`).join("")}</ul>
      </div></div>`;
  }

  /* ---------- Sources ---------- */
  function sources() {
    return `
      <div class="frame" id="sec-sources"><div class="frame-title">Where this guide comes from</div><div class="frame-body">
        <p class="lead">${esc(UIX.sourcesLead)}</p>
        <ul class="srcs">${G.sources.map(([k, n, u, what]) => `<li><span class="tag ${k === "Older" ? "old" : ""}">${esc(k)}</span><div><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a><small>${esc(what)}</small></div></li>`).join("")}</ul>
        <p class="hint">Older guides were used only for things 1.0 didn't change. Builds move fast in the first weeks of a new patch, so check back.</p>
      </div></div>`;
  }

  const PANELS = { overview, leveling, skills, tree, gear };

  function render() {
    const tab = PANELS[state.tab] ? state.tab : "overview";
    state.tab = tab;
    $$(".tabs [data-tab]").forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
    });
    $("#panel").innerHTML = `<section class="panel on" data-panel="${tab}">${PANELS[tab]()}</section>`;
    if (tab === "tree") afterTree();
    if (jumpTo) {
      const id = jumpTo, go = () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: "start" }); };
      jumpTo = null;
      // on first load the browser restores its own scroll after we draw, so wait for the page to finish
      if (document.readyState === "complete") requestAnimationFrame(go); else addEventListener("load", () => setTimeout(go, 50), { once: true });
    }
    /* summary the Path of Exile hub page reads for "Continue your journey" */
    const acts = G.acts.filter((a) => a.todo.length);
    state.total = acts.reduce((n, a) => n + a.todo.length, 0);
    state.ticked = acts.reduce((n, a) => n + ticked(a), 0);
    state.actName = curAct().name;
    save(state);
    if (location.hash.slice(1) !== tab) history.replaceState(null, "", "#" + tab);
    document.dispatchEvent(new CustomEvent("wf:tab", { detail: { tab } }));
  }

  document.addEventListener("click", (e) => {
    const h = e.target.closest(".hudscreen [data-hud]");
    if (h) { hudTip(h); return; }
    const t = e.target.closest("[data-tab],[data-go],[data-act],[data-step],[data-view],[data-node],[data-slot],[data-wset]");
    if (!t) return;
    if (t.dataset.tab || t.dataset.go) { e.preventDefault(); scrollTo({ top: 0 }); goTab(t.dataset.tab || t.dataset.go); render(); }
    else if (t.dataset.act) {
      state.act = t.dataset.act; render();
      if (t.closest(".actnav")) $(".journey").scrollIntoView({ block: "start" });
    }
    else if (t.dataset.step) moveStep(+t.dataset.step);
    else if (t.dataset.view) { state.view = t.dataset.view; render(); }
    else if (t.dataset.node) { window.PoeTree.focus(+t.dataset.node); $("#treebox").scrollIntoView({ block: "center", behavior: "smooth" }); }
    else if (t.dataset.wset) { state.wset = +t.dataset.wset; hideFloat(); render(); }
    else if (t.dataset.slot) showSlot(t.dataset.slot);
  });
  const hover = (e) => {
    const s = e.target.closest(".islot[data-slot]"); if (s) showSlot(s.dataset.slot);
    const h = e.target.closest(".hudscreen [data-hud]"); if (h) hudTip(h);
  };
  document.addEventListener("mouseover", hover);
  document.addEventListener("focusin", hover);
  document.addEventListener("change", (e) => {
    const k = e.target.dataset && e.target.dataset.k;
    if (!k) return;
    if (e.target.checked) state.done[k] = 1; else delete state.done[k];
    state.at = Date.now();
    const acts = G.acts.filter((a) => a.todo.length);
    state.ticked = acts.reduce((n, a) => n + ticked(a), 0);
    save(state);
    // refresh the strip and the Next button without redrawing the page
    const a = curAct(), n = ticked(a), btn = $(`.journey [data-act="${a.id}"]`);
    if (btn) { btn.querySelector("i").style.setProperty("--w", Math.round((100 * n) / a.todo.length) + "%"); btn.classList.toggle("full", n === a.todo.length); }
    const nx = $("#nextstep"); if (nx) nx.classList.toggle("go", e.target.checked);
    $$(".dots i").forEach((d, j) => d.classList.toggle("done", !!state.done[a.id + ":" + j]));
  });
  document.addEventListener("input", (e) => {
    if (e.target.id !== "wsearch") return;
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    $$("#wlist .wcard").forEach((c) => { const on = !q || c.dataset.w.includes(q); c.hidden = !on; shown += on; });
    $("#wnone").hidden = shown > 0;
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (state.tab === "leveling" && state.view !== "list" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); moveStep(e.key === "ArrowRight" ? 1 : -1); }
  });

  addEventListener("hashchange", () => { fromHash(); render(); });
  render();
})();
