/* =========================================================
   Gear at the end of each act: the items p4wnyhof actually wore
   in the 1.0 guide's Act 1-4 playthrough (Mobalytics, Dec 11, 2026).
   They're an example of what "good enough" looks like at that point,
   not items to hunt for: any rare with the same kind of mods works.
   icon = file in assets/poe/items (without .webp).
   "[crafted]" / "[desecrated]" mark mods added by crafting.
   ========================================================= */

(function () {
  const it = (base, icon, lvl, ilvl, mods) => ({ base, icon, lvl, ilvl, mods });

  // items that stay the same across several acts
  const belt1 = it("Rawhide Belt", "Belt01", 4, 8, ["+27 to maximum Life", "+24 to maximum Mana", "5% increased Flask Life Recovery rate", "+9% to Fire Resistance", "1.9 Life Regeneration per second", "8% increased Charm Charges gained"]);
  const belt2 = it("Rawhide Belt", "Belt01", 20, 33, ["+73 to Armour", "+55 to maximum Life", "19% increased Flask Mana Recovery rate", "+13% to Fire Resistance", "10% reduced Flask Charges used"]);
  const cuirass = it("Iron Cuirass", "BodyStr03", 11, 11, ["28% increased Armour", "+7 to maximum Life", "+10 to Strength", "1.3 Life Regeneration per second", "+9 to Stun Threshold", "6 to 7 Physical Thorns damage"]);
  const boots2 = it("Embossed Boots", "BootsDex03", 16, 23, ["15% increased Movement Speed", "14% increased Evasion Rating", "+11 to maximum Mana", "+10% to Fire Resistance", "+22 to Stun Threshold"]);
  const lifeG = it("Greater Life Flask", "FlaskLife03", 10, 14, ["45% increased Amount Recovered", "26% increased Charges"]);
  const lifeC = it("Colossal Life Flask", "FlaskLife06", 30, 35, ["Gains 0.15 Charges per Second", "27% of Recovery applied Instantly"]);
  const manaG = it("Greater Mana Flask", "FlaskMana03", 10, 10, ["Gains 0.15 Charges per Second", "45% increased Amount Recovered"]);
  const stone = it("Stone Charm", "StoneCharm", 16, 23, ["22% increased Duration"]);
  const thaw = it("Thawing Charm", "ThawingCharm", 25, 33, ["45% increased Charges"]);
  const gauze = it("Gauze Wraps", "GlovesDexInt01", 6, 9, ["Adds 3 to 5 Physical Damage to Attacks", "Adds 1 to 10 Lightning damage to Attacks", "+19 to maximum Mana", "+9% to Cold Resistance"]);
  const greathelm = it("Soldier Greathelm", "HelmetStr02", 12, 13, ["+16 to Armour", "2.3 Life Regeneration per second"]);
  const crown = it("Heavy Crown", "HelmetIntStr05", 33, 33, ["+29 to Armour", "+12 to maximum Energy Shield", "+75 to Accuracy Rating", "15% increased Rarity of Items found", "+1 to Level of all Minion Skills"]);
  const ruby1 = it("Ruby Ring", "RubyRing", 8, 13, ["+24 to maximum Life"]);
  const ruby2 = it("Ruby Ring", "RubyRing", 9, 20, ["+25 to Accuracy Rating", "+5% to all Elemental Resistances"]);
  const iron1 = it("Iron Ring", "IronRing", 6, 10, ["Adds 1 to 3 Physical Damage to Attacks", "3% increased Chaos Damage", "+21 to maximum Life", "9% increased Cast Speed", "Gain 4 Life per enemy killed", "9% increased Mana Regeneration Rate", "5% increased Light Radius"]);
  const lunar = it("Lunar Amulet", "LunarAmulet", 14, 21, ["+20 to maximum Life", "+1 to Level of all Minion Skills", "+8 to Intelligence", "+3% to all Elemental Resistances"]);
  const bombard = it("Bombard Crossbow", "2HCrossbow07", 36, 40, ["74% increased Physical Damage", "Adds 4 to 63 Lightning Damage", "25% reduced Attribute Requirements", "Grants 4 Life per Enemy Hit", "Leeches 6.74% of Physical Damage as Mana", "[crafted] Adds 37 to 50 Fire Damage"]);

  window.POE_GEAR = {
    a1: {
      weapon: it("Sturdy Crossbow", "2HCrossbow03", 10, 11, ["Adds 7 to 16 Fire Damage", "Gain 8 Life per enemy killed"]),
      helmet: greathelm, body: cuirass, gloves: gauze, belt: belt1,
      boots: it("Rawhide Boots", "BootsDex01", 2, 5, ["10% increased Movement Speed", "+11 to Evasion Rating", "18% increased Evasion Rating", "6% increased Rarity of Items found", "+7% to Lightning Resistance"]),
      ring1: ruby1, ring2: iron1, flask1: lifeG, flask2: manaG,
      charm1: it("Sapphire Charm", "SapphireCharm", 5, 11, []),
    },
    a2: {
      weapon: it("Varnished Crossbow", "2HCrossbow04", 16, 20, ["79% increased Physical Damage", "+1.81% to Critical Hit Chance", "+2 to Level of all Projectile Skills", "Gain 6 Life per enemy killed", "[crafted] Adds 5 to 12 Physical Damage", "[desecrated] Adds 1 to 24 Lightning Damage"]),
      helmet: greathelm, body: cuirass, gloves: gauze, belt: belt1, boots: boots2,
      ring1: ruby2, ring2: iron1, amulet: lunar, flask1: lifeG, flask2: manaG, charm1: stone,
    },
    a3: {
      weapon: bombard, helmet: crown, body: cuirass, gloves: gauze, belt: belt2, boots: boots2,
      ring1: ruby2, ring2: iron1, amulet: lunar, flask1: lifeC, flask2: manaG, charm1: stone, charm2: thaw,
      jewel: it("Emerald", "EmeraldJewel", 0, 0, ["Planner prefix: bow damage (JewelBowDamage)", "Planner suffix: increased flask charges gained", "Any jewel with damage or life works here"]),
    },
    a4: {
      weapon: bombard, helmet: crown,
      body: it("Full Plate", "BodyStr07", 36, 34, ["+59 to Armour", "+15% to Fire Resistance", "+7% to Chaos Resistance", "[crafted] 64% increased Armour"]),
      gloves: it("Fine Bracers", "GlovesDex06", 45, 54, ["Adds 3 to 8 Physical Damage to Attacks", "Adds 10 to 17 Fire damage to Attacks", "+183 to Accuracy Rating", "23% increased Critical Damage Bonus", "+28% to Fire Resistance"]),
      belt: belt2, boots: boots2,
      ring1: it("Ruby Ring", "RubyRing", 26, 48, ["Adds 11 to 17 Fire damage to Attacks", "Adds 1 to 14 Lightning damage to Attacks", "17% increased Fire Damage", "+20% to Fire Resistance"]),
      ring2: it("Iron Ring", "IronRing", 36, 52, ["Adds 7 to 12 Physical Damage to Attacks", "Adds 2 to 3 Fire damage to Attacks", "+32 to maximum Mana", "Gain 8 Life per enemy killed"]),
      amulet: it("Amber Amulet", "AmberAmulet", 26, 52, ["+61 to maximum Life", "+28 to maximum Mana", "14% increased Critical Hit Chance", "+13 to all Attributes", "+15% to Fire Resistance"]),
      flask1: lifeC, flask2: manaG, charm1: stone, charm2: thaw,
      jewel: it("Emerald", "EmeraldJewel", 0, 0, ["Planner prefix: bow damage (JewelBowDamage)", "Planner suffix: increased flask charges gained", "Any jewel with damage or life works here"]),
    },
  };
  window.POE_GEAR.a56 = window.POE_GEAR.a4;
})();
