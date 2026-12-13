/* =========================================================
   Path of Exile 2, patch 1.0: Charged Slash / Cyclone Master at Arms (Duelist)
   All guide content lives here; assets/js/poe.js draws it.

   Sources (read Dec 12, 2026, the day after 1.0 launched):
   - Ronarray, "[1.0] Trinity Cyclone / Charged Slash - Master At Arms Duelist Build" on Mobalytics
     (verified guide, updated Dec 12, 2026): gems, tree and gear for Lvl 1-23, 23-46 and 46-65, and his notes.
     Acts here: Lvl 1-23 = Acts 1-2, 23-46 = Acts 2-4, 46-65 = Acts 4-6.
   - ConquestCapped, "PoE 2 Duelist Leveling Guide (1.0)" (Dec 12): the same plan, used as a cross-check
   - GGG, Content Update 1.0.0 patch notes (pathofexile2.com/community/post/683)
   - PoE2DB (1.0 data): gem tiers, levels, attribute needs, weapons each skill needs; sword and item bases;
     Master at Arms nodes; quest rewards
   - Path of Building PoE2 TreeData 1_0: the tree, the Duelist's 11/11/7 start
   - poe.ninja 1.0 ladder (Dec 12): Master at Arms is the most played ascendancy (15%); Charged Slash 36%,
     Cyclone 34%, two-handed swords 79%
   Every gem and node below was checked against those. Where Ronarray's planner and the 1.0 data
   disagree, the guide follows the data and says so.
   ========================================================= */

