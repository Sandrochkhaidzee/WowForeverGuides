/* =========================================================
   Gear at each step of Fubgun's 1.0 Lightning Arrow Deadeye leveling
   planner (Mobalytics, Dec 11, 2026): lvl 1-14 = Act 1, 15-27 = Act 2,
   28-40 = Act 3, 40-52 = Act 4, 53+ = Acts 5-6.
   They're examples of "good enough" for that point, not items to hunt for.
   The planner lists no level requirements, so none are shown.
   Fubgun's planner leaves the bow and quiver empty: the guide shows the
   bases he names in his text instead (POE_GUIDE.ui.weapon / ui.offhand).
   icon = file in assets/poe/items (without .webp).
   ========================================================= */

(function () {
  const it = (base, icon, mods) => ({ base, icon, mods });

  const lifeInstant = "20% of Recovery applied Instantly";
  const thaw = it("Thawing Charm", "ThawingCharm", []);
  const sandals = it("Straw Sandals", "BootsInt01", ["10% increased Movement Speed"]);
  const ruby = it("Ruby Ring", "RubyRing", ["Adds 1 to 3 Physical Damage to Attacks", "Adds 1 to 10 Lightning damage to Attacks"]);
  const topaz = it("Topaz Ring", "TopazRing", ["Adds 6 to 10 Fire damage to Attacks", "Adds 1 to 4 Lightning damage to Attacks"]);
  const gloves3 = it("Torn Gloves", "GlovesInt01", ["5% increased Attack Speed", "Adds 1 to 16 Lightning damage to Attacks", "Adds 5 to 9 Cold damage to Attacks"]);
  const gloves4 = it("Torn Gloves", "GlovesInt01", ["+26% to Fire Resistance", "+11% to Lightning Resistance", "5% increased Attack Speed", "Adds 1 to 23 Lightning damage to Attacks", "Adds 7 to 12 Cold damage to Attacks"]);
  const coat4 = it("Hunting Coat", "BodyDex03", ["+21% to Cold Resistance", "+39 to Evasion Rating", "45% increased Evasion Rating"]);
  const cap4 = it("Felt Cap", "HelmetDex02", ["+30 to maximum Life", "+16% to Fire Resistance", "+80 to Evasion Rating"]);
  const belt4 = it("Mail Belt", "Belt07", ["+30 to maximum Life", "+16% to Lightning Resistance", "+21 to Strength"]);
  const stellar = it("Stellar Amulet", "StellarAmulet", []);

  window.POE_GEAR = {
    a1: {
      helmet: it("Face Mask", "HelmetDexInt02", ["+10 to maximum Life", "+6% to Cold Resistance"]),
      gloves: it("Torn Gloves", "GlovesInt01", ["Adds 1 to 2 Cold damage to Attacks"]),
      belt: it("Rawhide Belt", "Belt01", ["+20 to maximum Life", "+5 to Strength"]),
      boots: sandals,
      ring1: it("Iron Ring", "IronRing", ["Adds 1 to 3 Physical Damage to Attacks"]),
      ring2: it("Iron Ring", "IronRing", ["Adds 1 to 4 Lightning damage to Attacks"]),
      flask1: it("Greater Life Flask", "FlaskLife03", [lifeInstant]),
      flask2: it("Greater Mana Flask", "FlaskMana03", []),
      charm1: thaw,
    },
    a2: {
      helmet: it("Face Mask", "HelmetDexInt02", ["+60 to maximum Life", "+6% to Lightning Resistance"]),
      body: it("Marabout Garb", "BodyDexInt03", ["+100 to maximum Life", "+6% to Cold Resistance"]),
      gloves: it("Torn Gloves", "GlovesInt01", ["5% increased Attack Speed", "Adds 1 to 16 Lightning damage to Attacks", "Adds 3 to 5 Cold damage to Attacks"]),
      belt: it("Rawhide Belt", "Belt01", ["+60 to maximum Life", "+13 to Strength"]),
      boots: sandals, ring1: ruby, ring2: topaz,
      amulet: it("Amber Amulet", "AmberAmulet", ["+60 to maximum Life", "+13 to Intelligence"]),
      flask1: it("Giant Life Flask", "FlaskLife05", [lifeInstant]),
      flask2: it("Giant Mana Flask", "FlaskMana05", []),
      charm1: thaw,
    },
    a3: {
      helmet: it("Felt Cap", "HelmetDex02", ["+80 to maximum Life", "+26% to Fire Resistance", "+26% to Lightning Resistance"]),
      body: it("Hunting Coat", "BodyDex03", ["+147 to Evasion Rating", "56% increased Evasion Rating"]),
      gloves: gloves3,
      belt: it("Rawhide Belt", "Belt01", ["+10 to maximum Life", "+21% to Cold Resistance", "+21 to Strength"]),
      boots: sandals, ring1: ruby, ring2: topaz,
      amulet: it("Lapis Amulet", "LapisAmulet", ["+60 to maximum Life", "+5 to Strength"]),
      flask1: it("Colossal Life Flask", "FlaskLife06", [lifeInstant]),
      flask2: it("Colossal Mana Flask", "FlaskMana06", []),
      charm1: thaw,
    },
    a4: {
      helmet: cap4, body: coat4, gloves: gloves4, belt: belt4,
      boots: it("Straw Sandals", "BootsInt01", ["+30 to maximum Life", "10% increased Movement Speed"]),
      ring1: ruby, ring2: topaz, amulet: stellar,
      flask1: it("Gargantuan Life Flask", "FlaskLife07", [lifeInstant]),
      flask2: it("Gargantuan Mana Flask", "FlaskMana07", []),
      charm1: thaw,
    },
    a56: {
      helmet: cap4, body: coat4, gloves: gloves4, belt: belt4,
      boots: it("Straw Sandals", "BootsInt01", ["+30 to maximum Life", "+11% to Fire Resistance", "+6% to Cold Resistance", "10% increased Movement Speed"]),
      ring1: ruby, ring2: topaz, amulet: stellar,
      flask1: it("Transcendent Life Flask", "FlaskLife08", [lifeInstant]),
      flask2: it("Transcendent Mana Flask", "FlaskMana08", ["51% more Recovery if used while on Low Mana"]),
      charm1: thaw,
    },
  };
})();
