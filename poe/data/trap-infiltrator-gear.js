/* =========================================================
   Gear for Fubgun's 1.0 Shadow leveling planner (Mobalytics, Dec 12, 2026).
   His planner shows the same starter kit in every level range (lvl 1-5 to 52+),
   so the armour is the same in every act here. It's an example of "good enough",
   not items to hunt for. The trap changes with the act: Act 1 shows his Clay Trap;
   later acts leave the weapon to the guide's targets (POE_GUIDE.ui.weapon), the
   trap bases he names in his text. Traps are two-handed; set 2 holds a dagger.
   icon = file in assets/poe/items (without .webp). Item art from the 1.0 game files
   (Clay Trap is Trap02 there, not Trap01 as the planner's picture shows).
   ========================================================= */

(function () {
  const it = (base, icon, mods) => ({ base, icon, mods });
  const kit = {
    helmet: it("Face Mask", "HelmetDexInt02", ["+10 to maximum Life", "+6% to Fire Resistance", "+6% to Cold Resistance"]),
    body: it("Marabout Garb", "BodyDexInt03", ["+6% to Fire Resistance", "+6% to Cold Resistance", "+6% to Lightning Resistance", "56% increased Evasion and Energy Shield"]),
    gloves: it("Gauze Wraps", "GlovesDexInt01", ["+10 to maximum Life", "Adds 1 to 3 Physical Damage to Attacks", "5% increased Attack Speed"]),
    boots: it("Embossed Boots", "BootsDex03", ["10% increased Movement Speed"]),
    belt: it("Wide Belt", "Belt03", ["+10 to maximum Life", "+5 to Strength"]),
    amulet: it("Stellar Amulet", "StellarAmulet", ["+10 to maximum Life"]),
    ring1: it("Iron Ring", "IronRing", ["Adds 1 to 4 Physical Damage"]),
    ring2: it("Iron Ring", "IronRing", ["Adds 1 to 4 Physical Damage"]),
    flask1: it("Greater Life Flask", "FlaskLife03", ["20% of Recovery applied Instantly"]),
    flask2: it("Greater Mana Flask", "FlaskMana03", []),
    charm1: it("Thawing Charm", "ThawingCharm", []),
  };
  window.POE_GEAR = {
    a1: Object.assign({ weapon: it("Clay Trap", "Trap02", ["40% increased Physical Damage", "Adds 1 to 4 Physical Damage", "+1 to Level of all Trap Skills"]) }, kit),
    a2: Object.assign({}, kit),
    a3: Object.assign({}, kit),
    a56: Object.assign({}, kit),
  };
})();