window.POE_GUIDE = {
  id: "poe2-cyclone-maa",
  game: "Path of Exile 2",
  patch: "1.0.0",
  checked: "December 14, 2026",
  title: "Charged Slash / Cyclone Master at Arms",
  subtitle: "Duelist · Master at Arms · Charged Slash, then Cyclone and Worldcutter",
  cls: "Duelist",
  baseAttr: { str: 11, dex: 11, int: 7 },     // Duelist start, from the 1.0 tree data
  portrait: "portrait-duelist",
  welcomeIcons: ["charged-slash", "class-master-at-arms", "item-sword"],

  summary: [
    "You fight with a <b>two-handed sword</b>. Early on, hold <b>Bloodied Blade</b> to enter Ready Stance, then press <b>Charged Slash</b>: from the stance it becomes a spinning slash that fires chaining lightning. That combo carries the first half of the campaign.",
    "<b>Cyclone</b> (level 22) spins you through packs. Spinning over elemental ground (Shocked Ground from Blade Conduit or Wake of Destruction) adds 50% of its damage as that element. Ronarray: don't switch to it until you have Wake of Destruction; until then stay on Charged Slash.",
    "For bosses, from level 41: build Rage with Cyclone, turn it into Frenzy Charges with <b>Blood Rage</b>, then <b>Echoing Strikes</b> and a fully charged <b>Worldcutter</b>. The <b>Master at Arms</b> gives you a third weapon set and a free Weapon Mastery for each.",
  ],

  verdict: {
    good: [
      "The most played ascendancy on the 1.0 ladder (15%); Charged Slash and Cyclone are its two most used skills",
      "Big area damage with Charged Slash from level 1, no unique items needed",
      "Tanky: armour and evasion, Blood of the Arena leech, and +200 life from the Karui tradition",
      "Every sword skill it uses is new in 1.0",
    ],
    bad: [
      "Cyclone needs setup: Ronarray says it was weakened before launch and wants Wake of Destruction (unique boots) and a stance first. Without them, stay on Charged Slash",
      "Stances take practice: Ready Stance, Blood Stance and Parry are new to everyone",
      "Many buttons on bosses if you want the most damage; the lazy combos are shorter",
      "The source guide is a work in progress and changed on day one; readers asked for a clearer layout",
    ],
  },

  /* what changed in 1.0 for this build: [kind, text]. All from the official patch notes. */
  changes: [
    ["new", "The <b>Duelist</b> class and the <b>Master at Arms</b> Ascendancy are new in 1.0, with 140 new Duelist passives on the tree."],
    ["new", "New sword skills: Bloodied Blade, Charged Slash, Cyclone, Blade Conduit, Worldcutter, Echoing Strikes, Gladiator's Prowess, Engage, Sand Scour, plus the Intimidate warcry and Shroud."],
    ["new", "Over 20 <b>one-handed</b> and over 20 <b>two-handed sword</b> bases were added."],
    ["new", "<b>Blood Rage</b> is a new Spear skill, but it needs no spear: any weapon can use it."],
    ["new", "New supports: <b>Defensive Stance</b> and <b>Ancestral Advantage</b>."],
    ["change", "<b>Parry</b> now scales with gem level: 65–171% damage at gem levels 1–20 (was 65% at every level)."],
    ["change", "<b>Herald of Blood</b> now grants increased Magnitude of Bleeding (10–29% at gem levels 4–20) instead of a chance to Aggravate Bleeding, and no longer destroys the corpses it explodes."],
    ["change", "<b>Herald of Ash</b> now ignites as though dealing 30–49% of the overkill damage as fire (gem levels 4–20)."],
    ["buff", "<b>Tireless</b> now supports any skill that Empowers a number of skill uses (was only warcries)."],
    ["change", "<b>Chaos Attunement</b> no longer lowers non-chaos damage; it now adds 20% of damage as chaos (was 25%)."],
    ["nerf", "<b>Rapid Attacks II</b> gives 20% attack speed (was 25%), and <b>Rapid Attacks III</b> can no longer be obtained."],
  ],

  /* leveling, by Ronarray's level ranges */
  acts: [
    {
      id: "a1",
      name: "Acts 1–2",
      levels: "Level 1 to 23",
      goal: "Charged Slash from Ready Stance, a two-handed sword, and Manifold Master at your first trial.",
      todo: [
        "Your combo: <b>hold Bloodied Blade</b> to enter Ready Stance, then press <b>Charged Slash</b>. From Ready Stance it becomes a spinning slash that fires chaining lightning projectiles. Bloodied Blade builds Rage; Charged Slash does the damage, so upgrade Charged Slash first. Put <b>Rage I</b> on Bloodied Blade as early as you can (Ronarray).",
        "Use a <b>two-handed sword</b> (Ronarray: better than dual wielding). The first one is a Bastard Sword (level 5), then a Rippled Longsword at 16. Your first notables, Overwhelm and Armed to the Teeth, only reward two-handed weapons. Buy the sword with the highest physical damage you see.",
        "Put a <b>dagger and a Wooden Buckler</b> (level 5) on weapon set 2. The dagger gives you <b>Shroud</b> (a dash into Stealth) and the buckler gives <b>Parry</b>. Pressing either skill swaps weapons for you.",
        "At level 6 add <b>Intimidate</b> with <b>Tireless</b>. This warcry makes your next attacks trigger shockwaves, and you can use it without leaving Ready Stance.",
        "Get <b>30 Spirit</b> from <b>The King in the Mists</b> in Freythorn (clear the three ritual altars) and turn on <b>Herald of Ash</b>. Kills with big overkill explode and ignite the pack. It needs Strength (41 at gem level 7), so the tree takes Strength nodes first.",
        "Tree: get <b>Overwhelm</b> first (25% damage with two-handed weapons), then <b>Devastation</b> (Ronarray). He also wants Finality and Perpetual Motion here, but at level 23 you only have 27 points; they come in Acts 2–4.",
        "First <b>Ascendancy trial</b> (Act 2): when the game asks you to choose, pick <b>Master at Arms</b>, not Knight. Then take <b>Passive Points</b> (+1 point), then <b>Manifold Master</b>. It gives you a third weapon set and a free Weapon Mastery for each set. Pick <b>Determination</b> for weapon set 1 and <b>Pinpoint</b> for the dagger set (Ronarray).",
        "His Lvl 1-23 gem list also has <b>Sword Slash</b>, but that skill only comes from a one-handed sword. With a two-handed sword you don't have it, and you don't need it.",
        "Act 1 bonuses: <b>Beira</b> (Clearfell, +10% cold resistance), <b>The Crowbell</b> (Hunting Grounds) and <b>Una's Lute</b> (Ogham Farmlands) for 2 weapon set passive points each, and <b>Candlemass</b> (Ogham Manor) for +20 life.",
      ],
      gems: [
        ["Charged Slash", ["Rapid Attacks I", "Elemental Armament I", "Lightning Attunement"], "Your damage. Upgrade it first"],
        ["Bloodied Blade", ["Rage I", "Rapid Attacks I"], "Hold for Ready Stance; builds Rage"],
        ["Intimidate", ["Tireless"], "From level 6. Warcry: shockwaves"],
        ["Shroud", [], "Weapon set 2 (dagger). Dash into Stealth"],
        ["Parry", [], "Weapon set 2 (buckler). Not a gem"],
        ["Herald of Ash", [], "30 Spirit"],
      ],
      boss: ["Parry|weapon set 2", "Bloodied Blade|hold: Blood Stance", "Charged Slash|spin from the stance", "Intimidate|when it's ready"],
      tip: "Ronarray: \"Bloodied Blade is needed to generate Rage and allows you to enter the stance and Charged Slash is going to deal main damage so always upgrade Slash first.\"",
    },
    {
      id: "a2",
      name: "Acts 2–4",
      levels: "Level 23 to 46",
      goal: "Blood Stance, Blade Conduit at 31, Pit Fighter at your second trial, and Cyclone once you have Wake of Destruction.",
      todo: [
        "<b>Cyclone</b> unlocks at level 22 (tier 7). It needs a two-handed sword or two swords. Ronarray: don't switch to it until you have <b>Wake of Destruction</b> (unique boots, level 16; it needs 14 Strength and 14 Intelligence, and this tree only has 12 Intelligence by the end of Acts 2–4, so take a little Intelligence on gear), which drops Shocked Ground as you move. Until then, keep using Bloodied Blade and Charged Slash. If Cyclone feels weak, stay on Charged Slash for the whole campaign.",
        "Enter <b>Blood Stance</b> for more damage: <b>Parry</b> an enemy, then hold <b>Bloodied Blade</b>. It consumes the Parried debuff and puts you in Blood Stance. Then use your main skill. Ronarray's lazy version: hold Bloodied Blade for Ready Stance, Parry from there, then Bloodied Blade again.",
        "Look for <b>Hiltless</b> (unique Arced Blade, level 27). It keeps you Blood-Soaked, which Ronarray says gets you into Blood Stance without the Parry dance. Every attack costs 8% of your maximum life. If it's too expensive, use a rare: Arced Blade (27), <b>Flourished Longsword</b> (33, grants Parry itself) or Saw Blade (37).",
        "At level 31 add <b>Blade Conduit</b> (tier 9). It calls down a lightning nova and leaves <b>Shocked Ground</b>. Spin <b>Cyclone</b> over it right after, so Cyclone gains 50% of its damage as lightning.",
        "Second <b>Ascendancy trial</b> (Act 3): <b>Armour and Evasion</b>, then <b>Formative Years</b>, and pick <b>Pit Fighter</b>. It grants <b>Blood of the Arena</b>: 20% of your physical hit damage causes Blood Loss, and you leech life from it. Ronarray's 23-46 planner doesn't have this trial yet, but the Act 3 trial falls in this level range.",
        "Spirit: switch <b>Herald of Ash</b> for <b>Herald of Blood</b> (Magnified Area I). Enemies you kill with Blood Loss explode, and Blood of the Arena gives them Blood Loss. Kill <b>Ignagduk</b> (Azak Bog) for 30 more Spirit and add <b>Attrition</b>: more damage against rares and bosses the longer you fight them.",
        "Supports: <b>Defensive Stance</b> on Bloodied Blade, <b>Elemental Armament II</b> on Charged Slash, <b>Burgeon I</b> on Cyclone. Ronarray lists <b>Close Combat I</b> and <b>Ancestral Advantage</b> from level 23, but they're tier 3 and only drop from item level 33: add them then.",
        "Tree: <b>Perpetual Motion</b> (25% cheaper channelling, good for Cyclone's mana), <b>Ripping Blade</b>, <b>Spirit of Daresso</b> (sword skills from Ready Stance can be echoed) and <b>Battle Dance</b>. Weapon set points come out of your normal points; Ronarray puts every point on both sets, so they always count.",
        "From level 32: <b>Beira's Anguish</b> (unique charm). When you're ignited it creates Ignited Ground, which Cyclone can pick up for fire damage.",
        "Act 2–3 bonuses: <b>Kabala</b> (Keth) and the <b>Final Letter</b> (Deshar) for 2 weapon set passive points each; the <b>Sisters of Garukhan</b> shrine for +10% lightning resistance; the <b>Valley of the Titans</b> altar for +1 charm slot (Ronarray takes 30% charm charges); <b>Blackjaw</b> for +10% fire resistance; <b>Mighty Silverfist</b> and the <b>Sacrificial Heart</b> for 2 weapon set passive points each; Servi's <b>Venom Draught</b>: Ronarray takes 25% Stun Threshold.",
      ],
      gems: [
        ["Charged Slash", ["Lightning Attunement", "Elemental Armament II", "Rapid Attacks I"], "Main skill until you have Wake of Destruction"],
        ["Cyclone", ["Rapid Attacks I", "Burgeon I", "Close Combat I"], "From 22. Close Combat I from item level 33"],
        ["Bloodied Blade", ["Defensive Stance", "Rapid Attacks I", "Ancestral Advantage"], "Stances. Ancestral Advantage from item level 33"],
        ["Blade Conduit", ["Rapid Attacks I"], "From 31. Shocked Ground"],
        ["Intimidate", ["Tireless"], "Shockwaves"],
        ["Shroud", [], "Weapon set 2 (dagger)"],
        ["Parry", [], "Weapon set 2 (buckler)"],
        ["Herald of Blood", ["Magnified Area I"], "30 Spirit"],
        ["Attrition", [], "30 Spirit, after Ignagduk"],
      ],
      boss: ["Blade Conduit|from 31: Shocked Ground", "Parry", "Bloodied Blade|Blood Stance", "Cyclone|over the Shocked Ground, or Charged Slash"],
      tip: "Ronarray's planner puts Close Combat I and Ancestral Advantage at level 23. They're tier 3 supports, which only drop from item level 33, so this step adds them later.",
    },
    {
      id: "a3",
      name: "Acts 4–6",
      levels: "Level 46 to the end of the campaign (about 65)",
      unsure: "Ronarray says GGG weakened Cyclone before 1.0. He finished the campaign with it, but only with a stance setup. If your Cyclone isn't doing damage, he says to stay on Charged Slash. His guide was still changing on day one.",
      goal: "Worldcutter for bosses, Karui at your third trial, Blood Magic, and resistances capped before maps.",
      todo: [
        "At level 41 add <b>Worldcutter</b> (tier 11, two-handed swords only). Channel it to charge up to 3 stages, then release for a huge hit. Set it up with <b>Blood Rage</b> (tier 7, Charge Profusion I), which turns your Rage into Frenzy Charges, and <b>Echoing Strikes</b> (tier 9), which spends them to echo your next strike.",
        "Lazy clear (Ronarray): <b>Blade Conduit</b> › <b>Intimidate</b> › <b>Cyclone</b>. He says Cyclone keeps the warcry's bonus for the whole spin. Lazy boss: <b>Cyclone</b> for Rage › <b>Blood Rage</b> › <b>Echoing Strikes</b> › <b>Worldcutter</b>.",
        "Third <b>Ascendancy trial</b>: <b>Attack Damage</b>, then <b>Traditions of Combat</b>, and pick the <b>Karui</b>. Its Karui Artefacts node gives +200 maximum life, and attacks gain physical damage equal to 15% of their life cost.",
        "Tree: <b>Blood Magic</b> (keystone): you have no mana and skills cost life instead. Ronarray takes it to fix Cyclone's mana problems, and it pairs with the Karui life-cost bonus. Also <b>Battle Trance</b> (+8 maximum Rage), <b>Crushing Verdict</b>, <b>Tempered Defences</b> and <b>Finality</b>.",
        "Ronarray's 46-65 kit wears <b>Wake of Destruction</b>. If you have it, Cyclone becomes your clear skill: it spins over the Shocked Ground the boots leave.",
        "New tier 4 supports (from item level 45): <b>Ancestral Call I</b> on Cyclone, Worldcutter and Charged Slash; <b>Heavy Swing</b> on Worldcutter. Also <b>Chaos Attunement</b> on Worldcutter and <b>Living Lightning I</b> on Charged Slash.",
        "Optional, for the most damage: the third weapon set. Ronarray uses two <b>Greentusk</b> (unique one-handed swords) with <b>Engage</b>, which then applies Parried, so Bloodied Blade puts you in Blood Stance. Or two swords for <b>Gladiator's Prowess</b> (tier 9, needs two swords), which he uses to enter both stances.",
        "Act 4–6 bonuses: in the <b>Halls of the Dead</b>, take a resistance from each of the three tests (Ronarray); <b>Great White One</b>: Kaom's Lesson; <b>Goddess of Justice</b>: 30% life recovery from flasks; Act 5 gives the last <b>40 Spirit</b>. Get <b>Fire, Cold and Lightning resistance to 75%</b> before maps.",
        "Ronarray also lists \"Pillars: movement speed or global defence\". That's the Qimah boon from the Early Access interludes; the 1.0 quest data on PoE2DB doesn't have it in any act, so it isn't on this list.",
      ],
      gems: [
        ["Cyclone", ["Rapid Attacks I", "Burgeon I", "Ancestral Call I", "Close Combat I"], "Clear, with Wake of Destruction"],
        ["Worldcutter", ["Burgeon I", "Heavy Swing", "Ancestral Call I", "Chaos Attunement"], "From 41. Bosses. Two-handed swords only"],
        ["Charged Slash", ["Lightning Attunement", "Elemental Armament II", "Ancestral Call I", "Living Lightning I"], "Clear without Wake"],
        ["Blade Conduit", ["Rapid Attacks I"], "Shocked Ground"],
        ["Blood Rage", ["Charge Profusion I"], "Rage into Frenzy Charges"],
        ["Echoing Strikes", [], "Echo your next strike"],
        ["Intimidate", ["Tireless"], "Shockwaves"],
        ["Shroud", [], "Weapon set 2 (dagger)"],
        ["Parry", [], "Weapon set 2 (buckler)"],
        ["Gladiator's Prowess", ["Defensive Stance", "Rapid Attacks I", "Rage I", "Ancestral Advantage"], "Optional. Needs two swords (weapon set 3)"],
        ["Engage", ["Rapid Attacks I", "Rage I"], "Optional. Two Greentusk on weapon set 3"],
        ["Herald of Blood", ["Magnified Area I"], "30 Spirit"],
        ["Attrition", [], "30 Spirit"],
      ],
      boss: ["Blade Conduit", "Cyclone|for Rage", "Blood Rage|Frenzy Charges", "Echoing Strikes", "Intimidate", "Worldcutter|full channel"],
    },
  ],

  /* ascendancy: Ronarray's order */
  ascendancy: {
    name: "Master at Arms",
    hint: "On the picture, the numbers show the order. <b>Formative Years</b> is a choice node: pick <b>Pit Fighter</b>. <b>Weapon Mastery: Determination</b> is the free mastery Manifold Master gives weapon set 1.",
    order: [
      ["1st trial · Act 2", "Manifold Master", "node-manifold-master", "Gain a third weapon set and a free Weapon Mastery for each set; martial weapons have 20% reduced attribute requirements; 6 of your passive points become weapon set points. Take Passive Points (+1 point) on the way. Weapon set 1 gets Determination: Intimidate enemies on kill, and every 6 seconds your strikes are Vampirically Boosted."],
      ["2nd trial · Act 3", "Formative Years: Pit Fighter", "node-pit-fighter", "Grants Blood of the Arena: 20% of your physical hit damage causes Blood Loss, and you leech life from it. Take Armour and Evasion on the way."],
      ["3rd trial", "Traditions of Combat: Karui", "node-karui-artefacts", "Karui Artefacts: +200 maximum life, attacks gain physical damage equal to 15% of their life cost, and using a mana flask grants Guard. Take Attack Damage on the way."],
      ["4th trial (after the campaign)", "Defensive Styles", "node-defensive-styles", "Last, in the endgame. Its choices are Restraint, Abundance and Bait and Switch; Ronarray doesn't name one yet."],
    ],
    others: [
      ["Knight", "class-knight", "The Duelist's other Ascendancy: a Squire fights beside you and can repeat your skills. Not this build."],
    ],
  },

  passives: [
    "<b>Attributes.</b> Sword skills need Strength and Dexterity equally (24 each at gem level 7, 46 at gem level 12, 62 at gem level 15); Herald of Ash needs Strength only. Support gems also carry a +5 requirement in their colour, and since patch 0.3 a support you don't meet is switched off (the skill still works). The Duelist starts with only 7 Intelligence and this build uses blue supports (Burgeon, Magnified Area, Chaos Attunement, Living Lightning), so the tree takes a few Intelligence nodes; the rest go to Strength and Dexterity.",
    "Ronarray's planner shows more points than you have at those levels: 44 at level 23, 78 at 46, 96 at 65. You have about 27, 58 and 85 (level − 1, plus quest points, plus 1 from the Ascendancy). The Passive Tree tab trims each step to that, in his order (his priority notables first); what doesn't fit yet comes in the next step.",
    "First notables: <b>Overwhelm</b> (25% damage with two-handed weapons), <b>Devastation</b>, <b>Guts and Glory</b>, <b>Armed to the Teeth</b>. Then <b>Perpetual Motion</b> (channelling costs less), <b>Ripping Blade</b>, <b>Spirit of Daresso</b>, <b>Battle Dance</b>, <b>Colossal Weapon</b>. Last, <b>Blood Magic</b>, <b>Battle Trance</b>, <b>Crushing Verdict</b>, <b>Tempered Defences</b> and <b>Finality</b>.",
    "<b>Weapon set points</b>: the campaign quest books (The Crowbell, Una's Lute, Kabala and so on) give 24 Weapon Set Passive Skill Points, and Manifold Master turns 6 of your normal points into weapon set points. You can place them per weapon set or spend them like normal points. Ronarray puts every point on both sets, so the whole tree counts whatever you hold. That's what the Passive Tree tab shows.",
  ],

  /* gear, in the order to spend currency on it (Ronarray's stat priorities) */
  gear: [
    ["Two-handed sword", "Your damage. Highest physical DPS you can find. Mods: physical damage of any kind › +level of melee skills › attack speed › lightning or cold damage. Ronarray: early on, physical over elemental; if elemental, lightning. <b>Hiltless</b> (level 27) if you can get it.", "item-sword"],
    ["Boots", "Movement speed is a must, then life, then resistances. <b>Wake of Destruction</b> (unique, level 16, needs 14 Strength and 14 Intelligence: the Duelist starts with 7 Intelligence, so find a few on gear) if you plan to use Cyclone.", "item-boots"],
    ["Gloves and rings", "Physical damage to attacks first, then attack speed (gloves), life and resistances.", "item-ring"],
    ["Body, helmet", "Armour or armour/energy shield bases. Life on every piece, then resistances.", "item-body"],
    ["Belt", "A <b>Rawhide Belt</b>: its implicit is 30–40% increased life recovery from flasks. Then life and resistances.", "item-belt"],
    ["Amulet", "+level of melee skills, then Strength, Dexterity or Intelligence to fix your attributes, then life and resistances.", "item-amulet"],
    ["Weapon set 2", "Any dagger (Shroud) and a Wooden Buckler (Parry). Don't spend currency on them.", "item-dagger"],
    ["Flasks", "Buy a new life and mana flask whenever a better tier unlocks: levels 4, 10, 16, 23, 30, 40, 50 and 60. With Blood Magic you have no mana, so the mana flask only matters for the Karui Guard bonus.", "item-uncut"],
  ],

  /* boss fight, from Act 4 (Ronarray's max damage combo) */
  rotationLead: "From level 41, every boss (Ronarray's full combo; the lazy one skips Blade Conduit and Intimidate):",
  rotation: [
    ["Blade Conduit", "Lightning nova and Shocked Ground under the boss."],
    ["Cyclone", "Spin over the Shocked Ground to build Rage."],
    ["Blood Rage", "Turns your Rage into Frenzy Charges."],
    ["Echoing Strikes", "Spends the Frenzy Charges: your next strike gets one afterimage, plus one per charge, that repeat it."],
    ["Intimidate", "Warcry: Intimidates the boss and empowers your next attacks."],
    ["Worldcutter", "Channel all 3 stages, then release. The afterimages echo it."],
  ],

  clear: [
    "Before Cyclone: hold <b>Bloodied Blade</b>, then press <b>Charged Slash</b> for the spinning slash. Repeat. Kills with big overkill set off <b>Herald of Ash</b>.",
    "With Cyclone: <b>Blade Conduit</b> for Shocked Ground, <b>Intimidate</b>, then channel <b>Cyclone</b> through the pack. Wake of Destruction keeps Shocked Ground under you.",
    "<b>Shroud</b> (weapon set 2) is your dash. It resets when you kill something, if it has no uses left and you're out of Stealth.",
  ],

  weaponSets: "Weapon set 1: your <b>two-handed sword</b>, with every damage skill. Weapon set 2: a <b>dagger and a Wooden Buckler</b> for Shroud and Parry; pressing them swaps for you. Manifold Master (first trial) adds weapon set 3: Ronarray puts two Greentusk there for Engage, or two swords for Gladiator's Prowess.",

  /* permanent campaign bonuses (1.0 quest data on PoE2DB, locations from community 1.0 checklists). */
  questsTitle: "Campaign bonuses (the ring around your tree's centre)",
  questsLead: "In 1.0 the slots around the big circle in the middle of your passive tree are your permanent campaign bonuses. Each fills in when you earn it; a \"?\" is one you haven't found yet. Ronarray's picks are named.",
  quests: [
    ["Act 1 · Freythorn", "The King in the Mists (clear the 3 ritual altars to summon him): +30 Spirit. Needed for Herald of Ash"],
    ["Act 1 · Clearfell", "Beira of the Rotten Pack: +10% Cold Resistance"],
    ["Act 1 · Hunting Grounds, Ogham Farmlands", "The Crowbell, and Una's Lute: 2 weapon set passive points each"],
    ["Act 1 · Ogham Manor", "Candlemass, the Living Rite: +20 maximum Life"],
    ["Act 2 · Keth, Deshar", "Kabala, Constrictor Queen, and the Final Letter (give it to Shambrin): 2 weapon set passive points each"],
    ["Act 2 · The Spires of Deshar", "Sisters of Garukhan shrine: +10% Lightning Resistance"],
    ["Act 2 · Valley of the Titans", "The two relics on the altar: +1 Charm Slot, plus 30% increased Charm Charges gained (Ronarray's pick) or 30% increased Charm Effect Duration"],
    ["Act 3 · The Azak Bog", "Ignagduk, the Bog Witch: +30 Spirit. Needed for Attrition"],
    ["Act 3 · Jungle Ruins, Aggorat", "Mighty Silverfist, and the Sacrificial Heart on the altar: 2 weapon set passive points each"],
    ["Act 3 · Jiquani's Machinarium", "Blackjaw, the Remnant: +10% Fire Resistance"],
    ["Act 3 · The Venom Crypts", "Venom Draught, permanent: 25% Stun Threshold (Ronarray's pick), 30% Elemental Ailment Threshold or 25% Mana Regeneration"],
    ["Act 4 · Halls of the Dead", "Tawhoa's, Tasalio's and Ngamahu's Tests: each +5% Lightning, Cold or Fire Resistance (Ronarray's picks), or +5 to an attribute"],
    ["Act 4 · Whakapanu Island", "Great White One: Kaom's Lesson (30% increased Armour, Evasion and Energy Shield; Ronarray's pick) or Rakiata's Lesson"],
    ["Act 4 · Abandoned Prison", "Goddess of Justice: 30% increased Life Recovery from Flasks (Ronarray's pick) or Mana"],
    ["Act 4 · optional bosses", "More passive points (Book of Specialisation, Tattoo of Hinekora, Mist-shrouded Tome)"],
    ["Act 5", "+40 Spirit (100 in all) and a Mysterious Vial: 5% increased maximum Life"],
  ],

  /* badge for each leveling step, in the same order as each act's todo list */
  stepTypes: {
    a1: ["gem", "gear", "gear", "gem", "gem", "tree", "ascend", "tip", "tip"],
    a2: ["gem", "tip", "gear", "gem", "ascend", "gem", "gem", "tree", "gear", "tip"],
    a3: ["gem", "tip", "ascend", "tree", "gear", "gem", "gem", "tip", "tip"],
  },

  /* the Gemcutting window: the Sword gems this build cuts, by tier (tiers from the 1.0 gem data). */
  gemcut: {
    category: "Sword",
    partial: true,
    tiers: [
      [1, ["Bloodied Blade", "Charged Slash", "Engage"]],
      [7, ["Cyclone"]],
      [9, ["Blade Conduit", "Echoing Strikes", "Gladiator's Prowess"]],
      [11, ["Worldcutter"]],
    ],
    elsewhere: "Herald of Ash, Herald of Blood and Attrition (tier 4) are in the Spirit gemcutting menu. Shroud (tier 1) is on the Dagger page and Blood Rage (tier 7) on the Spear page. Intimidate (tier 3): if it isn't on the Sword page, look on the other pages. Parry comes from your buckler, Blood of the Arena from Pit Fighter: no gem needed.",
  },
  /* Spirit each persistent skill reserves (1.0 gem data); Blood of the Arena reserves none */
  spirit: { "Herald of Ash": 30, "Herald of Blood": 30, "Attrition": 30, "Blood of the Arena": 0 },
  spiritText: {
    a1: "Herald of Ash: 30 Spirit, once you've killed The King in the Mists in Freythorn.",
    a2: "Herald of Blood 30, then Attrition 30 after Ignagduk in the Azak Bog: 60 Spirit. Blood of the Arena (from Pit Fighter) reserves none.",
    a3: "Herald of Blood 30 + Attrition 30: 60 Spirit. Act 5 gives 40 more (100 in all) if you want another buff.",
  },

  skillbar: {
    /* the game's bar: three mouse buttons, then Q E R T F. [key, skill, note]
       WASD movement leaves left click free: the skill you press most goes there.
       "set 2" = the skill lives on weapon set 2 (dagger and buckler); using it swaps weapons for you. */
    a1: { keys: [["LMB", "Charged Slash", ""], ["MMB", null, ""], ["RMB", "Bloodied Blade", ""], ["Q", "Shroud", "set 2"], ["E", "Intimidate", ""], ["R", "Parry", "set 2"], ["T", null, ""], ["F", null, ""]], buffs: ["Herald of Ash"] },
    a2: { keys: [["LMB", "Charged Slash", ""], ["MMB", "Blade Conduit", ""], ["RMB", "Bloodied Blade", ""], ["Q", "Shroud", "set 2"], ["E", "Intimidate", ""], ["R", "Parry", "set 2"], ["T", "Cyclone", ""], ["F", null, ""]], buffs: ["Herald of Blood", "Attrition", "Blood of the Arena"] },
    a3: { keys: [["LMB", "Cyclone", ""], ["MMB", "Blade Conduit", ""], ["RMB", "Worldcutter", ""], ["Q", "Shroud", "set 2"], ["E", "Intimidate", ""], ["R", "Blood Rage", ""], ["T", "Echoing Strikes", ""], ["F", "Charged Slash", ""]], buffs: ["Herald of Blood", "Attrition", "Blood of the Arena"] },
  },
  barNote: "The keys are a suggestion: Ronarray's guide doesn't fix them. This layout is for <b>WASD movement</b>: left click is free, so it gets your main attack (Charged Slash, then Cyclone once you have Wake of Destruction); right click holds Bloodied Blade for the stance, later Worldcutter. In Acts 4–6 without Wake, swap Cyclone and Charged Slash. A skill with the green <b>II</b> badge lives on weapon set 2: pressing it swaps for you. The optional set 3 skills (Engage, Gladiator's Prowess) and Bloodied Blade go on the game's second bar, held with Ctrl.",

  /* text the engine uses for this build */
  ui: {
    set1: "Weapon set 1 points (sword)",
    set2: "Weapon set 2 points (dagger, buckler)",
    swap: "Swaps between <b>weapon set I</b> (your two-handed sword) and <b>weapon set II</b> (a dagger and a buckler for Shroud and Parry).",
    twoHand: "Two-handed swords use both hands",
    // weapon set II (the Gear tab's II tab): Ronarray's dagger set for Shroud and a buckler for Parry. Bases from PoE2DB 1.0.
    set2gear: {
      all: {
        weapon: { base: "Glass Shank (any dagger)", icon: "Dagger01", lvl: 1, note: "Any dagger. It's only there so you can use Shroud, so its damage doesn't matter. Glass Shank has no attribute requirement. Don't spend currency on it." },
        offhand: { base: "Wooden Buckler (any buckler)", icon: "Buckler02", lvl: 5, note: "Every buckler grants Parry. The Wooden Buckler needs level 5 and 10 Dexterity (the Duelist starts with 11)." },
        note: "A dagger for <b>Shroud</b> and a buckler for <b>Parry</b>. You don't swap by hand: pressing Shroud or Parry switches to this set for you. Manifold Master (first trial) gives this set the free <b>Pinpoint</b> mastery (Ronarray).",
      },
    },
    gearTip: "To compare two swords, equip each one and look at Charged Slash's (or Cyclone's) damage on the skill page. Runes and quality add a lot, so count them.",
    changesLead: "From the official 1.0.0 patch notes, only what matters to this Master at Arms.",
    sourcesLead: "1.0 came out on December 11, 2026. This guide was put together on December 12, from Ronarray's 1.0 Duelist guide, checked against the 1.0 patch notes and game data. Where they disagreed, the guide follows the 1.0 data and says so on the step.",
    end: "That's the campaign. Ronarray's guide has Early Endgame and Endgame setups (Trinity, elemental rings) for after it.",
    feat: { skills: "cyclone", gear: "item-sword", gems: "rage", combat: "worldcutter" },
    type: { ascend: "class-master-at-arms", gear: "item-sword", tip: "node-manifold-master" },
    // the two-handed sword to aim for in each act (his planner has no weapons)
    weapon: {
      a1: { base: "Bastard Sword, then Rippled Longsword", icon: "2HSword04", lvl: 16, note: "Bastard Sword from level 5, Rippled Longsword at 16. Highest physical damage you can find; the first notables only reward two-handed weapons." },
      a2: { base: "Hiltless, or a rare Flourished Longsword", icon: "Hiltless", lvl: 27, note: "Hiltless (unique Arced Blade, level 27) keeps you Blood-Soaked. Otherwise a rare Arced Blade (27), Flourished Longsword (33, grants Parry) or Saw Blade (37)." },
      a3: { base: "Arming Longsword or Claymore", icon: "2HSword09", lvl: 45, note: "Arming Longsword (45) or Claymore (51). Physical damage › +melee skills › attack speed. Worldcutter needs a two-handed sword." },
    },
  },

  /* game words, for the list at the bottom of the Overview tab */
  words: [
    ["Ascendancy", "Your class's specialisation. You unlock it at your first Ascendancy trial (Act 2) and get 2 points per trial. This build picks the Master at Arms."],
    ["Attribute node", "A small passive that gives +5 to Strength, Dexterity or Intelligence: you pick one when you take it."],
    ["Blood Loss", "A build-up on enemies from your physical hits (Blood of the Arena). Herald of Blood makes enemies killed with Blood Loss explode."],
    ["Blood Stance", "A stance you enter by holding Bloodied Blade after consuming Parried or spending a Frenzy Charge. Cyclone and Worldcutter used from it get extra effects."],
    ["Channelling", "Holding a skill down: Cyclone spins while held, Worldcutter charges while held."],
    ["Elemental Ground", "Shocked, Ignited or Chilled ground. Cyclone spinning over it takes on that element and gains 50% of its damage as it."],
    ["Empower", "A buff on your next attacks. Intimidate empowers your attacks to trigger shockwaves."],
    ["Flat damage", "Mods like \"Adds 1 to 4 Physical Damage\". Added to every hit, so it's huge early on."],
    ["Frenzy Charge", "A charge Blood Rage gives you from your Rage. Echoing Strikes spends them."],
    ["Item level", "How deep in the game an item dropped. It decides which mod tiers can roll and which support gem tiers can drop (tier 2 from 16, tier 3 from 33, tier 4 from 45)."],
    ["Parry", "Ready your buckler to block the next hit and hit back. The enemy becomes Parried: it takes much more attack damage for a short time. Bloodied Blade and Engage consume it."],
    ["Rage", "A resource your melee hits build (Rage I). Blood Rage turns it into Frenzy Charges."],
    ["Ready Stance", "Hold Bloodied Blade to ready your sword. Many sword skills get stronger from it; most skills end it, but warcries don't."],
    ["Resistances", "Fire, Cold and Lightning resistance cut that damage. 75% is the cap: get there before maps."],
    ["Spirit", "Your budget for persistent buffs. The campaign gives 30 (The King in the Mists, Act 1), 30 (Ignagduk, Act 3) and 40 in Act 5."],
    ["Strike", "A melee attack type. Cyclone, Worldcutter, Charged Slash and Bloodied Blade are strikes, which the Master at Arms boosts."],
    ["Support gem", "Links to one skill and changes it. You can't put two of the same kind on one skill."],
    ["Uncut gem", "Drops as an Uncut Skill or Support Gem. Use it at the gem screen to turn it into the gem you choose, up to its tier."],
    ["Warcry", "A shout with a cooldown. Intimidate is one; using it doesn't end Ready Stance."],
    ["Weapon Mastery", "A bonus Manifold Master gives each weapon set for free. Ronarray: Determination on weapon set 1, Pinpoint on the dagger set."],
    ["Weapon set", "You carry two weapon sets (three with Manifold Master), each with its own skills. Campaign quest books give weapon set passive points (24 in all); you can place them per set or spend them like normal points."],
  ],

  sources: [
    ["1.0 guide", "[1.0] Trinity Cyclone / Charged Slash - Master At Arms Duelist Build by Ronarray (Mobalytics, verified, updated Dec 12, 2026)", "https://mobalytics.gg/poe-2/builds/cyclone-duelist-build-leveling-starter", "The build: gems, tree and gear for each level range, combos, ascendancy order, gear priorities"],
    ["Cross-check", "PoE 2 Duelist Leveling Guide (1.0), ConquestCapped (Dec 12, 2026)", "https://conquestcapped.com/guides/path-of-exile-2/duelist-leveling/", "The same plan described act by act; the same ascendancy order"],
    ["Official", "Path of Exile 2 Content Update 1.0.0 patch notes (Grinding Gear Games)", "https://pathofexile2.com/community/post/683", "Every 1.0 change on this page"],
    ["Game data", "PoE2DB (1.0 data)", "https://poe2db.tw/us/Master_at_Arms", "Gem tiers, levels and attribute needs, which weapon each skill needs, sword and item bases, the Master at Arms nodes, quest rewards"],
    ["Tree data", "Path of Building (PoE2), TreeData 1_0", "https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/dev/src/TreeData/1_0", "The 1.0 passive tree: every node, its stats and position; the Duelist's starting attributes"],
    ["Ladder", "poe.ninja, Conquerors of Wraeclast builds (Dec 12, 2026)", "https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Master+at+Arms", "Why this build: Master at Arms is 15% of the 1.0 ladder; Charged Slash 36%, Cyclone 34%"],
    ["Official", "Path of Exile 2 Content Update 0.3.0 patch notes", "https://www.pathofexile.com/forum/view-thread/3826682", "Supports whose attribute requirement you don't meet are switched off, not the whole skill"],
    ["Mechanics", "Passive tree and weapon specialisation (Maxroll)", "https://maxroll.gg/poe2/resources/poe-2-passive-tree-and-dual-specialization", "The 24 weapon set passive points from quest books can be placed per weapon set or used as part of one tree"],
  ],
};
