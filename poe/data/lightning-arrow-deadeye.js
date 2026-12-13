/* =========================================================
   Path of Exile 2, patch 1.0: Lightning Arrow Deadeye (Ranger)
   All guide content lives here; assets/js/poe.js draws it.

   Sources (read Dec 12, 2026, the day after 1.0 launched):
   - Fubgun, "[1.0] Lightning Arrow Deadeye leveling Guide" on Mobalytics
     (updated Dec 11, 2026): gems, tree, gear and notes for lvl 1-14,
     15-27, 28-40, 40-52 and 53+. Those level ranges are the acts here.
   - GGG, Content Update 1.0.0 patch notes (pathofexile2.com/community/post/683)
   - PoE2DB gem pages (1.0 data): tiers, levels, Spirit, support effects
   - Path of Building PoE2 TreeData 1_0: the tree, the Ranger's 7/15/7 start
   Every gem and node below was checked against those. Where Fubgun's
   planner and the 1.0 data disagree, the guide follows the data and says so.
   ========================================================= */

window.POE_GUIDE = {
  id: "poe2-la-deadeye",
  game: "Path of Exile 2",
  patch: "1.0.0",
  checked: "December 13, 2026",
  title: "Lightning Arrow Deadeye",
  subtitle: "Ranger · Deadeye · Lightning Arrow and Lightning Rod",
  cls: "Ranger",
  baseAttr: { str: 7, dex: 15, int: 7 },     // Ranger start, from the 1.0 tree data
  portrait: "portrait-ranger",
  welcomeIcons: ["lightning-arrow", "class-deadeye", "item-bow"],

  summary: [
    "You shoot <b>Lightning Arrow</b>: when the arrow hits, it fires lightning beams that jump to nearby enemies. You clear packs with that one button from level 1.",
    "On bosses you plant 3–4 <b>Lightning Rods</b> around them. Lightning Arrow's beams can chain to the rods, and every rod a beam reaches lets off another lightning burst, so each shot hits the boss several times.",
    "<b>Electrocuting Arrow</b> and <b>Voltaic Mark</b> Electrocute a boss (it can't move or act for a moment), and when it happens Voltaic Mark gives you 30% of your damage as extra lightning for 10 seconds. The Deadeye's <b>Endless Munitions</b> adds an extra arrow to every shot.",
  ],

  verdict: {
    good: [
      "Strong from level 1: Lightning Arrow and Lightning Rod are both tier 1 gems",
      "1.0 made Lightning Arrow faster and nerfed nothing it relies on",
      "Ranged and kite-friendly: you shoot while walking with WASD",
      "Cheap: one good bow at item levels 16, 33 and 46 carries the campaign (each one unlocks a bigger flat damage roll)",
      "No crit needed in the campaign",
    ],
    bad: [
      "Bosses need a short setup (rods, then Electrocuting Arrow and Voltaic Mark)",
      "Several support gems only drop later (tier 3 from item level 33, tier 4 from 45, tier 5 from 55)",
      "Mostly evasion and life for defence: you have to keep moving",
      "1.0 removed flat elemental damage from quivers, so the quiver is a smaller upgrade than before",
    ],
  },

  /* what changed in 1.0 for this build: [kind, text]. All from the official patch notes. */
  changes: [
    ["buff", "<b>Lightning Arrow</b> attacks at 100% of base speed (was 90%)."],
    ["buff", "<b>Innervate</b> now gives 25% of damage as extra lightning for 5 s when you <i>shock or electrocute</i> an enemy (was: when you kill a shocked enemy)."],
    ["buff", "<b>Chain I / II</b>: the damage penalty no longer applies to the first hit, only to the chains."],
    ["buff", "<b>Electrocuting Arrow</b>: hits against enemies with an attached rod gain 20% of damage as extra lightning, by default."],
    ["buff", "<b>Exposure</b> now lowers elemental resistances by 30% (was 20%). That's Frost Bomb's job in Acts 1–2."],
    ["nerf", "<b>Rapid Attacks II</b> gives 20% increased attack speed (was 25%)."],
    ["buff", "<b>Cooldown Recovery I</b> gives 30% faster cooldown recovery (was 25%). It's Barrage's support from Act 3."],
    ["change", "<b>Wind Dancer</b>: its Gale Force no longer deals melee damage, whatever weapon you hold."],
    ["nerf", "<b>Quivers</b> can no longer roll flat fire, cold or lightning damage to attacks. Bow damage on quivers is now 41–45% at tier 1 (was 51–58%), and projectile speed rolls are lower."],
    ["change", "<b>Artillery Bow</b> attacks 1.15 times a second (was 1.1) and its implicit is now \"Bow Rain Skills fire 50% increased number of Projectiles\"."],
    ["change", "<b>Deadeye</b>: no balance changes, only a wording fix on Gathering Winds."],
  ],

  /* leveling, act by act. Fubgun's level ranges: 1-14, 15-27, 28-40, 40-52, 53+ */
  acts: [
    {
      id: "a1",
      name: "Act 1",
      levels: "Level 1 to 14",
      goal: "Kill everything with Lightning Arrow, use Lightning Rod on bosses, and pick up your first support gems from the mini-bosses that always drop them.",
      todo: [
        "Use <b>Lightning Arrow</b> from the start. Get <b>Lightning Rod</b> next, then <b>Frost Bomb</b>. Fubgun gets a level 1 skill gem from the chest at the <b>Mysterious Campsite</b> in Clearfell.",
        "Kill the <b>Devourer</b> (Mud Burrow, its quest gives an Uncut Support Gem) and <b>Areagne</b> (Witch Hut in the Grelwood; Fubgun says she drops one too) before the Rust King. Put <b>Innervate</b> then <b>Elemental Armament I</b> on Lightning Arrow, then <b>Concentrated Area</b> and a second Elemental Armament I on Lightning Rod.",
        "Take <b>Intelligence</b> on two attribute nodes so Frost Bomb keeps up, and Dexterity on the rest (the Passive Tree tab shows which).",
        "On bosses, move <b>Elemental Armament I</b> from Lightning Arrow to Lightning Rod if you're short on supports or Strength. Boss damage comes from the rods.",
        "Buy or keep rings and gloves with <b>flat damage to attacks</b> (cold, fire, lightning or physical). In Act 1 that's most of your damage. Boots with <b>movement speed</b> are a must.",
        "Get your first <b>30 Spirit</b>: in <b>Freythorn</b> clear the three ritual altars and kill <b>The King in the Mists</b>. Then turn on <b>Herald of Thunder</b> (30 Spirit, needs level 10) with Concentrated Area.",
        "Also worth it in Act 1: <b>Beira</b> (Clearfell, +10% cold resistance), <b>The Crowbell</b> (Hunting Grounds) and <b>Una's Lute</b> (Ogham Farmlands) for 2 weapon set points each, and <b>Candlemass</b> (Ogham Manor) for +20 life.",
        "At level 14 cut <b>Barrage</b> and <b>Electrocuting Arrow</b> (tier 5 gems).",
      ],
      gems: [
        ["Lightning Arrow", ["Innervate", "Elemental Armament I"], "Main skill, clears packs"],
        ["Lightning Rod", ["Concentrated Area", "Elemental Armament I"], "Boss damage: plant 3–4"],
        ["Frost Bomb", [], "Exposure on bosses"],
        ["Herald of Thunder", ["Concentrated Area"], "30 Spirit"],
        ["Barrage", [], "Burst: repeats your next Lightning Arrow"],
        ["Electrocuting Arrow", [], "Bosses only"],
        ["Bow Shot", ["Chain I"], "Your default attack. It holds Chain I for boss swaps"],
      ],
      boss: ["Lightning Rod|plant 3–4", "Frost Bomb", "Lightning Arrow|into the rods"],
      tip: "Fubgun's Act 1 boss order: Devourer (Mud Burrow, optional) › Beira (Clearfell) › Areagne (Grelwood) › Rust King (Red Vale). Don't skip The King in the Mists in Freythorn: without its 30 Spirit you can't run Herald of Thunder.",
    },
    {
      id: "a2",
      name: "Act 2",
      levels: "Level 15 to 27",
      goal: "Craft a Recurve Bow at level 16, take Point Blank at your first trial, and add Electrocuting Arrow with Voltaic Mark for bosses.",
      todo: [
        "At level 16 make a good <b>Recurve Bow</b> (item level 16 is where the next flat damage roll unlocks). It lasts until 33, so spend on it: Alchemy, Regal and Exalted Orbs until it has 6 mods. Save your runes for this bow.",
        "Do your first <b>Ascendancy trial</b> and pick <b>Deadeye</b>. Take <b>Projectile Speed</b> and <b>Point Blank</b>: on <i>Projectile Proximity Specialisation</i> pick Point Blank, not Far Shot (20% more hit damage up close).",
        "At level 22 add <b>Voltaic Mark</b> with <b>Prolonged Duration I</b>, and put <b>Rapid Attacks I</b> on Electrocuting Arrow. Both are for bosses and rares only.",
        "Add <b>Elemental Armament I</b> to Herald of Thunder.",
        "Drop <b>Frost Bomb</b> around the middle of Act 2. Its Exposure only works on enemies up to level 25 at gem level 3, 29 at level 4 and 32 at level 5, and you stop having the Intelligence to level it.",
        "Act 2 bonuses: <b>Kabala</b> (Keth) and the <b>Final Letter</b> (Deshar, give it to Shambrin) give 2 weapon set points each; the <b>Sisters of Garukhan</b> shrine (Spires of Deshar) gives +10% lightning resistance; the two relics on the altar in the <b>Valley of the Titans</b> give +1 charm slot.",
        "For bosses, swap <b>Chain I</b> (kept in Bow Shot) into Lightning Arrow in place of Elemental Armament I: the beams chain more times between the boss and your rods.",
      ],
      gems: [
        ["Lightning Arrow", ["Innervate", "Elemental Armament I"], "Main skill"],
        ["Lightning Rod", ["Concentrated Area", "Elemental Armament I"], "Boss damage"],
        ["Herald of Thunder", ["Elemental Armament I", "Concentrated Area"], "30 Spirit"],
        ["Barrage", [], "Burst. Cooldown Recovery I comes in Act 3"],
        ["Electrocuting Arrow", ["Rapid Attacks I"], "Bosses: attaches a rod that builds Electrocute"],
        ["Voltaic Mark", ["Prolonged Duration I"], "Bosses: lightning buff when they're electrocuted"],
        ["Bow Shot", ["Chain I"], "Holds Chain I for boss swaps"],
      ],
      boss: ["Lightning Rod|plant 3–4", "Electrocuting Arrow", "Voltaic Mark", "Barrage", "Lightning Arrow|into the rods"],
      tip: "Fubgun's planner puts Cooldown Recovery I on Barrage here, but it's a tier 3 support gem: it can't drop before item level 33 (Act 3).",
    },
    {
      id: "a3",
      name: "Act 3",
      levels: "Level 28 to 40",
      goal: "Take Endless Munitions at your second trial, upgrade your supports, and start using weapon set points: attack nodes on set 1, mark nodes on set 2.",
      todo: [
        "Do your second <b>Ascendancy trial</b> (the chaos trial in Act 3) and take <b>Endless Munitions</b>: skills fire an additional projectile. Fubgun calls it a massive damage increase.",
        "Upgrade to <b>Elemental Armament II</b> on Lightning Arrow, Lightning Rod and Herald of Thunder. Add <b>Deliberation</b> to Lightning Rod, <b>Elemental Focus</b> to Herald of Thunder and <b>Cooldown Recovery I</b> to Barrage. All three are tier 3 supports, like Knockback and Eternal Mark below: they only drop from item level 33, so add them once you're past it. Elemental Armament II is tier 2 (item level 16), so you can use it from Act 2 if you find it.",
        "Kill <b>Ignagduk, the Bog Witch</b> (Azak Bog) for your next <b>30 Spirit</b>, then turn on <b>Wind Dancer</b> with <b>Knockback</b> (tier 3, from item level 33; 60 Spirit in all). It stacks up evasion, and when you're hit it knocks enemies back.",
        "Your <b>weapon set points</b> go on the two sets from here. Campaign bosses and quests have been giving them 2 at a time since Act 1 (Crowbell, Una's Lute, Kabala, the Final Letter; now Mighty Silverfist and the Sacrificial Heart); until now Fubgun spends them like normal points. Set 1 takes attack nodes for your bow skills (<b>Primal Sundering</b>, <b>Exploit</b>, <b>Coming Calamity</b>); set 2 takes the mark nodes (<b>Marked Agility</b>, <b>Marked for Sickness</b>), and Voltaic Mark goes on weapon set 2. Fubgun refunds <b>Clean Shot</b> and its three Projectile Damage nodes, and moves Primal Sundering and a few attack nodes from your main points to set 1. Refunding costs gold; the Passive Tree tab lists what goes.",
        "At item level 33 make your next bow: a <b>Dualstring Bow</b> (needs level 28) or <b>Cultist Bow</b> (needs level 33). Item level 33 unlocks the next flat damage roll, up to 52 lightning. Check the bow is item level 33 before you craft (hold Alt).",
        "Around level 30–40, try a high-evasion <b>body armour</b>: one good piece can give about 40% chance to evade.",
        "Optional: <b>Ice-Tipped Arrows</b> (level 31) adds boss damage: your next 4 bow attacks hit with cold and ice fragments (12 s cooldown). Skip it if you have too many buttons.",
        "Act 3 bonuses: <b>Blackjaw</b> (Jiquani's Machinarium, +10% fire resistance), and the <b>Venom Draught</b> from Servi. That choice is permanent: Fubgun takes 25% increased Stun Threshold.",
      ],
      gems: [
        ["Lightning Arrow", ["Elemental Armament II", "Rapid Attacks I", "Innervate"], "Weapon set 1. Rapid Attacks II from item level 45"],
        ["Lightning Rod", ["Elemental Armament II", "Concentrated Area", "Deliberation"], "Weapon set 1. Deliberation from item level 33"],
        ["Herald of Thunder", ["Concentrated Area", "Elemental Armament II", "Elemental Focus"], "30 Spirit. Elemental Focus from item level 33"],
        ["Barrage", ["Cooldown Recovery I"], "Burst. Cooldown Recovery I from item level 33"],
        ["Wind Dancer", ["Knockback"], "30 Spirit. Knockback from item level 33"],
        ["Electrocuting Arrow", ["Rapid Attacks I"], "Weapon set 1, bosses"],
        ["Voltaic Mark", ["Eternal Mark", "Prolonged Duration I"], "Weapon set 2, bosses. Eternal Mark from item level 33"],
        ["Ice-Tipped Arrows", ["Magnified Area I"], "Optional, before boss fights"],
      ],
      boss: ["Lightning Rod|plant 3–4", "Ice-Tipped Arrows|optional", "Electrocuting Arrow", "Voltaic Mark", "Barrage", "Lightning Arrow|into the rods"],
      tip: "Fubgun's planner lists Rapid Attacks II here, but it's a tier 4 support gem (item level 45). Use Rapid Attacks I until Act 4.",
    },
    {
      id: "a4",
      name: "Act 4",
      levels: "Level 40 to 52",
      goal: "Get an Artillery Bow at level 45–46, add Fork and Rapid Attacks II, and finish the boss setup on Voltaic Mark.",
      todo: [
        "At level 45 make an <b>Artillery Bow</b> (craft it at item level 46, where the next flat damage roll unlocks). Same rule: make sure the base is good before you spend Exalted and Artificer's Orbs.",
        "Add <b>Fork</b> to Lightning Arrow, and swap to <b>Rapid Attacks II</b> on Lightning Arrow and Electrocuting Arrow (tier 4 gems drop from item level 45).",
        "Upgrade Voltaic Mark to <b>Prolonged Duration II</b> with <b>Eternal Mark</b>. Fubgun also lists <b>Charged Mark</b>, but it's tier 5: add it once item level 55 gems drop, in Act 5.",
        "On the tree, take <b>The Wild Cat</b>, <b>Agile Succession</b>, <b>Surging Currents</b> and <b>Imbibed Power</b>; on weapon set 1 <b>Blinding Strike</b>, and Maiming Strike moves there; on weapon set 2 <b>Frazzled</b>. Fubgun refunds <b>Exploit</b> here.",
        "In the <b>Halls of the Dead</b> each of the three tests offers +5 to an attribute or +5% to a resistance: take the resistances unless you're short on an attribute. Also: <b>Goddess of Justice</b> (Abandoned Prison) pick 30% increased Life Recovery from Flasks; the <b>Great White One</b> (Whakapanu Island) pick Kaom's Lesson; and the optional Act 4 bosses give more weapon set points.",
      ],
      gems: [
        ["Lightning Arrow", ["Rapid Attacks II", "Innervate", "Elemental Armament II", "Fork"], "Weapon set 1"],
        ["Lightning Rod", ["Concentrated Area", "Elemental Armament II", "Deliberation"], "Weapon set 1"],
        ["Herald of Thunder", ["Concentrated Area", "Elemental Focus", "Elemental Armament II"], "30 Spirit"],
        ["Wind Dancer", ["Knockback"], "30 Spirit"],
        ["Electrocuting Arrow", ["Rapid Attacks II"], "Weapon set 1, bosses"],
        ["Voltaic Mark", ["Prolonged Duration II", "Eternal Mark"], "Weapon set 2, bosses. Charged Mark from item level 55"],
        ["Barrage", ["Cooldown Recovery I"], "Burst"],
        ["Ice-Tipped Arrows", ["Magnified Area I"], "Optional, before boss fights"],
      ],
      boss: ["Lightning Rod|plant 3–4", "Ice-Tipped Arrows|optional", "Electrocuting Arrow", "Voltaic Mark", "Barrage", "Lightning Arrow|into the rods"],
    },
    {
      id: "a56",
      name: "Acts 5–6",
      levels: "Level 53 to the end of the campaign",
      unsure: "Fubgun's last step (level 53+) uses 24 weapon set points on each set, the most the whole campaign gives; his planner shows only 20 at that level. Take the last ones as you earn them.",
      goal: "Take Gathering Winds at your third trial, add Tornado Shot, put Charged Mark on Voltaic Mark, and cap your resistances before maps.",
      todo: [
        "Act 5 has your last <b>40 Spirit</b> (100 in all): kill every boss marked on the map. It isn't needed for this build, but an extra buff fits.",
        "Third <b>Ascendancy trial</b>: take <b>Skill Speed</b> and <b>Gathering Winds</b> (you gain Tailwind when you use a skill).",
        "Add <b>Tornado Shot</b> (level 41 gem) with <b>Prolonged Duration II</b>, <b>Overabundance II</b> and <b>Rapid Attacks II</b>. Arrows you fire into the tornado are sucked in and spat back out as a ring.",
        "Add <b>Charged Mark</b> to Voltaic Mark (tier 5, from item level 55). It makes Shocked Ground where you mark.",
        "Keep upgrading flasks at the vendor at levels 50 and 60, and keep a \"% of Recovery applied Instantly\" life flask.",
        "Get <b>Fire, Cold and Lightning resistance to 75%</b> before maps. Keep spare rings with other resistances to swap in for a boss that deals one element.",
      ],
      gems: [
        ["Lightning Arrow", ["Rapid Attacks II", "Innervate", "Elemental Armament II", "Fork"], "Weapon set 1"],
        ["Lightning Rod", ["Concentrated Area", "Elemental Armament II", "Deliberation"], "Weapon set 1"],
        ["Herald of Thunder", ["Concentrated Area", "Elemental Focus", "Elemental Armament II"], "30 Spirit"],
        ["Tornado Shot", ["Prolonged Duration II", "Overabundance II", "Rapid Attacks II"], "Weapon set 1"],
        ["Wind Dancer", ["Knockback"], "30 Spirit"],
        ["Electrocuting Arrow", ["Rapid Attacks II"], "Weapon set 1, bosses"],
        ["Voltaic Mark", ["Charged Mark", "Prolonged Duration II", "Eternal Mark"], "Weapon set 2, bosses"],
        ["Barrage", ["Cooldown Recovery I"], "Burst"],
        ["Ice-Tipped Arrows", ["Magnified Area I"], "Optional, before boss fights"],
      ],
      boss: ["Lightning Rod|plant 3–4", "Tornado Shot", "Electrocuting Arrow", "Voltaic Mark", "Barrage", "Lightning Arrow|into the rods"],
    },
  ],

  /* ascendancy: Fubgun's order */
  ascendancy: {
    name: "Deadeye",
    hint: "On the picture, the numbers show the order. <b>Projectile Proximity Specialisation</b> is a choice node: pick <b>Point Blank</b>.",
    order: [
      ["1st trial · Act 2", "Point Blank", "node-point-blank", "Projectiles deal 20% more hit damage in the first 3.5 m of their flight, falling to 0% at 7 m. You get it on Projectile Proximity Specialisation, after a Projectile Speed node. Stand fairly close."],
      ["2nd trial · Act 3", "Endless Munitions", "node-endless-munitions", "Skills fire an additional projectile. Fubgun calls it a massive damage increase."],
      ["3rd trial", "Gathering Winds", "node-gathering-winds", "Gain Tailwind on skill use. Tailwind makes you faster; you lose it when you're hit."],
    ],
    others: [
      ["Pathfinder", "class-pathfinder", "The Ranger's other Ascendancy: poison and flasks. 1.0 buffed Running Assault (40% less movement penalty) and Sustainable Practices. Not for this build."],
    ],
  },

  passives: [
    "Take whatever <b>attribute</b> a gem needs at the time; otherwise pick <b>Dexterity</b>. A Strength belt or an attribute amulet helps with requirements later.",
    "Early notables: <b>Honed Instincts</b>, <b>Clean Shot</b> and <b>Primal Sundering</b> in Act 1, then <b>Harness the Elements</b>, <b>Catalysis</b>, <b>Maiming Strike</b> and <b>Vile Wounds</b> in Act 2.",
    "<b>Weapon set points</b> (from Act 3): set 1 is for your bow skills, set 2 for <b>Voltaic Mark</b> and the mark notables. Using a set-2 skill swaps weapons for you.",
    "<b>Skip critical strike nodes.</b> Fubgun calls crit chance and crit damage dead stats in the campaign.",
    "Fubgun's planner also takes a <b>jewel socket</b> below Primal Sundering in Acts 2–3. In 1.0 it isn't connected to that path and he lists no jewel for it, so this guide leaves it out.",
  ],

  /* gear, in the order to spend currency on it */
  gear: [
    ["Bow", "By far your most important item. The best stat is a high roll of <b>% increased physical damage</b>; then flat fire, cold or lightning (flat physical if the bow has % physical); then attack speed; then +level of projectile skills. Three big bows: <b>Recurve Bow</b> at 16, <b>Dualstring</b> or <b>Cultist Bow</b> at item level 33, <b>Artillery Bow</b> at 45–46. Make each one a good one.", "item-bow"],
    ["Quiver", "Pick the one that gives the most damage on your skill page. Good mods: +1 to level of projectile skills, attack speed, increased bow damage. In 1.0 quivers can't roll flat elemental damage any more.", "item-quiver"],
    ["Boots", "Movement speed is a must. Check vendors every 1–2 levels and never swap to boots without it, even for a better rare.", "item-boots"],
    ["Gloves and rings", "Flat damage to attacks first (most important in Act 1), then attack speed (gloves only), life and resistances. Leech is a dead stat: it only works on physical damage and you deal lightning.", "item-ring"],
    ["Helmet, body, belt", "Life first, then resistances. A Strength belt helps with gem requirements. Evasion or evasion/energy shield bases are best, but high life matters more.", "item-body"],
    ["Amulet", "Rare in the campaign: you may only find 2–3. Attributes, life, resistances; Spirit lets you run another buff.", "item-amulet"],
    ["Flasks", "Buy a new life and mana flask whenever a better tier unlocks: levels 4, 10, 16, 23, 30, 40, 50 and 60. On the life flask, \"% of Recovery applied Instantly\" is the best mod.", "item-uncut"],
    ["Runes", "Save them for gear you won't replace soon and for the big bow upgrades at 16, 33 and 46. Life or resistance runes on armour; iron or elemental runes on the bow.", "item-rune"],
  ],

  /* boss fight, step by step, once you have everything (Act 3+) */
  rotationLead: "From Act 3, every boss:",
  rotation: [
    ["Lightning Rod|×3–4", "Plant the rods around where the boss stands before you start shooting. Place them before the fight if you can."],
    ["Ice-Tipped Arrows", "Optional. Your next 4 bow attacks convert their physical damage to cold and set off ice fragments on hit. Spending a Frenzy Charge skips its cooldown. Use it right before you start shooting Lightning Arrow."],
    ["Electrocuting Arrow", "Shoot the boss once. It attaches a rod: all lightning damage the boss takes now builds Electrocute, and your hits gain 20% extra lightning. The rod lasts up to 25 s and goes when the boss is electrocuted."],
    ["Voltaic Mark", "Mark the boss. When it's electrocuted, you gain 30% of damage as extra lightning for 10 s. Don't mark anything else while the buff is up: that removes it."],
    ["Barrage", "Your next Lightning Arrow repeats 2 more times (each repeat deals 50% less): a quick burst into the rods."],
    ["Lightning Arrow", "Keep shooting. Beams that reach a rod make it burst again. Keep 3–4 rods down."],
  ],

  clear: [
    "<b>Lightning Arrow</b> clears normal and magic packs by itself: aim at the middle of a pack and let the beams jump.",
    "<b>Herald of Thunder</b>: after you kill a shocked enemy, your next 2–3 attack hits also drop lightning bolts on everything around the target, so packs keep exploding.",
    "Plant a <b>Lightning Rod</b> next to rare monsters, then shoot them: the beams chain to the rod and it bursts again.",
  ],

  weaponSets: "Weapon set 1 holds your bow skills; <b>Voltaic Mark</b> lives on weapon set 2 so it gets the mark nodes on set 2. Pressing it swaps for you and you swap back to shoot. Fubgun doesn't say what to hold in set 2 (his readers asked too). Voltaic Mark's gem has no weapon requirement, so a spare bow there is fine.",

  /* permanent campaign bonuses (1.0 quest data on PoE2DB, locations from community 1.0 checklists).
     In 1.0 each one you earn fills a slot in the ring around the centre of your passive tree; "?" slots are ones you haven't found yet. */
  questsTitle: "Campaign bonuses (the ring around your tree's centre)",
  questsLead: "In 1.0 the slots around the big circle in the middle of your passive tree are your permanent campaign bonuses. Each fills in when you earn it; a \"?\" is one you haven't found yet. Type /passives in chat to see how many quest points you have.",
  quests: [
    ["Act 1 · Freythorn", "The King in the Mists (clear the 3 ritual altars to summon him): +30 Spirit. Needed for Herald of Thunder"],
    ["Act 1 · Clearfell", "Beira of the Rotten Pack: +10% Cold Resistance"],
    ["Act 1 · Hunting Grounds, Ogham Farmlands", "The Crowbell, and Una's Lute: 2 weapon set points each"],
    ["Act 1 · Ogham Manor", "Candlemass, the Living Rite: +20 maximum Life"],
    ["Act 2 · Keth, Deshar", "Kabala, Constrictor Queen, and the Final Letter (give it to Shambrin): 2 weapon set points each"],
    ["Act 2 · The Spires of Deshar", "Sisters of Garukhan shrine: +10% Lightning Resistance"],
    ["Act 2 · Valley of the Titans", "The two relics on the altar: +1 Charm Slot, plus 30% increased Charm Charges gained or 30% increased Charm Effect Duration (you can swap later at the altar)"],
    ["Act 3 · The Azak Bog", "Ignagduk, the Bog Witch: +30 Spirit. Needed for Wind Dancer"],
    ["Act 3 · Jungle Ruins, Aggorat", "Mighty Silverfist, and the Sacrificial Heart on the altar: 2 weapon set points each"],
    ["Act 3 · Jiquani's Machinarium", "Blackjaw, the Remnant: +10% Fire Resistance"],
    ["Act 3 · The Venom Crypts", "Venom Draught, permanent: 25% Stun Threshold (Fubgun's pick), 30% Elemental Ailment Threshold or 25% Mana Regeneration"],
    ["Act 4 · Halls of the Dead", "Tawhoa's, Tasalio's and Ngamahu's Tests: each +5% Lightning, Cold or Fire Resistance, or +5 Dexterity, Intelligence or Strength"],
    ["Act 4 · Whakapanu Island", "Great White One: Kaom's Lesson (30% increased Armour, Evasion and Energy Shield) or Rakiata's Lesson"],
    ["Act 4 · Abandoned Prison", "Goddess of Justice: 30% increased Life Recovery from Flasks (or Mana)"],
    ["Act 4 · optional bosses", "More weapon set points (Book of Specialisation, Tattoo of Hinekora, Mist-shrouded Tome)"],
    ["Act 5", "+40 Spirit (100 in all) and a Mysterious Vial: 5% increased maximum Life"],
  ],

  /* badge for each leveling step, in the same order as each act's todo list */
  stepTypes: {
    a1: ["gem", "gem", "tree", "tip", "gear", "gem", "tip", "gem"],
    a2: ["gear", "ascend", "gem", "gem", "gem", "tip", "tip"],
    a3: ["ascend", "gem", "gem", "tree", "gear", "gear", "gem", "tip"],
    a4: ["gear", "gem", "gem", "tree", "tip"],
    a56: ["tip", "ascend", "gem", "gem", "gear", "gear"],
  },

  /* the Gemcutting window: the Bow gems this build cuts, by tier (tiers from the 1.0 gem data).
     Not the whole Bow page: only this build's gems. */
  gemcut: {
    category: "Bow",
    partial: true,
    tiers: [
      [1, ["Lightning Arrow", "Lightning Rod"]],
      [5, ["Electrocuting Arrow", "Barrage"]],
      [9, ["Ice-Tipped Arrows"]],
      [11, ["Tornado Shot"]],
    ],
    elsewhere: "Herald of Thunder and Wind Dancer (tier 4) are in the Spirit gemcutting menu. Frost Bomb (tier 1) and Voltaic Mark (tier 7) don't need a bow: if they aren't on the Bow page, look on the other pages. 1.0 opens the Skills menu on the page for the weapon you hold. Bow Shot is your default attack and needs no gem.",
  },
  /* Spirit each persistent skill reserves (1.0 gem data) */
  spirit: { "Herald of Thunder": 30, "Wind Dancer": 30 },
  spiritText: {
    a1: "Herald of Thunder: 30 Spirit, from level 10.",
    a2: "Herald of Thunder: 30 Spirit.",
    a3: "Herald of Thunder 30 + Wind Dancer 30: 60 Spirit from Act 3 on.",
  },

  skillbar: {
    /* the game's bar: three mouse buttons, then Q E R T F. [key, skill, note]
       Laid out for WASD movement: left click is free, so Lightning Arrow, the skill you press most, goes there.
       "set 2" = the skill lives on weapon set 2; using it swaps weapons for you. */
    a1: { keys: [["LMB", "Lightning Arrow", ""], ["MMB", "Electrocuting Arrow", ""], ["RMB", "Lightning Rod", ""], ["Q", "Frost Bomb", ""], ["E", "Barrage", ""], ["R", null, ""], ["T", null, ""], ["F", null, ""]], buffs: ["Herald of Thunder"] },
    a2: { keys: [["LMB", "Lightning Arrow", ""], ["MMB", "Electrocuting Arrow", ""], ["RMB", "Lightning Rod", ""], ["Q", "Voltaic Mark", ""], ["E", "Barrage", ""], ["R", null, ""], ["T", null, ""], ["F", null, ""]], buffs: ["Herald of Thunder"] },
    a3: { keys: [["LMB", "Lightning Arrow", ""], ["MMB", "Electrocuting Arrow", ""], ["RMB", "Lightning Rod", ""], ["Q", "Voltaic Mark", "set 2"], ["E", "Barrage", ""], ["R", "Ice-Tipped Arrows", ""], ["T", null, ""], ["F", null, ""]], buffs: ["Herald of Thunder", "Wind Dancer"] },
    a4: { keys: [["LMB", "Lightning Arrow", ""], ["MMB", "Electrocuting Arrow", ""], ["RMB", "Lightning Rod", ""], ["Q", "Voltaic Mark", "set 2"], ["E", "Barrage", ""], ["R", "Ice-Tipped Arrows", ""], ["T", null, ""], ["F", null, ""]], buffs: ["Herald of Thunder", "Wind Dancer"] },
    a56: { keys: [["LMB", "Lightning Arrow", ""], ["MMB", "Electrocuting Arrow", ""], ["RMB", "Lightning Rod", ""], ["Q", "Voltaic Mark", "set 2"], ["E", "Barrage", ""], ["R", "Ice-Tipped Arrows", ""], ["T", "Tornado Shot", ""], ["F", null, ""]], buffs: ["Herald of Thunder", "Wind Dancer"] },
  },
  barNote: "The keys are a suggestion: Fubgun's guide doesn't fix them. This layout is for <b>WASD movement</b>: left click is free, so it gets Lightning Arrow, the skill you press most. Right click plants Lightning Rods. A skill with the green <b>II</b> badge lives on weapon set 2: pressing it swaps weapons for you. Bow Shot isn't on the bar: it's your default attack and only holds Chain I for boss swaps.",

  /* text the engine uses for this build */
  ui: {
    // weapon set II (the Gear tab's II tab), used from Act 3. Fubgun names no item for it; Voltaic Mark has no weapon
    // requirement in the 1.0 gem data, so any spare bow works.
    set2gear: {
      a1: { note: "Not used yet: in Fubgun's plan nothing goes on weapon set II until Act 3, when Voltaic Mark moves there." },
      a2: { note: "Not used yet: Voltaic Mark (level 22) stays on set I for now. It moves to set II in Act 3, with the mark passives." },
      all: { weapon: { base: "Any spare bow", icon: "Bow01", lvl: 1, note: "Voltaic Mark has no weapon requirement, so the bow here only has to exist. A Crude Bow (level 1, no attribute requirement) or the bow you replaced. Fubgun doesn't name one." },
        note: "<b>Voltaic Mark</b> lives on this set so it gets your set II mark passives. Pressing it swaps for you; swap back to shoot. Fubgun doesn't say what to hold here (his readers asked too)." },
    },
    set1: "Weapon set 1 points (bow skills)",
    set2: "Weapon set 2 points (Voltaic Mark, marks)",
    swap: "Swaps between <b>weapon set I</b> (your bow skills) and <b>weapon set II</b> (Voltaic Mark and the mark passives).",
    gearTip: "To compare two bows, equip each one and look at Lightning Arrow's damage on the skill page. Runes and quality add a lot, so count them.",
    changesLead: "From the official 1.0.0 patch notes, only what matters to a Lightning Arrow Deadeye.",
    sourcesLead: "1.0 came out on December 11, 2026. This guide was put together on December 12, from Fubgun's 1.0 leveling guide, checked against the 1.0 patch notes and gem data. Where the two disagreed, the guide follows the 1.0 data and says so on the step.",
    end: "That's the campaign. Fubgun has a separate endgame setup for Lightning Arrow on Mobalytics.",
    feat: { skills: "lightning-arrow", gear: "item-bow", gems: "innervate", combat: "lightning-rod" },
    type: { ascend: "class-deadeye", gear: "item-bow", tip: "node-deadeye" },
    // the bow and quiver Fubgun's planner leaves empty: what to aim for, per act
    weapon: {
      a1: { base: "Any bow", icon: "Bow02", note: "Use the bow with the highest damage you find. At level 16 you make your first real one." },
      a2: { base: "Recurve Bow", icon: "Bow04", lvl: 16, note: "Make it at level 16 and spend on it: Alchemy, Regal and Exalted Orbs until it has 6 mods. It lasts until 33." },
      a3: { base: "Dualstring Bow or Cultist Bow", icon: "Bow06", lvl: 33, note: "Dualstring Bow needs level 28, Cultist Bow level 33. Craft it at item level 33, which unlocks the next flat damage roll. Check the item level before crafting (hold Alt)." },
      a4: { base: "Artillery Bow", icon: "Bow09", lvl: 45, note: "Level 45 base; craft it at item level 46, which unlocks the next flat damage roll. Best stat: high % increased physical damage." },
    },
    offhand: { base: "Quiver", icon: "QuiverBroadhead", note: "Fubgun lists no quiver. Pick the one that gives the most damage on your skill page: +1 to projectile skills, attack speed, bow damage. 1.0 quivers can't roll flat elemental damage." },
  },

  /* game words, for the list at the bottom of the Overview tab */
  words: [
    ["Ascendancy", "Your class's specialisation. You unlock it at your first Ascendancy trial (Act 2) and get 2 points per trial. This build picks the Deadeye."],
    ["Attribute node", "A small passive that gives +5 to Strength, Dexterity or Intelligence: you pick one when you take it. Default to Dexterity."],
    ["Barrage", "A skill that readies your next bow attack to repeat 2 more times (more with Frenzy Charges). Each repeat deals 50% less damage."],
    ["Chaining", "Jumping from one enemy to the next. Lightning Arrow's beams chain; Lightning Rods count as something they can chain to."],
    ["Charm", "A flask-like item that triggers by itself, for example when you're frozen. Thawing Charm frees you from freeze."],
    ["Electrocute", "Like freeze: the enemy can't move or act for a moment. Lightning damage builds it up; Electrocuting Arrow's rod makes all lightning damage count."],
    ["Exposure", "A debuff that lowers an enemy's elemental resistances: 30% in 1.0. Frost Bomb applies it."],
    ["Flat damage", "Mods like \"Adds 1 to 16 Lightning Damage to Attacks\". It's added to every arrow, so it's huge early on."],
    ["Gemcutter's Prism", "Adds quality to a gem. Fubgun's order: Lightning Rod › Herald of Thunder › Voltaic Mark › Lightning Arrow."],
    ["Herald", "A Spirit buff that makes your kills set off extra damage. After you kill a shocked enemy, Herald of Thunder makes your next 2–3 attack hits drop lightning bolts around the target."],
    ["Item level", "How deep in the game an item dropped. It decides which mod tiers can roll, and which support gem tiers can drop (tier 3 from 33, tier 4 from 45, tier 5 from 55)."],
    ["Lesser Jeweller's Orb", "Adds a support gem socket to a skill. Fubgun's order: Lightning Rod › Lightning Arrow › Herald of Thunder."],
    ["Mark", "A debuff on one enemy. Voltaic Mark makes it easier to electrocute; when it is, you gain 30% of damage as extra lightning for 10 s."],
    ["Notable", "A larger passive with a name and a strong bonus, like Honed Instincts. The small nodes around it lead to it."],
    ["Persistent buff", "A skill that stays on and reserves Spirit instead of costing mana, like Herald of Thunder or Wind Dancer."],
    ["Quiver", "The bow's off-hand. In 1.0 it can't roll flat elemental damage; look for projectile skill levels, attack speed and bow damage."],
    ["Resistances", "Fire, Cold and Lightning resistance cut that damage. 75% is the cap: get there before maps."],
    ["Rune", "A small item you socket into gear for a bonus. Artificer's Orbs add sockets."],
    ["Shock", "A lightning ailment that makes the enemy take more damage. Herald of Thunder needs shocked kills."],
    ["Spirit", "Your budget for persistent buffs. The campaign gives 30 (The King in the Mists, Act 1), 30 more (Ignagduk, Act 3) and 40 in Act 5; amulets can add more. This build uses 30, then 60 from Act 3."],
    ["Support gem", "Links to one skill gem and changes it. Each skill has a limited number of support sockets; Lesser Jeweller's Orbs add more."],
    ["Tailwind", "A Deadeye buff that makes you faster. Gathering Winds gives it when you use a skill; you lose it when you're hit."],
    ["Uncut gem", "Drops as an Uncut Skill or Support Gem. Use it at the gem screen to turn it into the gem you choose, up to its tier."],
    ["Vendor regex", "A search line you paste into a vendor window to highlight useful items. Fubgun's guide has one for Act 1 and one for Act 2+."],
    ["Weapon set", "You carry two weapon sets. Each can have its own skills and its own weapon set passive points, which only count while that set is in your hands. Campaign bosses and quests give weapon set points 2 at a time."],
  ],

  sources: [
    ["1.0 guide", "[1.0] Lightning Arrow Deadeye leveling Guide by Fubgun (Mobalytics, updated Dec 11, 2026)", "https://mobalytics.gg/poe-2/builds/fubgun-deadeye-leveling", "The build: gems, passive tree and gear for each level range, boss rotation, ascendancy order, gear advice"],
    ["Official", "Path of Exile 2 Content Update 1.0.0 patch notes (Grinding Gear Games)", "https://pathofexile2.com/community/post/683", "Every 1.0 change on this page; checked against Fubgun's advice"],
    ["Gem data", "PoE2DB (1.0 gem data)", "https://poe2db.tw/us/Lightning_Arrow", "Gem tiers, level requirements, Spirit costs and support effects"],
    ["Tree data", "Path of Building (PoE2), TreeData 1_0", "https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/dev/src/TreeData/1_0", "The 1.0 passive tree: every node, its stats, icons and position; the Ranger's starting attributes"],
    ["Tier list", "PoE 2 1.0 League Starter Tier List (ConquestCapped)", "https://conquestcapped.com/guides/path-of-exile-2/starter-tier-list/", "Why this build: Deadeye bows rated A tier for 1.0"],
  ],
};
