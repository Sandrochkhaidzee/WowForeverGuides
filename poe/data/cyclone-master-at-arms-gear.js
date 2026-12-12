/* =========================================================
   Gear for Ronarray's 1.0 Cyclone / Charged Slash Duelist planner (Mobalytics, Dec 12, 2026).
   His Lvl 1-23 kit is plain white and magic items with a few useful mods; Lvl 23-46 adds the
   unique charm Beira's Anguish, Lvl 46-65 the unique boots Wake of Destruction. His planner has
   no weapons: the weapon each act aims for is in POE_GUIDE.ui.weapon (two-handed swords).
   icon = file in assets/poe/items (without .webp); art from the 1.0 game files.
   ========================================================= */

(function () {
  const it = (base, icon, mods) => ({ base, icon, mods });
  const kit = {
    helmet: it("Brimmed Helm", "HelmetStrDex01", []),
    body: it("Rusted Cuirass", "BodyStr01", ["+10 to maximum Life"]),
    gloves: it("Stocky Mitts", "GlovesStr01", ["Adds 1 to 4 Physical Damage"]),
    boots: it("Padded Leggings", "BootsIntStr01", ["10% increased Movement Speed"]),
    belt: it("Rawhide Belt", "Belt01", ["(30–40)% increased Life Recovery from Flasks (implicit)"]),
    amulet: it("Azure Amulet", "AzureAmulet", ["(20–30)% increased Mana Regeneration Rate (implicit)"]),
    ring1: it("Iron Ring", "IronRing", ["Adds 1 to 4 Physical Damage"]),
    ring2: it("Iron Ring", "IronRing", ["Adds 1 to 4 Physical Damage"]),
    flask1: it("Greater Life Flask", "FlaskLife03", []),
    flask2: it("Medium Mana Flask", "FlaskMana02", []),
    charm1: it("Sapphire Charm", "SapphireCharm", []),
  };
  const beira = it("Beira's Anguish", "DousingUniqueCharm", ["Unique, level 32", "Used when you become Ignited", "Creates Ignited Ground for 4 seconds when used"]);
  const wake = it("Wake of Destruction", "WakeOfDestruction", ["Unique, level 16", "10% increased Movement Speed", "Adds 1 to (30–50) Lightning damage to Attacks", "Drop Shocked Ground while moving, lasting 8 seconds"]);
  window.POE_GEAR = {
    a1: Object.assign({}, kit),
    a2: Object.assign({}, kit, { charm1: beira }),
    a3: Object.assign({}, kit, { charm1: beira, boots: wake }),
  };
})();
