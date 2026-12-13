/* =========================================================
   Path of Exile 2, patch 1.0: Trap Infiltrator (Shadow)
   All guide content lives here; assets/js/poe.js draws it.

   Sources (read Dec 12, 2026, the day after 1.0 launched):
   - Fubgun, "[1.0] Shadow leveling Guide" on Mobalytics (updated Dec 12, 2026):
     gems, tree, gear and notes for lvl 1-5, 6-14, 15-30, 31-51 and 52+.
     Acts here: 1-14 = Act 1, 15-30 = Act 2, 31-51 = Acts 3-4, 52+ = Acts 5-6.
   - GGG, Content Update 1.0.0 patch notes (pathofexile2.com/community/post/683)
   - PoE2DB (1.0 data): gem tiers, levels, Spirit and effects; trap weapon bases;
     quest rewards
   - Path of Building PoE2 TreeData 1_0: the tree, the Shadow's 7/11/11 start
   - poe.ninja 1.0 ladder (Dec 12): Infiltrator 13% of characters, Freezing Trap
     on 60% of them
   Every gem and node below was checked against those. Where Fubgun's planner
   and the 1.0 data disagree, the guide follows the data and says so.
   ========================================================= */

window.POE_GUIDE = {
  id: "poe2-trap-infiltrator",
  game: "Path of Exile 2",
  patch: "1.0.0",
  checked: "December 14, 2026",
  title: "Trap Infiltrator",
  subtitle: "Shadow · Infiltrator · Freezing Trap and Concussive Trap",
  cls: "Shadow",
  baseAttr: { str: 7, dex: 11, int: 11 },     // Shadow start, from the 1.0 tree data
  portrait: "portrait-shadow",
  welcomeIcons: ["freezing-trap", "class-infiltrator", "item-trap"],

  summary: [
    "You throw <b>traps</b>. <b>Freezing Trap</b> freezes whatever steps near it; <b>Concussive Trap</b> then shatters the frozen enemy for huge cold damage. That pair is the whole build: freeze, then shatter.",
    "<b>Shrapnel Trap</b> comes free with every trap weapon and stacks Impale; Freezing Trap pulls the Impales out for extra damage. <b>Shroud</b> (from a dagger on weapon set 2) dashes you into Stealth and resets when you kill something.",
    "On bosses you stack the odds first: Frost Bomb, Freezing Mark and Elemental Weakness, then freeze them and throw every Concussive Trap you have. In 1.0 a boss can have its freeze shattered three times before it thaws.",
  ],

  verdict: {
    good: [
      "Popular and rated highly: the second most played ascendancy on the 1.0 ladder, and S on all five community tier lists Metaroad combined",
      "Freeze locks bosses in place, and 1.0 lets you shatter a frozen boss up to three times",
      "Ranged: traps are thrown, so you keep moving with WASD",
      "Shroud is a free dash that resets on kills",
      "Its traps, Shroud and Detonate are new in 1.0, and none of the older gems it uses (Frost Bomb, Herald of Ice, Freezing Mark, Elemental Weakness, Thunderstorm) was nerfed",
    ],
    bad: [
      "Many buttons: players on day one called the boss setup \"piano playing\". Freezing Trap, Concussive Trap and Shroud do most of the work; the rest is for bosses",
      "Traps have cooldowns: you wait between volleys if Shroud can't reset",
      "Several support gems only drop later (tier 3 from item level 33, tier 4 from 45, tier 5 from 55)",
      "Squishy early: evasion and energy shield, so keep moving",
    ],
  },

  /* what changed in 1.0 for this build: [kind, text]. All from the official patch notes. */
  changes: [
    ["new", "The <b>Shadow</b> class and the <b>Infiltrator</b> Ascendancy are new in 1.0, and so are Freezing Trap, Concussive Trap, Fire Trap, Null Trap, Scrap Collector, Shroud and Detonate."],
    ["new", "Over 20 <b>trap weapons</b> were added. They're two-handed, need Dexterity and Intelligence, and every one grants <b>Shrapnel Trap</b>."],
    ["buff", "<b>Freeze</b> can be consumed several times before it ends: once on normal and magic enemies, twice on rares, three times on uniques. That's why you throw several Concussive Traps at a frozen boss."],
    ["change", "<b>Impale</b> is easier to apply but stacks up to 20 (was 60). A hit that can inflict Impale can't extract it, so Shrapnel Trap stacks it and Freezing Trap pulls it out."],
    ["change", "<b>Hazards</b> (traps) only trigger while armed, and their duration only ticks while armed."],
    ["change", "<b>Support gems</b> no longer support throwing a trap itself; they support the skill the trap triggers."],
    ["buff", "<b>Ice Bite I and II</b> now support skills you trigger (your traps), last 6 s, and last 50% longer when you freeze a unique."],
    ["buff", "<b>Rearm I</b> is now a tier 1 support with a 25% chance to rearm (Rearm II: 35%)."],
    ["change", "<b>Brutality I and II</b> now give 25% / 30% of damage as extra physical and 50% less elemental damage (was: no elemental damage at all)."],
    ["buff", "<b>Exposure</b> lowers elemental resistances by 30% (was 20%), and <b>Potent Exposure</b> gives 30% more effect (was 20%)."],
    ["buff", "<b>Elemental Weakness</b> lasts 8.4–9 s (was 6.4–7.4)."],
    ["change", "<b>Frost Bomb</b>'s Cold Infusion is collected automatically, however far away you are."],
  ],

  /* leveling, act by act. Fubgun's level ranges: 1-5 and 6-14 (Act 1), 15-30, 31-51, 52+ */
  acts: [
    {
      id: "a1",
      name: "Act 1",
      levels: "Level 1 to 14",
      goal: "Get a trap weapon and a dagger, then freeze and shatter: Freezing Trap from the Devourer's gem, Concussive Trap from the Rust King's.",
      todo: [
        "Fubgun's skill gem order: <b>Shroud</b> on the beach, <b>Viper Strike</b> entering town, <b>Ethereal Knives</b> in Clearfell, <b>Freezing Trap</b> from the Devourer's level 2 gem, then <b>Concussive Trap</b> from the Rust King's level 3 gem. Spare skill gems: <b>Frost Bomb</b>.",
        "Keep a <b>dagger on weapon set 2</b>. Shroud, Ethereal Knives and Viper Strike need one; pressing them swaps weapons for you.",
        "Kill the <b>Devourer</b> (Mud Burrow), <b>Beira</b> (Clearfell), <b>Areagne</b> (Witch Hut in the Grelwood) and then the <b>Rust King</b> (Red Vale). Fubgun: the Devourer gives an extra support and skill gem.",
        "Get a <b>Clay Trap</b> (level 5) in the Red Vale and reach level 5 before the Rust King. Transmute and augment it. Every trap weapon gives you <b>Shrapnel Trap</b>, which stacks Impale.",
        "Supports, in order: <b>Brutality I</b> › <b>Ice Bite I</b> › <b>Concentrated Area</b> › <b>Elemental Armament I</b>.",
        "Levels 1–5: <b>Shroud</b> › <b>Ethereal Knives</b> › <b>Freezing Trap</b>. Use Ethereal Knives only while in Stealth (Fubgun): from Stealth it deals no damage, but puts strong Spectral Impales on the target without breaking Stealth. Viper Strike fills the gaps once the target has Impales; without Impales, throw Shrapnel Trap instead. Shroud resets when you kill something.",
        "From level 6, <b>Concussive Trap</b> is your damage: freeze with Freezing Trap, then throw Concussive Trap on the frozen enemy. Only frozen targets get the big icy explosion: Fubgun says to use it only after freezing.",
        "At level 11 swap to the best <b>Clamping Trap</b> you find. Don't spend currency on it: save Alchemy, Regal, Exalted and Artificer's Orbs for the trap at 16.",
        "Get <b>30 Spirit</b> from <b>The King in the Mists</b> in Freythorn (clear the three ritual altars) and turn on <b>Herald of Ice</b>: shattered enemies explode.",
        "At level 14 add <b>Thunderstorm</b>: its rain Drenches enemies so they freeze 25% faster. It stops working on enemies above level 32 at gem level 5, and Freezing Mark replaces it at 22. It needs <b>17 Strength</b> (and 17 Intelligence): the Shadow starts with 7 Strength and this tree takes none, so you need +10 Strength from a ring, amulet or belt. Without it, skip Thunderstorm.",
      ],
      gems: [
        ["Freezing Trap", ["Ice Bite I", "Elemental Armament I"], "Freezes: your setup for Concussive Trap"],
        ["Concussive Trap", ["Concentrated Area", "Elemental Armament I"], "Shatters frozen enemies: your damage"],
        ["Shrapnel Trap", ["Brutality I", "Rearm I"], "Free with the trap weapon: stacks Impale"],
        ["Shroud", [], "Dagger on weapon set 2. Dash into Stealth"],
        ["Ethereal Knives", [], "Dagger on weapon set 2. Only from Stealth"],
        ["Frost Bomb", [], "Exposure on bosses"],
        ["Thunderstorm", [], "From level 14: Drench. Needs 17 Strength from gear"],
        ["Herald of Ice", [], "30 Spirit"],
      ],
      boss: ["Shrapnel Trap|×4, placed first", "Thunderstorm", "Frost Bomb", "Freezing Trap|×2", "Concussive Trap|×3 once frozen", "Shroud|then repeat"],
      tip: "Fubgun: \"Make sure to keep a dagger in your weapon swap, so you can always use Shroud.\"",
    },
    {
      id: "a2",
      name: "Act 2",
      levels: "Level 15 to 30",
      goal: "Craft an Urn Trap at 16, take Expert Planning at your first trial, and add Freezing Mark and Elemental Weakness at 22.",
      todo: [
        "At level 16 make a good <b>Urn Trap</b>: spend Alchemy, Regal and Exalted Orbs until it has 6 mods, and give it 2 sockets. Item level 16 is a big weapon step; it lasts until 33.",
        "Do your first <b>Ascendancy trial</b> and pick <b>Infiltrator</b>. Take the Cooldown Recovery node and <b>Expert Planning</b>: skills with cooldowns get +1 use, and recover 30% faster.",
        "After the trial, drop <b>Ethereal Knives</b>: Fubgun says you don't need it any more.",
        "At level 22 add <b>Freezing Mark</b> (Prolonged Duration I) and <b>Elemental Weakness</b> (Prolonged Duration I), and drop Thunderstorm. Elemental Weakness needs <b>41 Intelligence</b>, and even with attribute nodes on Int first, this tree only reaches about 36 by the end of Act 2. Get +5 Intelligence or more from gear (amulet, ring or helmet) to use it; until then, skip it. Mark a boss before you freeze it: freezing it gives you 30% of damage as extra cold for 10 s. Use it on rares too.",
        "<b>Frost Bomb</b> gets <b>Potent Exposure</b>. Keep it levelled: its Exposure stops working on enemies above its gem level's limit.",
        "Upgrade Concussive Trap to <b>Elemental Armament II</b>. Fubgun's planner also lists Elemental Focus and Magnified Area II here and Rapid Attacks II on Shroud, but they're tier 3–4 and can't drop yet: use Magnified Area I and Rapid Attacks I.",
        "Optional: <b>Fire Trap</b> with <b>Wildfire</b> for packs. Concussive Trap spreads ignites as burning ground.",
        "Weapon set points go on the two sets from here: set 1 for the trap passives (Fubgun moves <b>Concussive Attack</b> and the nodes before it there), set 2 for stealth nodes such as <b>From the Shadows</b> and <b>Shadewalk</b>. Refunding costs gold; the Passive Tree tab lists what moves.",
        "Act 2 bonuses: <b>Kabala</b> (Keth) and the <b>Final Letter</b> (Deshar) give 2 weapon set points each; the <b>Sisters of Garukhan</b> shrine gives +10% lightning resistance.",
      ],
      gems: [
        ["Freezing Trap", ["Ice Bite I", "Elemental Armament I", "Magnified Area I"], "Freeze"],
        ["Concussive Trap", ["Concentrated Area", "Elemental Armament II"], "Damage. Elemental Focus from item level 33"],
        ["Shrapnel Trap", ["Brutality I", "Rearm I"], "Impale stacks"],
        ["Frost Bomb", ["Potent Exposure"], "Exposure"],
        ["Shroud", ["Rapid Attacks I"], "Weapon set 2. Rapid Attacks II from item level 45"],
        ["Freezing Mark", ["Prolonged Duration I"], "From level 22: faster freeze, cold damage buff"],
        ["Elemental Weakness", ["Prolonged Duration I"], "From level 22. Needs 41 Int: some from gear"],
        ["Herald of Ice", ["Magnified Area I", "Elemental Armament I"], "30 Spirit"],
        ["Fire Trap", ["Wildfire", "Elemental Armament II"], "Optional, for packs"],
      ],
      boss: ["Shrapnel Trap|×4, placed first", "Frost Bomb", "Freezing Mark", "Elemental Weakness", "Freezing Trap|×2", "Concussive Trap|×3 once frozen", "Shroud|then repeat"],
      tip: "Fubgun's planner puts Elemental Focus and Magnified Area II (tier 3, item level 33) and Rapid Attacks II (tier 4, item level 45) in this level range. They can't drop yet, so this step uses the tier 1–2 versions.",
    },
    {
      id: "a3",
      name: "Acts 3–4",
      levels: "Level 31 to 51",
      goal: "Take The Lord's Labyrinth at your second trial for free Dart Traps, add Detonate, and finish bosses with Shroud and Detonate.",
      todo: [
        "Second <b>Ascendancy trial</b> (the chaos trial in Act 3): a Hazard Damage node, then <b>Target: The Lord's Labyrinth</b>. Your traps now fire <b>Dart Traps</b> when they detonate.",
        "At level 31 add <b>Detonate</b>: it sets off all your placed traps at once. Used from Stealth, the detonations count as Ambushing and gain damage from your Darkness. Put <b>Conceal</b> on Shroud for 10 Darkness each time you enter Stealth.",
        "New boss finish: freeze the boss, <b>Shroud</b>, throw <b>4 Concussive Traps</b>, then <b>Detonate</b>. Fubgun: with 30 Darkness, Detonate makes the four Concussive Traps deal 60% more damage. <b>Deep Freeze</b> on Freezing Trap keeps the boss frozen long enough.",
        "Kill <b>Ignagduk</b> (Azak Bog) for <b>30 more Spirit</b> and turn on <b>Scrap Collector</b>: your traps leave scrap; picking it up gives extra trap uses.",
        "Upgrade: <b>Ice Bite II</b>, <b>Elemental Focus</b> on Concussive Trap and <b>Eternal Mark</b> on Freezing Mark are tier 3: they drop from item level 33. So are <b>Harmonic Remnants II</b> (Scrap Collector), <b>Ignite II</b> (Fire Trap) and <b>Fork</b> (Dart Traps). <b>Brutality II</b> and <b>Chain II</b> are tier 2 (item level 16), so you can use them as soon as you find them.",
        "At item level 33 make your next trap: <b>Spike Trap</b> (level 33, its Impaling hits impale once more). Check the item level before crafting (hold Alt).",
        "On the tree: <b>Engineering Enigma</b> (+1 trap use), <b>Devastating Devices</b> and <b>Clever Construction</b> (+1 trap level, +1 trap limit).",
        "Fubgun lists <b>Heightened Curse</b> on Elemental Weakness here, but it's tier 5 (item level 55): keep Prolonged Duration I until Acts 5–6. <b>Living Lightning II</b> on Dart Traps is tier 4: from item level 45.",
        "Act 3–4 bonuses: <b>Blackjaw</b> (+10% fire resistance), Servi's <b>Venom Draught</b> (permanent; Fubgun: 25% Stun Threshold), and in the <b>Halls of the Dead</b> three tests that each give +5% to a resistance or +5 to an attribute.",
      ],
      gems: [
        ["Freezing Trap", ["Ice Bite II", "Elemental Armament II", "Deep Freeze"], "Freeze; extracts Impale"],
        ["Concussive Trap", ["Concentrated Area", "Elemental Armament II", "Elemental Focus"], "Damage"],
        ["Shrapnel Trap", ["Brutality II", "Rearm I", "Concentrated Area"], "Impale stacks"],
        ["Frost Bomb", ["Potent Exposure"], "Exposure"],
        ["Freezing Mark", ["Prolonged Duration I", "Eternal Mark"], "Mark before freezing"],
        ["Elemental Weakness", ["Prolonged Duration I", "Efficiency I"], "Heightened Curse from item level 55"],
        ["Shroud", ["Conceal"], "Weapon set 2. 10 Darkness on Stealth"],
        ["Detonate", [], "From level 31. Sets off every trap; no sockets"],
        ["Dart Traps", ["Living Lightning II", "Chain II", "Fork"], "Granted by The Lord's Labyrinth"],
        ["Herald of Ice", ["Magnified Area I", "Elemental Armament I"], "30 Spirit"],
        ["Scrap Collector", ["Harmonic Remnants II"], "30 Spirit. Harmonic Remnants II from item level 33"],
        ["Fire Trap", ["Wildfire", "Ignite II", "Elemental Armament II"], "Optional, for packs"],
      ],
      boss: ["Shrapnel Trap|×4, placed first", "Frost Bomb", "Freezing Mark", "Elemental Weakness", "Freezing Trap|×2", "Shroud", "Concussive Trap|×4", "Detonate"],
      tip: "Fubgun's boss rotation from level 31 uses Detonate, but his gem list for this range doesn't include it. It's a tier 9 gem from level 31; this guide adds it.",
    },
    {
      id: "a56",
      name: "Acts 5–6",
      levels: "Level 52 to the end of the campaign",
      unsure: "Fubgun's last step (level 52+) uses 24 weapon set points on each set, the most the whole campaign gives; his planner shows that as 4 over budget at that level. Take the last ones as you earn them.",
      goal: "Take The Grand Heist (Cadigan's Masterwork) at your third trial, add Null Trap, and cap your resistances before maps.",
      todo: [
        "Third <b>Ascendancy trial</b>: the last Hazard Damage node and <b>The Grand Heist</b>. On its choice pick <b>Cadigan's Masterwork</b>: a Verisium Sentry follows you and grants random Runic Modifiers that change between areas. (Fubgun's notes for earlier levels name Target: Maligaro's Workshop here; his final planner takes The Grand Heist.)",
        "Add <b>Null Trap</b> (level 41 gem) with <b>Chaos Attunement</b>, <b>Magnified Area II</b> and <b>Rearm II</b> (tier 5, from item level 55). It replaces Fire Trap.",
        "Add <b>Cold Attunement</b> to Concussive Trap. From here Fubgun puts <b>Frost Bomb</b> and <b>Shroud</b> on weapon set 2 and everything else on set 1.",
        "Around level 45–48 upgrade the trap: <b>Snare Trap</b> (level 45, 45 Dexterity and 45 Intelligence) or <b>Lead Trap</b> (level 48, 48 and 48; rearms after 4 s). At that point this tree gives about 36 Dexterity, so take Dexterity on rings or gloves, or wait until the Acts 5–6 tree catches up. Fubgun's big crafting points are item levels 16, 33 and 46.",
        "Act 5 has your last <b>40 Spirit</b> (100 in all). Keep upgrading flasks at levels 50 and 60, and get <b>Fire, Cold and Lightning resistance to 75%</b> before maps.",
      ],
      gems: [
        ["Freezing Trap", ["Ice Bite II", "Elemental Armament II", "Deep Freeze"], "Weapon set 1"],
        ["Concussive Trap", ["Concentrated Area", "Elemental Armament II", "Elemental Focus", "Cold Attunement"], "Weapon set 1"],
        ["Shrapnel Trap", ["Brutality II", "Rearm I", "Concentrated Area"], "Weapon set 1"],
        ["Null Trap", ["Chaos Attunement", "Magnified Area II", "Rearm II"], "Weapon set 1. Packs"],
        ["Frost Bomb", ["Potent Exposure"], "Weapon set 2"],
        ["Freezing Mark", ["Prolonged Duration I", "Eternal Mark"], "Weapon set 1"],
        ["Elemental Weakness", ["Prolonged Duration I", "Efficiency I"], "Weapon set 1"],
        ["Shroud", ["Conceal"], "Weapon set 2"],
        ["Detonate", [], "Sets off every trap"],
        ["Dart Traps", ["Living Lightning II", "Chain II", "Fork"], "Granted by The Lord's Labyrinth"],
        ["Herald of Ice", ["Magnified Area I", "Elemental Armament I"], "30 Spirit"],
        ["Scrap Collector", ["Harmonic Remnants II"], "30 Spirit. Harmonic Remnants II from item level 33"],
      ],
      boss: ["Shrapnel Trap|×4, placed first", "Frost Bomb", "Freezing Mark", "Elemental Weakness", "Freezing Trap|×2", "Shroud", "Concussive Trap|×4", "Detonate"],
    },
  ],

  /* ascendancy: Fubgun's order */
  ascendancy: {
    name: "Infiltrator",
    hint: "On the picture, the numbers show the order. <b>The Grand Heist</b> is a choice node: pick <b>Cadigan's Masterwork</b>.",
    order: [
      ["1st trial · Act 2", "Expert Planning", "node-expert-planning", "Skills with cooldowns (not instant ones) get +1 cooldown use, and 30% faster cooldown recovery. Every trap gets an extra throw. Take the Cooldown Recovery node on the way."],
      ["2nd trial · Act 3", "Target: The Lord's Labyrinth", "node-lords-labyrinth", "Grants Dart Traps: when one of your traps detonates, it fires maiming, poisoning darts. Take a Hazard Damage node on the way."],
      ["3rd trial", "The Grand Heist", "node-grand-heist", "A choice node: pick Cadigan's Masterwork, a Verisium Sentry that grants you random Runic Modifiers, changing between areas. Fubgun's final planner takes it after the last Hazard Damage node."],
    ],
    others: [
      ["Assassin", "class-assassin", "The Shadow's other Ascendancy: Assassin's Mark, poison, and more damage against rares and bosses. Not for this build."],
    ],
  },

  passives: [
    "<b>Attributes are tight.</b> Traps need Dexterity and Intelligence equally (Spike Trap 34/34, Snare Trap 45/45), and <b>Elemental Weakness</b> needs the most Int: 41 at gem level 7, 74 at gem level 11. The Passive Tree tab puts Int first and the rest on Dex (Fubgun's rule: take what a gem needs, otherwise Dex), but the tree alone falls short in places: about 36 Int at the end of Act 2 (Elemental Weakness wants 41 from level 22), and about 36 Dex at the end of Acts 3–4 (Snare Trap wants 45). Thunderstorm also needs 17 Strength and the Shadow has 7. Make up the gaps with attributes on rings, gloves, amulet and belt. Look for attribute amulets, rings and a Strength belt, and level Elemental Weakness only as far as your Int allows: at gem level 11 it still curses enemies up to level 56.",
    "First notables: <b>Nimble Hands</b> and <b>Weak Points</b> in Act 1, then <b>Careful Planning</b> (+15% cooldown recovery). <b>Engineering Enigma</b> (+1 trap cooldown use) and <b>Clever Construction</b> (+1 trap level, +1 trap limit) come in Acts 2–4.",
    "Freeze nodes later: <b>Thin Ice</b> (50% increased damage with hits against frozen enemies) and <b>Heavy Frost</b> (hits ignore frozen enemies' elemental resistances, unless they're already negative).",
    "<b>Weapon set points</b> (on the sets from Act 2): set 1 for traps, set 2 for the stealth and dagger nodes such as <b>From the Shadows</b> and <b>Shadewalk</b>.",
    "Fubgun's planner shows one starter armour kit for every level range. The Gear tab shows it in every act with the trap weapon he names for that point; upgrade the armour with the stats listed below it.",
  ],

  /* gear, in the order to spend currency on it */
  gear: [
    ["Trap", "Your weapon and your damage. Best stat: a high roll of <b>% increased physical damage</b>; then flat physical (with % physical), then <b>+level of all trap skills</b>, then flat elemental. Big upgrades: <b>Urn Trap</b> at 16, <b>Spike Trap</b> at 33, and item level 46. Traps are two-handed.", "item-trap"],
    ["Dagger (weapon set 2)", "Any dagger: it's only there so you can use Shroud. Don't spend on it.", "item-dagger"],
    ["Boots", "Movement speed is a must. Check vendors every 1–2 levels and never swap to boots without it.", "item-boots"],
    ["Gloves and rings", "Flat damage to attacks first (most important in Act 1), then attack speed (gloves only), life and resistances.", "item-ring"],
    ["Helmet, body, belt", "Life first, then resistances. A Strength belt helps with requirements. Evasion/energy shield bases are best; around level 30–40 look for a high evasion/energy shield body armour.", "item-body"],
    ["Amulet", "Rare in the campaign. +skill levels if you're lucky, then attributes, life, resistances; Spirit lets you run another buff.", "item-amulet"],
    ["Flasks", "Buy a new life and mana flask whenever a better tier unlocks: levels 4, 10, 16, 23, 30, 40, 50 and 60. On the life flask, \"% of Recovery applied Instantly\" is the best mod: all your recovery comes from flasks.", "item-uncut"],
    ["Runes", "Save them for gear you won't replace soon and for the big trap upgrades at 16, 33 and 46. Life or resistance runes on armour; Iron runes on the trap.", "item-rune"],
  ],

  /* boss fight, step by step, from Act 3 (with Detonate) */
  rotationLead: "From level 31, every boss (Fubgun's order):",
  rotation: [
    ["Shrapnel Trap|×4", "Place four before the fight. Each one Impales; Freezing Trap pulls the Impales out for extra damage."],
    ["Frost Bomb", "Cast it on the boss: its Exposure lowers elemental resistances by 30% at first and more with each pulse, up to 50%. Keep the gem levelled or Exposure stops working."],
    ["Freezing Mark", "Mark the boss: it freezes faster, and when it freezes you gain 30% of damage as extra cold for 10 s. Don't mark anything else while the buff is up."],
    ["Elemental Weakness", "Curse the boss: lower elemental resistances again."],
    ["Freezing Trap|×2", "Throw both. With 12 Impales on the boss this should freeze it (Fubgun). Not frozen? Two more Shrapnel Traps, then the second Freezing Trap."],
    ["Shroud", "Once it's frozen: dash into Stealth. Shroud also gives your traps a use back (Fubgun)."],
    ["Concussive Trap|×4", "Throw four on the frozen boss. A unique's freeze can be shattered three times in 1.0."],
    ["Detonate", "Set them all off from Stealth: they count as Ambushing and gain damage from your Darkness."],
  ],

  clear: [
    "<b>Freezing Trap</b> into a pack, then <b>Concussive Trap</b> on the frozen enemies. With <b>Herald of Ice</b>, every shattered enemy explodes.",
    "<b>Shroud</b> to move and to reset: it comes back off cooldown when you kill something (if it has no uses left and you're out of Stealth).",
    "From Act 3 your traps fire <b>Dart Traps</b> when they go off, and <b>Scrap Collector</b> scrap gives you extra trap uses: walk over it.",
  ],

  weaponSets: "Weapon set 1 holds the trap (two-handed); weapon set 2 holds a dagger so you can use <b>Shroud</b> (and Ethereal Knives early). Pressing a set-2 skill swaps for you. From Acts 5–6 Fubgun also puts Frost Bomb on set 2.",

  /* permanent campaign bonuses (1.0 quest data on PoE2DB, locations from community 1.0 checklists). */
  questsTitle: "Campaign bonuses (the ring around your tree's centre)",
  questsLead: "In 1.0 the slots around the big circle in the middle of your passive tree are your permanent campaign bonuses. Each fills in when you earn it; a \"?\" is one you haven't found yet. Type /passives in chat to see how many quest points you have.",
  quests: [
    ["Act 1 · Freythorn", "The King in the Mists (clear the 3 ritual altars to summon him): +30 Spirit. Needed for Herald of Ice"],
    ["Act 1 · Clearfell", "Beira of the Rotten Pack: +10% Cold Resistance"],
    ["Act 1 · Hunting Grounds, Ogham Farmlands", "The Crowbell, and Una's Lute: 2 weapon set points each"],
    ["Act 1 · Ogham Manor", "Candlemass, the Living Rite: +20 maximum Life"],
    ["Act 2 · Keth, Deshar", "Kabala, Constrictor Queen, and the Final Letter (give it to Shambrin): 2 weapon set points each"],
    ["Act 2 · The Spires of Deshar", "Sisters of Garukhan shrine: +10% Lightning Resistance"],
    ["Act 2 · Valley of the Titans", "The two relics on the altar: +1 Charm Slot, plus 30% increased Charm Charges gained (Fubgun's pick) or 30% increased Charm Effect Duration"],
    ["Act 3 · The Azak Bog", "Ignagduk, the Bog Witch: +30 Spirit. Needed for Scrap Collector"],
    ["Act 3 · Jungle Ruins, Aggorat", "Mighty Silverfist, and the Sacrificial Heart on the altar: 2 weapon set points each"],
    ["Act 3 · Jiquani's Machinarium", "Blackjaw, the Remnant: +10% Fire Resistance"],
    ["Act 3 · The Venom Crypts", "Venom Draught, permanent: 25% Stun Threshold (Fubgun's pick), 30% Elemental Ailment Threshold or 25% Mana Regeneration"],
    ["Act 4 · Halls of the Dead", "Tawhoa's, Tasalio's and Ngamahu's Tests: each +5% Lightning, Cold or Fire Resistance, or +5 Dexterity, Intelligence or Strength"],
    ["Act 4 · Whakapanu Island", "Great White One: Kaom's Lesson (30% increased Armour, Evasion and Energy Shield; Fubgun's pick) or Rakiata's Lesson"],
    ["Act 4 · Abandoned Prison", "Goddess of Justice: 30% increased Life Recovery from Flasks (Fubgun's pick) or Mana"],
    ["Act 4 · optional bosses", "More weapon set points (Book of Specialisation, Tattoo of Hinekora, Mist-shrouded Tome)"],
    ["Act 5", "+40 Spirit (100 in all) and a Mysterious Vial: 5% increased maximum Life"],
  ],

  /* badge for each leveling step, in the same order as each act's todo list */
  stepTypes: {
    a1: ["gem", "gear", "tip", "gear", "gem", "tip", "tip", "gear", "gem", "gem"],
    a2: ["gear", "ascend", "gem", "gem", "gem", "gem", "gem", "tree", "tip"],
    a3: ["ascend", "gem", "tip", "gem", "gem", "gear", "tree", "gem", "tip"],
    a56: ["ascend", "gem", "gem", "gear", "tip"],
  },

  /* the Gemcutting window: the Trap gems this build cuts, by tier (tiers from the 1.0 gem data). */
  gemcut: {
    category: "Trap",
    partial: true,
    tiers: [
      [1, ["Freezing Trap"]],
      [3, ["Concussive Trap"]],
      [5, ["Fire Trap"]],
      [9, ["Detonate"]],
      [11, ["Null Trap"]],
    ],
    elsewhere: "Shroud, Ethereal Knives and Viper Strike (tier 1) are on the Dagger page. Herald of Ice and Scrap Collector (tier 4) are in the Spirit gemcutting menu. Frost Bomb (tier 1), Thunderstorm (tier 5), Freezing Mark and Elemental Weakness (tier 7) don't need a trap: if they aren't on the Trap page, look on the other pages. Shrapnel Trap comes with your trap weapon, and Dart Traps and Cadigan's Masterwork with the Infiltrator: no gem needed.",
  },
  /* Spirit each persistent skill reserves (1.0 gem data) */
  spirit: { "Herald of Ice": 30, "Scrap Collector": 30 },
  spiritText: {
    a1: "Herald of Ice: 30 Spirit, once you've killed The King in the Mists in Freythorn.",
    a2: "Herald of Ice: 30 Spirit.",
    a3: "Herald of Ice 30 + Scrap Collector 30: 60 Spirit, after Ignagduk in the Azak Bog.",
    a56: "Herald of Ice 30 + Scrap Collector 30: 60 Spirit. Act 5 gives 40 more if you want another buff.",
  },

  skillbar: {
    /* the game's bar: three mouse buttons, then Q E R T F. [key, skill, note]
       WASD movement leaves left click free: Freezing Trap, the skill you press most, goes there.
       "set 2" = the skill lives on weapon set 2 (the dagger); using it swaps weapons for you. */
    a1: { keys: [["LMB", "Freezing Trap", ""], ["MMB", "Shrapnel Trap", ""], ["RMB", "Concussive Trap", ""], ["Q", "Shroud", "set 2"], ["E", "Frost Bomb", ""], ["R", "Thunderstorm", ""], ["T", "Ethereal Knives", "set 2"], ["F", null, ""]], buffs: ["Herald of Ice"] },
    a2: { keys: [["LMB", "Freezing Trap", ""], ["MMB", "Shrapnel Trap", ""], ["RMB", "Concussive Trap", ""], ["Q", "Shroud", "set 2"], ["E", "Frost Bomb", ""], ["R", "Freezing Mark", ""], ["T", "Elemental Weakness", ""], ["F", "Fire Trap", ""]], buffs: ["Herald of Ice"] },
    a3: { keys: [["LMB", "Freezing Trap", ""], ["MMB", "Shrapnel Trap", ""], ["RMB", "Concussive Trap", ""], ["Q", "Shroud", "set 2"], ["E", "Frost Bomb", ""], ["R", "Freezing Mark", ""], ["T", "Elemental Weakness", ""], ["F", "Detonate", ""]], buffs: ["Herald of Ice", "Scrap Collector"] },
    a56: { keys: [["LMB", "Freezing Trap", ""], ["MMB", "Shrapnel Trap", ""], ["RMB", "Concussive Trap", ""], ["Q", "Shroud", "set 2"], ["E", "Frost Bomb", "set 2"], ["R", "Freezing Mark", ""], ["T", "Elemental Weakness", ""], ["F", "Detonate", ""]], buffs: ["Herald of Ice", "Scrap Collector", "Cadigan's Masterwork"] },
  },
  barNote: "The keys are a suggestion: Fubgun's guide doesn't fix them (his readers asked). This layout is for <b>WASD movement</b>: left click is free, so it gets Freezing Trap, the skill you press most; right click is Concussive Trap, the shatter. A skill with the green <b>II</b> badge lives on weapon set 2 (the dagger): pressing it swaps for you. Optional skills without a key here (Fire Trap from Act 3, Null Trap in Acts 5–6) can go on the game's second bar, held with Ctrl.",

  /* text the engine uses for this build */
  ui: {
    // weapon set II (the Gear tab's II tab): a dagger for Shroud and Ethereal Knives, which need one (1.0 gem data).
    set2gear: {
      all: { weapon: { base: "Glass Shank (any dagger)", icon: "Dagger01", lvl: 1, note: "Any dagger. It's only there so you can use Shroud (and Ethereal Knives early), so its damage doesn't matter. Glass Shank has no attribute requirement. Don't spend currency on it." },
        note: "A dagger for <b>Shroud</b> (and <b>Ethereal Knives</b> in Act 1). Pressing them swaps to this set for you. Your set II passive points (stealth nodes such as From the Shadows) count while this set is in your hands; from Acts 5–6 Fubgun puts Frost Bomb here too. The off hand stays empty." },
    },
    set1: "Weapon set 1 points (traps)",
    set2: "Weapon set 2 points (stealth, dagger)",
    swap: "Swaps between <b>weapon set I</b> (your trap) and <b>weapon set II</b> (a dagger for Shroud).",
    twoHand: "Traps use both hands",
    gearTip: "To compare two traps, equip each one and look at Freezing Trap's and Concussive Trap's damage on the skill page. Runes and quality add a lot, so count them.",
    changesLead: "From the official 1.0.0 patch notes, only what matters to a Trap Infiltrator.",
    sourcesLead: "1.0 came out on December 11, 2026. This guide was put together on December 12, from Fubgun's 1.0 Shadow leveling guide, checked against the 1.0 patch notes and game data. Where the two disagreed, the guide follows the 1.0 data and says so on the step.",
    end: "That's the campaign. Fubgun says to switch to his endgame Shadow guide on Mobalytics after the campaign (linked under Sources).",
    feat: { skills: "freezing-trap", gear: "item-trap", gems: "ice-bite", combat: "concussive-trap" },
    type: { ascend: "class-infiltrator", gear: "item-trap", tip: "node-infiltrator" },
    // the trap Fubgun names for each point (his planner keeps one example trap): what to aim for, per act
    weapon: {
      a2: { base: "Urn Trap", icon: "Trap04", lvl: 16, note: "Make it at level 16 and spend on it: Alchemy, Regal and Exalted Orbs until it has 6 mods, and 2 sockets. It lasts until 33." },
      a3: { base: "Spike Trap", icon: "Trap07", lvl: 33, note: "At item level 33. Its Impaling hits impale one more time. Check the item level before crafting (hold Alt)." },
      a56: { base: "Snare Trap or Lead Trap", icon: "Trap09", lvl: 45, note: "Snare Trap (level 45) or Lead Trap (48, rearms after 4 s). Fubgun's last big crafting point is item level 46. Best stat: high % increased physical damage." },
    },
  },

  /* game words, for the list at the bottom of the Overview tab */
  words: [
    ["Ambush", "A hit from Stealth. Detonate used from Stealth makes every trap's blast count as an Ambush and adds your Darkness to it."],
    ["Ascendancy", "Your class's specialisation. You unlock it at your first Ascendancy trial (Act 2) and get 2 points per trial. This build picks the Infiltrator."],
    ["Attribute node", "A small passive that gives +5 to Strength, Dexterity or Intelligence: you pick one when you take it."],
    ["Cooldown use", "Traps can be thrown a few times before you wait for the cooldown (Freezing Trap: 2, Concussive Trap: 3). Expert Planning and Engineering Enigma add one more each."],
    ["Curse", "A debuff on enemies in an area. Elemental Weakness lowers their elemental resistances. It stops working on enemies above a level set by the gem's level."],
    ["Darkness", "A Shadow resource. Conceal gives 10 each time you enter Stealth; Detonate used from Stealth adds damage from it."],
    ["Detonate", "A skill that sets off all your placed traps at once, in the order you placed them."],
    ["Exposure", "A debuff that lowers an enemy's elemental resistances: 30% by default in 1.0. Frost Bomb starts at 30% and builds up to 50% while it pulses, on enemies up to a level set by its gem level."],
    ["Flat damage", "Mods like \"Adds 1 to 4 Physical Damage\". Added to every hit, so it's huge early on."],
    ["Freeze", "The enemy can't move or act. Cold hits build it up. In 1.0 it can be consumed (shattered) once on normal and magic enemies, twice on rares, three times on uniques."],
    ["Hazard", "A thing you leave on the ground that goes off later, like a trap. Hazards only trigger while armed."],
    ["Herald", "A Spirit buff that makes kills set off extra damage. Herald of Ice: enemies you shatter explode."],
    ["Impale", "Stored damage on an enemy. Shrapnel Trap stacks it (up to 20 in 1.0); Freezing Trap extracts it for extra damage and ice fragments."],
    ["Item level", "How deep in the game an item dropped. It decides which mod tiers can roll and which support gem tiers can drop (tier 3 from 33, tier 4 from 45, tier 5 from 55)."],
    ["Mark", "A debuff on one enemy. Freezing Mark makes it freeze faster; when it freezes you gain 30% of damage as extra cold for 10 s."],
    ["Rearm", "A chance for a trap to arm itself again a moment after it goes off. Rearm I and II supports give it."],
    ["Resistances", "Fire, Cold and Lightning resistance cut that damage. 75% is the cap: get there before maps."],
    ["Shade", "A shadow copy Shroud leaves where you stood. It blinds nearby enemies."],
    ["Shatter", "Breaking a frozen enemy. Concussive Trap shatters the icy coating into an explosion; Herald of Ice makes shattered enemies explode too."],
    ["Spirit", "Your budget for persistent buffs. The campaign gives 30 (The King in the Mists, Act 1), 30 (Ignagduk, Act 3) and 40 in Act 5."],
    ["Stealth", "Enemies lose track of you. Shroud puts you in it; using skills breaks it (Ethereal Knives doesn't)."],
    ["Support gem", "Links to one skill and changes it. For traps they support the skill the trap triggers, not the throw."],
    ["Trap (weapon)", "A two-handed weapon you throw from rather than swing. It needs Dexterity and Intelligence and grants Shrapnel Trap."],
    ["Uncut gem", "Drops as an Uncut Skill or Support Gem. Use it at the gem screen to turn it into the gem you choose, up to its tier."],
    ["Weapon set", "You carry two weapon sets. Each can have its own skills and its own weapon set passive points, which only count while that set is in your hands. Campaign bosses and quests give the points 2 at a time."],
  ],

  sources: [
    ["1.0 guide", "[1.0] Shadow leveling Guide by Fubgun (Mobalytics, updated Dec 12, 2026)", "https://mobalytics.gg/poe-2/builds/shadow-league-starter-leveling-guide", "The build: gems, passive tree and gear for each level range, boss rotation, ascendancy order, gear advice"],
    ["Endgame", "Fubgun's Shadow endgame build guide (Mobalytics)", "https://mobalytics.gg/poe-2/builds/fubgun-shadow-endgame-build-guide", "Where his leveling guide sends you after the campaign"],
    ["Official", "Path of Exile 2 Content Update 1.0.0 patch notes (Grinding Gear Games)", "https://pathofexile2.com/community/post/683", "Every 1.0 change on this page; checked against Fubgun's advice"],
    ["Game data", "PoE2DB (1.0 data)", "https://poe2db.tw/us/Freezing_Trap", "Gem tiers, level requirements, Spirit costs, effects; trap weapon bases; quest rewards"],
    ["Tree data", "Path of Building (PoE2), TreeData 1_0", "https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/dev/src/TreeData/1_0", "The 1.0 passive tree: every node, its stats, icons and position; the Shadow's starting attributes"],
    ["Ladder", "poe.ninja, Conquerors of Wraeclast builds (Dec 12, 2026)", "https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Infiltrator", "Why this build: Infiltrator is 13% of the 1.0 ladder, and 60% of them use Freezing Trap"],
    ["Tier list", "PoE2 1.0 League Starter Tier List (Metaroad)", "https://metaroad.gg/poe2/meta/poe2-1-0-league-starter-tier-list", "Trap Infiltrator rated S tier for 1.0"],
  ],
};
