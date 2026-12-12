/* =========================================================
   Path of Exile 2, patch 1.0: Grenade Mercenary (Tactician)
   All guide content lives here; assets/js/poe.js draws it.

   Sources (read Dec 12, 2026, the day after 1.0 launched):
   - GGG, Content Update 1.0.0 patch notes (pathofexile2.com/community/post/683)
   - p4wnyhof, "1.0 Grenade Mercenary" on Mobalytics (Dec 11, 2026,
     tested in Standard, Acts 1-4): the build's skeleton
   - aer0 / PoExile Witchhunter notes, Maxroll and Asmodeus (older patches):
     only for advice 1.0 didn't change (gearing, boots, rings)
   Anything not confirmed for 1.0 is marked with `unsure`.
   ========================================================= */

window.POE_GUIDE = {
  id: "poe2-grenade-merc",
  game: "Path of Exile 2",
  patch: "1.0.0",
  checked: "December 12, 2026",
  title: "Grenade Mercenary",
  subtitle: "Tactician · Explosive Grenade, Mortar Cannon and Supporting Fire",

  summary: [
    "You fire grenades from a crossbow and they explode a moment later. In 1.0 every grenade spends one cooldown use, so the build is about <b>refilling uses faster</b> (Cooldown Recovery, extra-use nodes) and hitting harder per grenade. Later two <b>Mortar Cannon</b> totems lob grenades for you.",
    "The Tactician's <b>Supporting Fire</b> calls in an artillery squad that burns the screen while you keep walking. On bosses you lay down <b>War Banner</b> and <b>Oil Grenade</b>, then empty every grenade you have.",
    "Grenades don't need critical hits, so 1.0's crit nerfs don't hurt this build. Damage comes from flat damage on your crossbow, rings and gloves.",
  ],

  verdict: {
    good: [
      "Big area damage from Act 1, and it only gets bigger",
      "Supporting Fire clears whole screens while you keep moving",
      "No crit needed, so 1.0's crit changes don't touch it",
      "1.0 reloads crossbow ammo in the background, so swapping weapon sets feels smooth",
    ],
    bad: [
      "Grenades explode after a short fuse, so you have to aim where enemies will be",
      "Your crossbow is most of your damage. A bad one at level 33 holds you back",
      "You need to learn weapon set swaps and weapon set passive points",
      "1.0 made each grenade use up a cooldown charge, so grenade spam is weaker than in early access",
    ],
  },

  /* what changed in 1.0 for this build: [kind, text] */
  changes: [
    ["nerf", "<b>Each grenade you fire now uses one cooldown charge.</b> Extra grenades (Multishot, Bombard Crossbow) come out as a quick barrage instead of all at once. More cooldown charges and Cooldown Recovery are now worth a lot."],
    ["nerf", "<b>Multishot no longer adds grenades.</b> Tested in game: Explosive Grenade with Multishot fired 3 grenades and spent all 3 cooldown uses on one click. You get the same number of grenades per fight, each 25–35% weaker. This guide drops it from hand-fired grenades."],
    ["buff", "<b>Explosive Grenade</b> and <b>Cluster Grenade</b> build up 5 heat per shot (was 15), so you can fire more before overheating."],
    ["buff", "<b>Gas Grenade</b>: 1.8 m radius at every level, up to <b>6 cooldown charges</b> at gem level 20 (was 3), bigger and faster clouds, and more damage (explosion 261–735%, cloud 232–779%)."],
    ["change", "<b>Gas clouds</b> now put one Necrotic Poison on an enemy for as long as it stands in the cloud, instead of stacking new poisons."],
    ["change", "<b>Mortar Cannon</b>: its cooldown is now the cooldown of the grenade socketed in it. Lasts 12 s (was 8), costs 50% less to place, makes its grenades cost 50% less mana, and has 35% less life. The default limit is really 1 now (a bug allowed 2)."],
    ["change", "<b>Explosive Shot</b> no longer ignites. It now explodes when it hits an <i>ignited</i> enemy, dealing part of the ignite's damage around it."],
    ["buff", "<b>Crossbow ammo reloads in the background</b> while you use another ammo skill, and ammo skills pay their cost when you shoot (was on reload)."],
    ["buff", "<b>Long Fuse I and II</b> grenades can now be detonated early (for example with Explosive Shot) and still get the bonus."],
    ["buff", "<b>Exposure</b> now lowers resistances by 30% (was 20%), and <b>Potent Exposure</b> gives 30% more effect (was 20%). Oil Grenade and Frost Bomb hit harder."],
    ["buff", "<b>Cooldown Recovery I / II</b> supports give 30% / 40% faster cooldowns (was 25% / 30%)."],
    ["change", "<b>Tactician</b>: Whoever Pays Best now lets skills store double their maximum Glory. Any number of banners is now normal for everyone."],
    ["change", "<b>Banners</b>: one of each type, cost 100 Glory (was 200), last 10 s, build half as much Glory per hit, and 50% less from unique monsters."],
    ["change", "<b>Mirage Archer is now called Projected Mirage</b> and gives 20% reservation efficiency (was 40%)."],
    ["nerf", "<b>Brutality I / II</b> now give 25% / 30% of damage as extra physical but <b>50% less elemental damage</b> (before: more physical, no elemental). Check that it still helps Supporting Fire before you link it."],
    ["change", "<b>Bombard Crossbow</b> attacks 1.55 times a second (was 1.65). Two-handed weapons, crossbows included, now deal about 1.3× a one-hander (was 1.4×)."],
    ["new", "<b>Trarthan Ingenuity</b> (new keystone south-east of the Mercenary start): use grenades with <i>any</i> main-hand martial weapon, but every grenade costs 10 mana flask charges."],
    ["new", "<b>Crossbow implicits</b>: Construct, Bleak and Desolate Crossbows now roll 15–25% increased Cooldown Recovery Rate. The Trarthan Cannon also gets 25–35% increased Cooldown Recovery Rate for grenades. Older items keep their old implicit."],
    ["new", "GGG says there are new ways to invest in cooldowns and a <b>new reservation skill that recovers grenade cooldowns</b>. The patch notes don't name it, so watch for it in the gem list."],
    ["nerf", "<b>Witchhunter's Sorcery Ward</b> now absorbs at most 5,000 elemental damage (was 32,000)."],
  ],

  /* leveling, act by act. Each act: goal, gems (skill + supports), todo (ticked off and saved) */
  acts: [
    {
      id: "a1",
      name: "Act 1",
      levels: "Level 1 to about 15",
      goal: "Shoot bolts until you have grenades, then switch to Explosive Grenade and Gas Grenade as soon as you can.",
      todo: [
        "Put <b>Permafrost Bolts</b> on weapon set 1 and <b>Fragmentation Rounds</b> on weapon set 2. Freeze, swap, shoot: frozen enemies take big damage from Fragmentation Rounds.",
        "Make <b>Explosive Grenade</b> and <b>Gas Grenade</b> from Uncut Skill Gems as soon as you have them.",
        "Link <b>Elemental Armament I</b> and <b>Fire Attunement</b> to your grenades. <b>Not Multishot</b>: in 1.0 each extra grenade spends a cooldown use, so it only empties your uses faster.",
        "Add <b>Flash Grenade</b>. It explodes on impact, so use it to kill things while you keep walking.",
        "Put <b>two attribute points into Intelligence</b> (the Passive Tree tab shows which) so you can use <b>Frost Bomb</b>. It applies Exposure on bosses.",
        "Use <b>War Banner</b> instead of Herald of Ash. It fills with Glory while you hit enemies. Save it for bosses.",
        "On the tree, take projectile and grenade nodes first.",
      ],
      gems: [
        ["Explosive Grenade", ["Elemental Armament I", "Fire Attunement"], "Main damage"],
        ["Gas Grenade", ["Fire Attunement", "Elemental Armament I"], "Boss damage"],
        ["Flash Grenade", ["Elemental Armament I", "Fire Attunement"], "Clear while moving"],
        ["Frost Bomb", [], "Exposure on bosses"],
        ["War Banner", ["Prolonged Duration I"], "30 Spirit"],
        ["Permafrost Bolts", [], "Weapon set 1, early"],
        ["Fragmentation Rounds", [], "Weapon set 2, early"],
      ],
      boss: ["Frost Bomb", "War Banner", "Gas Grenade", "Explosive Grenade|until it's dead"],
      tip: "Flash Grenade stuns, and a boss that's being stunned can't be frozen. If you want the freeze, don't throw Flash Grenade at the boss.",
    },
    {
      id: "a2",
      name: "Act 2",
      levels: "About 15 to 30",
      goal: "Do your first Ascendancy trial and pick Tactician for Supporting Fire. Add Explosive Shot on weapon set 2 to blow up grenades right away.",
      todo: [
        "Do your first <b>Ascendancy trial</b> and pick <b>Tactician</b>. Your two points go to <b>Supporting Fire</b> (the node is called Unleash Hell!) and the small node on the way to it.",
        "Link Supporting Fire with <b>Bidding I</b> and <b>Brutality II</b>. In 1.0, Brutality II makes elemental damage 50% lower, so check the skill's damage with and without it.",
        "Put <b>Explosive Shot</b> on weapon set 2 with <b>Double Barrel I</b> and <b>Rapid Attacks I</b>. It replaces Fragmentation Rounds; drop Permafrost Bolts too. Use it to blow up your grenades instead of waiting for the fuse.",
        "Upgrade Explosive Grenade to <b>Elemental Armament II</b> when you find one (Uncut Support Gems from about level 16).",
        "Supporting Fire: press it, wait until the arrow lands, then keep moving. You can't dodge roll while you call it in.",
      ],
      gems: [
        ["Supporting Fire", ["Bidding I", "Brutality II"], "Tactician skill, clears the screen"],
        ["Explosive Grenade", ["Elemental Armament II", "Fire Attunement"], "Main damage"],
        ["Gas Grenade", ["Fire Attunement", "Elemental Armament I"], "Boss damage"],
        ["Flash Grenade", ["Elemental Armament I", "Fire Attunement"], "Clear while moving"],
        ["Explosive Shot", ["Double Barrel I", "Rapid Attacks I"], "Weapon set 2, detonator"],
        ["Frost Bomb", [], "Exposure on bosses, until Oil Grenade"],
        ["War Banner", ["Prolonged Duration I"], "30 Spirit"],
      ],
      boss: ["Frost Bomb", "War Banner", "Supporting Fire", "Gas Grenade", "Explosive Grenade", "Explosive Shot|to blow them up"],
    },
    {
      id: "a3",
      name: "Act 3",
      levels: "About 30 to 40",
      goal: "Add Oil Grenade for Exposure and Projected Mirage to throw grenades with you. Get a good Bombard Crossbow at level 33–36.",
      todo: [
        "Make <b>Oil Grenade</b> with <b>Potent Exposure</b> and <b>Prolonged Duration II</b>. It replaces Frost Bomb for Exposure.",
        "At your second trial, take the Tactician node that gives <b>50% less reservation</b> for persistent buffs (<b>A Solid Plan</b>). That frees Spirit for <b>Time of Need</b>.",
        "Add <b>Projected Mirage</b> (called Mirage Archer before 1.0) with Explosive Grenade in it. A copy of you throws grenades too.",
        "Link <b>Deliberation</b> to Gas Grenade, and <b>Cooldown Recovery I</b> and Deliberation to Explosive Grenade (in place of Fire Attunement). 30% faster cooldowns is about 30% more grenades. Deliberation slows you while firing, so keep it off Flash Grenade.",
        "At <b>level 33–36, get a Bombard Crossbow</b>. Craft one or buy one with lots of flat damage. You'll use it for a long time.",
      ],
      gems: [
        ["Explosive Grenade", ["Elemental Armament II", "Cooldown Recovery I", "Deliberation"], "Main damage"],
        ["Gas Grenade", ["Fire Attunement", "Elemental Armament I", "Deliberation"], "Boss damage"],
        ["Oil Grenade", ["Potent Exposure", "Prolonged Duration II"], "Exposure"],
        ["Supporting Fire", ["Bidding I", "Brutality II"], "Clear"],
        ["Flash Grenade", ["Elemental Armament I", "Fire Attunement"], "Clear while moving"],
        ["Explosive Shot", ["Double Barrel I", "Rapid Attacks I"], "Weapon set 2"],
        ["Projected Mirage", ["Explosive Grenade", "Elemental Armament I"], "60 Spirit"],
        ["War Banner", ["Prolonged Duration I"], "30 Spirit"],
        ["Time of Need", [], "30 Spirit"],
      ],
      boss: ["War Banner", "Oil Grenade", "Supporting Fire", "Gas Grenade", "Explosive Grenade|until it's dead"],
    },
    {
      id: "a4",
      name: "Act 4",
      levels: "About 40 to 50",
      goal: "Place two Mortar Cannons that throw Explosive Grenades for you. The 1.0 guide reaches about 4,500 damage per grenade by the end of Act 4.",
      todo: [
        "Make <b>Mortar Cannon</b> and socket <b>Explosive Grenade</b>, <b>Multishot I</b> and <b>Elemental Armament I</b> into it. The 1.0 rule names grenades fired <i>from the crossbow</i>, so Multishot may still pay off in the cannon: watch whether its volleys come every cooldown. If not, swap Multishot for Cooldown Recovery I.",
        "Move your <b>weapon set 2 passive points</b> into <b>+1 maximum Ballista Totem</b> so you can place two Mortar Cannons.",
        "Swap Cooldown Recovery I for <b>Cooldown Recovery II</b> (40%) on your main Explosive Grenade. Skip <b>Payload</b>: its 70% slower cooldown costs more grenades than its 50% second blast gives back.",
        "Swap Supporting Fire to <b>Bidding II</b>, <b>Brutality II</b> and <b>Hulking Minions</b>.",
        "Upgrade Projected Mirage to <b>Elemental Armament II</b>.",
        "<b>Remove Gas Grenade.</b> The Mortar Cannons do its job now.",
      ],
      gems: [
        ["Explosive Grenade", ["Elemental Armament II", "Cooldown Recovery II", "Deliberation"], "Main damage"],
        ["Mortar Cannon", ["Explosive Grenade", "Multishot I", "Elemental Armament I"], "Place two"],
        ["Supporting Fire", ["Bidding II", "Brutality II", "Hulking Minions"], "Clear"],
        ["Oil Grenade", ["Potent Exposure", "Prolonged Duration II"], "Exposure"],
        ["Flash Grenade", ["Elemental Armament I", "Fire Attunement"], "Clear while moving"],
        ["Explosive Shot", ["Double Barrel I", "Rapid Attacks I"], "Weapon set 2"],
        ["Projected Mirage", ["Explosive Grenade", "Elemental Armament II"], "60 Spirit"],
        ["War Banner", ["Prolonged Duration I"], "30 Spirit"],
        ["Time of Need", [], "30 Spirit"],
      ],
      boss: ["War Banner", "Oil Grenade", "Mortar Cannon|×2", "Supporting Fire", "Explosive Grenade|until it's dead"],
    },
    {
      id: "a56",
      name: "Acts 5–6",
      levels: "About 50 to the end of the campaign",
      unsure: "Acts 5 and 6 are new in 1.0 and no grenade guide has covered them yet (the 1.0 guide says they're coming). These are general rules, not a tested route.",
      goal: "Keep the Act 4 setup and upgrade it: more cooldown charges, a better crossbow, capped resistances before maps.",
      todo: [
        "Keep levelling your gems. Gas Grenade (if you bring it back for bosses) gains cooldown charges up to gem level 20.",
        "Take <b>every grenade cooldown charge node</b> you can reach. In 1.0 each grenade uses one charge, so more charges means more grenades.",
        "Put <b>Cooldown Recovery</b> on any other grenade you lean on, and look for crossbows with increased Cooldown Recovery Rate (Construct, Bleak and Desolate bases roll it in 1.0).",
        "Look at newer crossbow bases. The 1.0 guide says to keep your Bombard until a better base around level 54; older guides say Cannonade (about 59) and Siege (about 78). Use whichever does more damage on your skill page.",
        "Get <b>Fire, Cold and Lightning resistance to 75%</b> before you start maps.",
        "Watch for the <b>new reservation skill that recovers grenade cooldowns</b>. GGG mentions it in the patch notes but doesn't name it.",
      ],
      gems: [],
      boss: ["War Banner", "Oil Grenade", "Mortar Cannon|×2", "Supporting Fire", "Explosive Grenade|until it's dead"],
    },
  ],

  /* ascendancy: the Tactician nodes the 1.0 guide names, in order */
  ascendancy: {
    name: "Tactician",
    order: [
      ["1st trial · Act 2", "Supporting Fire", "supporting-fire", "Calls in an artillery squad that fires at the area you mark. It's a minion skill, so +minion gem levels and minion damage make it stronger."],
      ["2nd trial · Act 3", "50% less reservation for persistent buffs", "node-tactician-spirit", "Halves the Spirit War Banner and friends cost, so you can run Time of Need too."],
      ["Later", "Your choice", "node-tactician", "The 1.0 guide stops at Act 4. Whoever Pays Best now stores double Glory, which helps if you lean on banners."],
    ],
    others: [
      ["Witchhunter", "class-witchhunter", "The 1.0 guide's endgame option: Fragmentation Rounds with Frost Burst, where every fragment can trigger the Witchhunter node. Sorcery Ward was cut to 5,000 in 1.0. PoExile rates the older Oil Grenade Witchhunter plan as weaker in 1.0."],
      ["Gemling Legionnaire", "class-gemling", "Start as Tactician and switch after your third trial if you want. Gemling's skill quality bonuses (Advanced Thaumaturgy) were changed in 1.0, and many got weaker."],
    ],
  },

  passives: [
    "Take <b>projectile and grenade nodes first</b>, then the <b>grenade cooldown charge nodes</b> as soon as you can. A second grenade charge is one of the biggest upgrades in 1.0.",
    "Put <b>two early attribute points into Intelligence</b> for Frost Bomb. It's worth the detour, and Oil Grenade takes over its job in Act 3.",
    "<b>Weapon set points</b>: grenade nodes on weapon set 1; Explosive Shot and ballista nodes on weapon set 2. In Act 4 move the set 2 points into <b>+1 maximum Ballista Totem</b> for a second Mortar Cannon.",
    "<b>Skip crit nodes.</b> Grenades don't need crit, and 1.0 removed almost all crit chance from the tree anyway.",
    "The 1.0 guide takes <b>Grenadier</b> and <b>Cluster Bombs</b> in Act 2 and <b>Repeating Explosives</b> in Act 3. <b>Volatile Catalyst</b> and <b>Adrenaline Rush</b>, which older guides took, are still in the 1.0 tree but this route skips them.",
    "<b>Trarthan Ingenuity</b> (new keystone south-east of the Mercenary start) lets you throw grenades with any martial weapon, at 10 mana flask charges per grenade. This build keeps its crossbow, so skip it.",
  ],

  /* gear, in the order to spend currency on it */
  gear: [
    ["Crossbow", "Your most important item by far. Every grenade carries its flat damage, and grenades are limited by cooldown uses, so damage per grenade is what counts. Want: flat physical or flat elemental damage, % physical damage, and the extra grenade. Get a <b>Bombard Crossbow</b> at 33–36 and make it a good one; its extra grenade likely spends a use too, so judge it by flat damage. Increased Cooldown Recovery Rate on a crossbow is worth a lot in 1.0. Spend Exalted Orbs here first.", "item-crossbow"],
    ["Rings", "Flat damage to attacks, mana leech and resistances. Use Transmutation and Augmentation Orbs on every ring you find.", "item-ring"],
    ["Gloves", "Flat damage to attacks, attack speed, leech, life and resistances.", "item-gloves"],
    ["Boots", "Movement speed first. Higher tiers need a higher item level: 10% (any), 15% (ilvl 15), 20% (ilvl 30), 25% (ilvl 50), 30% (ilvl 70), 35% (ilvl 82). Then life and resistances.", "item-boots"],
    ["Body armour and amulet", "Life and resistances. Extra Spirit here lets you run more buffs.", "item-body"],
    ["Everything else", "Life and resistances on armour/evasion bases. Get <b>Fire, Cold and Lightning resistance to 75%</b> before maps.", "item-helmet"],
    ["Runes", "Flat elemental damage runes in an elemental crossbow; physical damage runes in a physical one. Salvage socketed and quality items for Artificer's Orbs and Blacksmith's Whetstones.", "item-rune"],
  ],

  /* boss fight, step by step, once you have everything (Act 4+) */
  rotation: [
    ["War Banner", "Place it when the boss shows up. You've been filling it with Glory while clearing."],
    ["Oil Grenade", "Applies Exposure: the boss takes 30% more from elemental damage in 1.0."],
    ["Mortar Cannon|×2", "Place both next to the boss. They throw Explosive Grenades on their own for 12 s."],
    ["Supporting Fire", "Mark the boss and keep going while the artillery lands."],
    ["Explosive Grenade", "Fire until your charges are gone. Explosive Shot (weapon set 2) blows them up early if the boss is about to walk away."],
  ],

  clear: [
    "Mark the pack with <b>Supporting Fire</b>, wait for the arrow, keep walking. The screen burns behind you.",
    "<b>Flash Grenade</b> anything that survives. It explodes on impact, so you don't stop.",
    "Fire Explosive Grenades where enemies are <i>about to be</i>. They chase you into the blast.",
  ],

  quests: [
    ["Act 2 · Valley of the Titans", "The two relics on the altar: +1 Charm Slot, plus 30% increased Charm Charges gained or 30% increased Charm Effect Duration"],
    ["Act 3 · The Venom Crypts", "Venom Draught: 25% increased Mana Regeneration Rate"],
    ["Act 4 · Abandoned Prison", "Goddess of Justice: 30% increased Mana Recovery from Flasks"],
    ["Act 4 · Halls of the Dead", "Tawhoa's / Tasalio's / Ngamahu's Test: +5 Dexterity, Intelligence or Strength"],
  ],

  /* badge for each leveling step, in the same order as each act's todo list:
     gem (gems and links), tree (passive points), ascend (Ascendancy), gear (items), tip (how to play) */
  stepTypes: {
    a1: ["gem", "gem", "gem", "gem", "tree", "gem", "tree"],
    a2: ["ascend", "gem", "gem", "gem", "tip"],
    a3: ["gem", "ascend", "gem", "gem", "gear"],
    a4: ["gem", "tree", "gem", "gem", "gem", "gem"],
    a56: ["gem", "tree", "gem", "gear", "gear", "tip"],
  },

  /* a suggested skill bar for each act (the guide doesn't fix keys; this is one layout that works) */
  /* the game's Gemcutting window, Crossbow page (patch 1.0, read off the in-game window).
     [tier, gems]: you cut a gem from an Uncut Skill Gem of that level or higher. */
  gemcut: {
    category: "Crossbow",
    tiers: [
      [1, ["Fragmentation Rounds", "Armour Piercing Rounds", "Permafrost Bolts", "Explosive Grenade"]],
      [3, ["High Velocity Rounds", "Incendiary Shot", "Flash Grenade"]],
      [5, ["Rapid Shot", "Ice Shards", "Galvanic Rounds", "Gas Grenade"]],
      [7, ["Artillery Ballista", "Explosive Shot", "Glacial Bolt", "Voltaic Grenade"]],
      [9, ["Siege Ballista", "Shockburst Shards", "Oil Grenade"]],
      [11, ["Hailstorm Rounds", "Stormblast Bolts", "Emergency Reload", "Mortar Cannon"]],
      [13, ["Siege Cascade", "Plasma Blast", "Cluster Grenade"]],
    ],
  },
  /* Spirit each persistent skill reserves */
  spirit: { "War Banner": 30, "Time of Need": 30, "Projected Mirage": 60 },

  skillbar: {
    /* the game's bar: three mouse buttons, then Q E R T F. [key, skill, note]
       Laid out for WASD movement: left click is free, so the skill you press most goes there.
       "set 2" = the skill lives on weapon set 2; using it swaps weapons for you. */
    a1: { keys: [["LMB", "Explosive Grenade", ""], ["MMB", "Fragmentation Rounds", "set 2"], ["RMB", "Permafrost Bolts", ""], ["Q", "Gas Grenade", ""], ["E", "Flash Grenade", ""], ["R", "Frost Bomb", ""], ["T", "War Banner", ""], ["F", null, ""]], buffs: [] },
    a2: { keys: [["LMB", "Explosive Grenade", ""], ["MMB", "Explosive Shot", "set 2"], ["RMB", "Gas Grenade", ""], ["Q", "Flash Grenade", ""], ["E", "Frost Bomb", ""], ["R", "War Banner", ""], ["T", "Supporting Fire", ""], ["F", null, ""]], buffs: [] },
    a3: { keys: [["LMB", "Explosive Grenade", ""], ["MMB", "Explosive Shot", "set 2"], ["RMB", "Gas Grenade", ""], ["Q", "Flash Grenade", ""], ["E", "Oil Grenade", ""], ["R", "War Banner", ""], ["T", "Supporting Fire", ""], ["F", null, ""]], buffs: ["Projected Mirage", "Time of Need"] },
    a4: { keys: [["LMB", "Explosive Grenade", ""], ["MMB", "Explosive Shot", "set 2"], ["RMB", "Mortar Cannon", ""], ["Q", "Flash Grenade", ""], ["E", "Oil Grenade", ""], ["R", "War Banner", ""], ["T", "Supporting Fire", ""], ["F", null, ""]], buffs: ["Projected Mirage", "Time of Need"] },
  },


  /* game words, for the list at the bottom of the Overview tab */
  /* text the engine uses for this build */
  ui: {
    // weapon set II (the Gear tab's II tab). Explosive Shot and Fragmentation Rounds need a crossbow (1.0 gem data),
    // so set II is a second crossbow; the guide names none, so it's the one you just replaced.
    set2gear: {
      a1: { weapon: { base: "Any second crossbow", icon: "2HCrossbow03", twoHand: 1, note: "Fragmentation Rounds needs a crossbow on this set. Any crossbow works: when you find a better one for set I, the old one goes here." },
        note: "A second crossbow for <b>Fragmentation Rounds</b>: freeze with Permafrost Bolts on set I, then press Fragmentation Rounds and it swaps for you. In 1.0 ammo reloads in the background while you use the other set." },
      a2: { weapon: { base: "Sturdy Crossbow (your old one)", icon: "2HCrossbow03", twoHand: 1, lvl: 10, note: "Explosive Shot needs a crossbow on this set. Use the one you replaced: the guide doesn't name one. Don't spend currency on it." },
        note: "A second crossbow for <b>Explosive Shot</b>, which blows up your grenades early. Pressing it swaps to this set for you; swap back to throw grenades." },
      all: { weapon: { base: "Varnished Crossbow (your old one)", icon: "2HCrossbow04", twoHand: 1, lvl: 16, note: "Keep your old crossbow here when the Bombard Crossbow goes on set I. Explosive Shot only needs a crossbow; the guide doesn't name one." },
        note: "A second crossbow for <b>Explosive Shot</b>, which blows up your grenades early. Pressing it swaps to this set for you. Your set II passive points (from Act 4: +1 maximum Ballista Totem) count while this set is in your hands." },
    },
  },

  words: [
    ["Ascendancy", "Your class's specialisation. You unlock it at your first Ascendancy trial (Act 2) and get 2 points per trial. This build picks the Tactician."],
    ["Attribute node", "A small passive that gives +5 to Strength, Dexterity or Intelligence: you pick one when you take it. The Passive Tree tab shows which the guide picked."],
    ["Charm", "A flask-like item that triggers by itself, for example when you're frozen or stunned. Your belt decides how many charm slots you have."],
    ["Cooldown use", "Grenades store a few uses and refill them over time. In 1.0 every grenade you fire spends one, so nodes like Grenadier (+1 cooldown use) matter a lot."],
    ["Detonation time (fuse)", "Most grenades bounce and explode a moment after landing. Explosive Shot, or Flash Grenade's instant blast, skips the wait."],
    ["Exalted Orb", "Currency that adds one new random modifier to a rare item. Spend them on your crossbow first."],
    ["Exposure", "A debuff that lowers an enemy's elemental resistance: 30% in 1.0. Oil Grenade and Frost Bomb apply it."],
    ["Flat damage", "Mods like \"Adds 7 to 16 Fire Damage\". Every grenade gets it, so it's this build's best stat."],
    ["Glory", "A resource you build by hitting enemies. Banners like War Banner spend 100 Glory in 1.0."],
    ["Heat", "Some crossbow skills build heat as you fire; overheating makes you stop and cool down. Explosive Grenade adds 5 heat per shot in 1.0."],
    ["Item level", "How deep in the game an item dropped. It decides which mod tiers can roll on it: that's why boots with 20% movement speed need item level 30."],
    ["Keystone", "A big passive with a strong upside and a real downside, like Trarthan Ingenuity. This build takes none."],
    ["Multishot", "A support gem that fires extra projectiles. On grenades in 1.0 each extra grenade spends a cooldown use, so it empties your uses faster instead of adding grenades. This guide only keeps it inside Mortar Cannon, to test."],
    ["Notable", "A larger passive with a name and a strong bonus, like Grenadier or Cluster Bombs. The small nodes around it lead to it."],
    ["Persistent buff", "A skill that stays on and reserves Spirit instead of costing mana, like Projected Mirage or Time of Need."],
    ["Resistances", "Fire, Cold and Lightning resistance cut that damage. 75% is the cap: get there before maps."],
    ["Rune", "A small item you socket into gear for a bonus, like flat fire damage on a crossbow. Artificer's Orbs add sockets."],
    ["Spirit", "Your budget for persistent buffs. You get more from quests, the body armour and the amulet."],
    ["Support gem", "Links to one skill gem and changes it (more projectiles, longer duration…). Each skill has a limited number of support sockets."],
    ["Totem / Ballista", "A turret you place that attacks for you. Mortar Cannon is a ballista totem that throws your grenade; Artillery Strike gives +1 to the limit."],
    ["Travel node", "On this site's Passive Tree: a node the guide's planner didn't list but the 1.0 tree needs to connect your path. Take it."],
    ["Uncut gem", "Drops as an Uncut Skill or Support Gem. Use it at the gem screen to turn it into the skill or support you choose, up to its tier."],
    ["Weapon set", "You carry two weapon sets. Each can have its own skills and its own weapon set passive points, which only count while that set is in your hands."],
  ],

  sources: [
    ["Official", "Path of Exile 2 Content Update 1.0.0 patch notes (Grinding Gear Games, Dec 8, 2026)", "https://pathofexile2.com/community/post/683", "Every 1.0 number on this page"],
    ["1.0 guide", "1.0 Grenade Mercenary by p4wnyhof (Mobalytics, updated Dec 11, 2026)", "https://mobalytics.gg/poe-2/builds/p4wnyhof-grenade-mercenary", "The build: gems per act, passive tree per act, the gear worn, rotation, Tactician order. Tested in Standard, Acts 1–4"],
    ["Tree data", "Path of Building (PoE2), TreeData 1_0", "https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/dev/src/TreeData/1_0", "The 1.0 passive tree: every node, its stats, icons and position"],
    ["Art", "PoE2DB (mirror of the game's art)", "https://poe2db.tw/us/", "Skill, support, item and class icons"],
    ["1.0 notes", "PoExile Witchhunter page", "https://poexile.com/builds/mercenary/witchhunter/", "Witchhunter options and how they fare in 1.0 (judged from patch notes, not play)"],
    ["Older", "Grenadier Mercenary Starter by Asmodeus (Mobalytics, early access)", "https://mobalytics.gg/poe-2/builds/grenadier-mercenary-starter-asmodeus", "Gearing order and boot movement speed tiers only"],
    ["Older", "Explosive / Gas Grenade Mercenary Leveling (Maxroll, 0.5)", "https://maxroll.gg/poe2/build-guides/explosive-grenade-gas-grenade-mercenary-leveling-build-guide", "Archived by Maxroll on Dec 8 because of the 1.0 grenade changes. Crossbow level ranges only"],
    ["Older", "Explosive Grenade build (Switchblade Gaming, 0.5.1/0.5.2)", "https://www.switchbladegaming.com/path-of-exile-2/explosive-grenade-build/", "Older passive names, resistance cap advice"],
  ],
};
