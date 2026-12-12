/* =========================================================
   Path of Exile hub page (poe/index.html): build cards and
   "Continue your journey", drawn from assets/js/poe-builds.js.
   Same look and layout as the WoW landing page (home.css).
   ========================================================= */

(function () {
  "use strict";
  const B = window.POE_BUILDS || [];
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ICON = new URL("../poe/icons/", document.currentScript.src).href;
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const DIFF = { 1: "Easy to learn", 2: "Easy to learn, a bit more to master", 3: "Takes some practice" };
  const R = 46, LEN = 2 * Math.PI * R;

  /* saved by assets/js/poe.js: { ticked, total, actName, at, tab } */
  const progress = (b) => {
    const p = read("poe.guide." + b.id);
    return p && p.total ? p : null;
  };

  function card(b) {
    const p = progress(b);
    const frac = p ? p.ticked / p.total : 0;
    const started = p && p.ticked > 0;
    return `
      <article class="frame card" data-tilt id="card-${b.id}" style="--class:${b.color};--glow:${b.glow};--orb:${b.orb}">
        <span class="glare" aria-hidden="true"></span>
        <div class="card-head">
          <div class="portrait">
            <img src="${ICON}${b.portrait}.webp" alt="">
            ${frac ? `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="${R}"/>
              <circle class="fg" cx="50" cy="50" r="${R}" stroke-dasharray="${LEN}" stroke-dashoffset="${LEN}" data-off="${LEN * (1 - frac)}"/></svg>` : ""}
          </div>
          <div>
            <h3>${esc(b.name)}</h3>
            <p class="race">${esc(b.cls)} · ${esc(b.ascendancy)} · ${esc(b.role)}</p>
            <div class="diff" title="${DIFF[b.difficulty] || ""}">${[1, 2, 3].map((n) => `<i class="${n <= b.difficulty ? "on" : ""}"></i>`).join("")}<span>${DIFF[b.difficulty] || ""}</span></div>
          </div>
        </div>
        <div class="card-body">
          <div class="skillbar" aria-label="Main skills">${b.skills.map((s) => `<img src="${ICON}${s}.webp" alt="" title="${esc(s.replace(/-/g, " "))}">`).join("")}</div>
          <p>${esc(b.blurb)}</p>
          <ul class="perks">${b.perks.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="links">
            <a class="wowbtn" href="${b.page}#leveling">Leveling Guide <small>${started ? `continue · ${esc(p.actName || "")} ›` : "start here ›"}</small></a>
            <a class="wowbtn alt" href="${b.page}#gems">Skills &amp; Gems <small>every act ›</small></a>
            <a class="wowbtn alt" href="${b.page}#changes">What 1.0 Changed <small>buffs and nerfs ›</small></a>
          </div>
        </div>
      </article>`;
  }

  $("#cards").innerHTML = B.map(card).join("");
  requestAnimationFrame(() => setTimeout(() => {
    document.querySelectorAll(".ring .fg").forEach((c) => c.setAttribute("stroke-dashoffset", c.dataset.off));
  }, 350));

  /* ---------- continue where you left off ---------- */
  const started = B.map((b) => [b, progress(b)]).filter(([, p]) => p && p.ticked > 0)
    .sort((a, b) => (b[1].at || 0) - (a[1].at || 0));
  if (started.length) {
    $("#contlist").innerHTML = started.map(([b, p]) => {
      const pct = Math.round((p.ticked / p.total) * 100);
      return `<a class="cont" href="${b.page}#leveling" style="--class:${b.color};--glow:${b.glow}">
        <span class="wf-mini" style="--orb:${b.orb}"><img src="${ICON}${b.portrait}.webp" alt=""></span>
        <span style="flex:1;min-width:0">
          <span class="who">${esc(b.name)}</span>
          <span class="what" style="display:block">${esc(p.actName || "")} · ${p.ticked} of ${p.total} steps</span>
          <span class="mini-bar" style="display:block"><i style="--w:${pct}%"></i></span>
        </span>
        <span class="go">Continue</span></a>`;
    }).join("");
    $("#continue").hidden = false;
  }
})();
