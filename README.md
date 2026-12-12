# WoW: Forever — Beginner Guides

Step-by-step beginner guides for WoW: Forever, styled like the in-game UI.

| Character | Leveling | Professions | Addons |
|---|---|---|---|
| Gnome Mage | [Guide](Mage%20Gnome/Gnome-Mage-WoW-Guide.html) | [Professions](professions.html?c=gnome-mage) | [Addons](addons.html?c=gnome-mage) |
| Night Elf Rogue | [Guide](Rogue%20Night%20Elf/NightElf-Rogue-WoW-Guide.html) | [Professions](professions.html?c=nightelf-rogue) | [Addons](addons.html?c=nightelf-rogue) |
| Night Elf Druid | [Guide](Druid%20Night%20Elf/NightElf-Druid-WoW-Guide.html) | [Professions](professions.html?c=nightelf-druid) | [Addons](addons.html?c=nightelf-druid) |
| Human Paladin | [Guide](Paladin%20Human/Human-Paladin-WoW-Guide.html) | [Professions](professions.html?c=human-paladin) | [Addons](addons.html?c=human-paladin) |

`index.html` at the root is the landing page.

## What visitors get

- **Leveling guide**: one quest step at a time, zone maps with pins, the action bar for your level, talents and a searchable word list.
  - A **journey strip** shows every chapter (Shadowglen, Dolanaar, …) and where you are; click one to jump there.
  - Each step has a **badge** saying what kind it is (questing, trainer visit, talent point, travel, dungeon…).
  - **Tick off objectives** as you do them; the Next button turns green when all are done. Back / Next and
    "Up next" also sit under the step, so there's no scrolling back up.
  - Every step ends with a **Done when** line (how to tell it's finished) and, for quest steps, a
    **Still short of the level?** fallback saying where to fight for the last bit of XP.
  - Each step lists its **quests** (! to pick up, ? to hand in) to tick off, and the map shows quest givers,
    hand-ins and objective areas as pins. On screens 1600px and wider the map sits in a frame beside the step.
  - **Find my step from the game**: paste one `/run` command into the game's chat, copy back what it prints,
    and the guide jumps to your step and ticks off the quests you've already done.
  - The **Action Bars** tab shows which ability goes on which key at any level; like Talents and Gear, it
    follows your Quest Guide step, and its level slider looks ahead or back.
  - The **Talents** tab is the game's talent window, one point at a time: the three trees with the real
    layout, icons and arrows, the point to click at your level glowing, and Back / Next to step through the build.
  - The **Gear** tab is the in-game character window (<kbd>C</kbd>) filled with the quest rewards you should be
    wearing at your step; slots no quest fills show the best item to buy or craft (marked AH, Craft or Vendor).
    Hover over a slot for the item, its icon, stats and where it comes from. Click a slot for every other way to
    fill it (other quests, dungeon drops, crafting, vendors, the Auction House), and see "Worth buying now" upgrades.
- **How to Play** has a **Gear** card: item colours, the stats each class wants, a side-by-side
  "is this better?" example, and how to compare items in game.
- **How to Play** and **Profession Basics** are picture cards with a "jump to" row, an enemy level-colour scale,
  the class combo as real ability icons, and a skill-up chance bar for recipe colours.
- One shared **Professions** page (Tailoring, Enchanting, Leatherworking, Skinning, Herbalism and Alchemy, with Skinning and Herbalism routes per race, and a "Best for your character" box when a guide links to it) and one shared **Addons** page (tips for each class, and a Dungeons list).
- **Help button (?)** on every page: how the page works, keyboard keys, and answers for when you're stuck.
- **First-visit welcome and a short guided tour** that points at each part of the page.
- **Settings (gear button)**: bigger text, an easy-read font, and calm or full animations.
- **Progress is saved** in the browser; the landing page shows "Continue your journey" with where you stopped.
- Effects are **calm by default** (gentle fades only, nothing pulsing or sparkling). Settings → Animations →
  **Full** turns on glows, sparks, sliding pages and scroll-in animations.
  There are no pop-up messages (no level-up banner or "step complete" notes).

## How the files are organised

```
index.html                 landing page (cards are built from the character registry)
professions.html           professions page, shared by every character
addons.html                addons page, shared by every character
                           (?c=<id> on both says whose guide linked there, for the back link)
data/professions.js        profession routes
data/addons.js             addon list with "why you want it" text and class tips
404.html                   "page not found" for GitHub Pages
site.webmanifest           app name/icon when saved to a phone home screen
assets/
  css/core.css             shared look: colours, frames, tabs, buttons, tooltips
  css/guide.css            leveling-guide page (quest paper, map, action bars)
  css/professions.css      professions page
  css/addons.css           addons page
  css/home.css             landing page
  css/gear.css             Gear tab (character window)
  css/talents.css          Talents tab (talent window)
  css/fx.css               animations + comfort settings (loaded last on every page)
  js/characters.js         THE CHARACTER REGISTRY: one entry per character
  js/guide.js              leveling-guide engine (steps, map, word popups, tabs)
  js/action-bars.js        action-bar engine (Action Bars tab, per-step bar box, level on the portrait)
  js/gear.js               Gear tab engine (character window, item tooltips)
  js/talents.js            Talents tab engine (talent trees, one point per level, tooltips)
  js/professions.js        professions engine
  js/addons.js             addons engine (list, filters, folder scan)
  js/home.js               landing page: cards, "continue", class chooser
  js/site.js               shared layer: help, settings, tour, switcher, effects
  img/favicon.svg
  img/slots/               empty equipment-slot pictures from the game's character window
  img/talents/             talent tree backgrounds from the game (tools/extract-talents.py)
data/talents/<class>.js    each class's talent trees, made from the game files (tools/extract-talents.py)
<Character folder>/
  <Name>-WoW-Guide.html    page text (How to Play, etc.) + links to the shared files
  data/guide.js            steps, talents, words, zones, spells, action bars
  data/quests.js           the steps' quests: givers, hand-ins, objectives (tools/build-quest-data.js)
  data/gear.js             gear for each guide step, and other items per slot (tools/build-gear.py)
```

The **engines are shared**: fixing a bug in `assets/js/guide.js` fixes it for every character.
The **content lives in each character's `data/` folder**: editing a step never touches code.

Engines tell the shared layer what happened with DOM events (`wf:step`, `wf:tab`, `wf:progress`), so new
effects can be added in `site.js` without touching the engines.

## Path of Exile section

`poe/` holds Path of Exile 2 build guides, linked from the landing page:

```
poe/index.html                      list of Path of Exile guides
poe/poe2-grenade-mercenary.html     Grenade Mercenary (Tactician), patch 1.0
poe/data/grenade-mercenary.js       that guide's content: acts and steps, gems, skill bar, words, 1.0 changes, sources
poe/data/grenade-mercenary-tree.js  the build's passive points per act (node ids of the 1.0 tree)
poe/data/grenade-mercenary-gear.js  the items worn at the end of each act
assets/js/poe-tree.js               Passive Tree tab: draws the tree on a canvas, ascendancy, tooltips
assets/poe/tree/                    tree-1_0-<class>.js (the 1.0 tree for one class, made by tools/build-poe-tree.js),
                                    node icon and frame sprites, ascendancy backgrounds
assets/poe/items/<art>.webp         item art for the Gear tab
tools/build-poe-tree.js             turns Path of Building's tree data into assets/poe/tree/
assets/poe/hud/                     the game's own HUD art for the Skill Bar tab (frames, orbs, key caps)
assets/poe/ui/                      the game's window art: title bar, Inventory, Character, Skills, Gemcutting
assets/poe/tree/centre-*.webp       the passive tree's centre ring and lit class socket (game art);
                                    class-<class>.webp is the class art inside it (Path of Building)
tools/poe-bundles.mjs               reads the PoE2 install's Bundles2 archive to pull art like the HUD
assets/js/poe.js                    draws a guide's data into its tabs; saves ticks per guide
assets/css/poe.css                  the darker, ember-red look for these pages (hub page also uses home.css)
assets/js/poe-builds.js             BUILD REGISTRY: one entry per guide; the hub's cards come from it
assets/js/poe-home.js               hub page: build cards, "Continue your journey"
assets/poe/icons/<name>.webp        skill, support, class and item art from the game
```

Icons are the game's own art. A gem's icon file is its name without the tier, in lower case with
dashes: `Multishot II` → `multishot.webp`. Pull new art from the game install with `tools/poe-bundles.mjs`
(`art/2dart/skillicons/<internal name>.dds`, item art under `art/2ditems/`). The internal name often differs
from the gem's name: its poe2db page (`https://poe2db.tw/us/<Gem_Name>`) shows it in the gem picture's file
name (Armour Piercing Rounds → `RapidShotPhysical`). Flask art is three images side by side (glass, mask,
liquid): put the liquid behind the glass. A missing icon just doesn't show; nothing breaks.

### Passive tree

The tree comes from Path of Building for PoE2, which publishes each patch's tree in
`src/TreeData/<ver>/` on GitHub (`tree.lua`, `skills.webp`, `frame.webp`, `background-<class>.webp`).
Download that folder's files, then:

```
node tools/build-poe-tree.js "<folder with tree.lua>" 1_0 Mercenary
```

It writes `assets/poe/tree/tree-1_0-<class>.js` (every node of the main tree plus that class's ascendancies, with the
class's own version of nodes it shares with another class) and copies the sprites. A build's points per act go
in `poe/data/<build>-tree.js` as node ids. Nodes the 1.0 tree needs to connect the path but a build planner left
out are listed as `bridges` and shown as **travel nodes**.

To add a build, copy the data files and the page, point the page at the new data file, and add an entry
to `assets/js/poe-builds.js`. Mark anything not confirmed for the current patch with `unsure` on its act.

## Adding a character

See [docs/ADDING-A-CHARACTER.md](docs/ADDING-A-CHARACTER.md). In short: copy a character folder,
edit its `data/*.js` and page text, and add one entry to `assets/js/characters.js`. The landing page,
the "Switch" menu and the class chooser pick it up automatically.

## Game icons

Every icon on the site (abilities, items, step badges, section cards) is a real game icon stored in
`assets/icons/<name>.jpg`, copied from the game's own files. After adding a character or using a new
icon name anywhere in the site's `.js` / `.html`, run:

```
python tools/extract-icons.py "E:/World of Warcraft/_forever_"
```

## Quest data

Each character's `data/quests.js` (who gives each quest a step names, where you hand it in, where its
objectives are) is made from the QuestieDB addon that comes with Questie for WoW: Forever. After changing
which quests a step names (its `quests:` and `pickup:` fields), run:

```
node tools/build-quest-data.js "E:/World of Warcraft/_forever_/Interface/AddOns/QuestieDB"
```

## Talent trees

The Talents tab draws each class's trees from `data/talents/<class>.js`, read from the game's own
talent tables (WoW: Forever's newest changes included, from the game's cache: log in once first).
After a game patch, or after adding a class, run:

```
python tools/extract-talents.py "E:/World of Warcraft/_forever_"
```

Add `--class=Druid` (or another class) to write only that class's file. It writes the tree files, the talent icons and the tree backgrounds. The build itself (which talent
at which level) stays in each character's `TALENTS` list in `data/guide.js`; talent names there
must match the game's.

It reads the WoW: Forever install (nothing there is changed), finds every icon name the site uses
(`inv_…`, `ability_…`, `spell_…`, `trade_…`, `achievement_…`, `classicon_…`) and saves the ones that
are missing. Needs Python with Pillow (`pip install pillow`). An icon that isn't in `assets/icons` yet
loads from Wowhead instead, so nothing breaks in the meantime.

## Zone maps

The "Where to go" maps are stored with the site in `assets/maps/<id>.jpg`. After adding a zone to a
character's `ZONES` table, run:

```
python tools/get-maps.py "E:/World of Warcraft/_forever_"
```

Numeric ids (e.g. `10` = Duskwood) are copied from Wowhead's classic map server. A word id (e.g.
`"hyjal"`) is a map only the game has; it's read from your install. A map that isn't saved yet loads
from Wowhead instead.

WoW: Forever redrew a few maps, and these are read from the game (with every explored area drawn in)
instead of from Wowhead: **Stormwind** (it now shows the harbor), **Redridge Mountains** (moved to make
room for the Riverglades), **Eastern Plaguelands**, and the new **Riverglades** (`16591`). They're listed
in `FOREVER_MAPS` in `tools/get-maps.py`. Their coordinates differ from Classic's (Stormwind's SI:7 is at
78.3, 70.7 in Forever, 75.8, 59.8 in Classic), so take pin coordinates for these zones from the game or
from QuestieDB (`node tools/build-quest-data.js --show <quest id>`), never from a Classic site.

## Gear tab

Each character's `data/gear.js` is made by a tool, not by hand. Run it again after changing which quests
or zones a guide uses (adding or moving steps is fine: items are tied to a step by its title):

```
python tools/build-gear.py              (all characters, or add an id like gnome-mage)
python tools/extract-icons.py "E:/World of Warcraft/_forever_"
```

Quests, their levels and their rewards come from WoW: Forever itself: the QuestieDB addon in your install
(Forever's own quests included), and item level requirements from the game's item table. A quest the guide
hands in on a step (its `quests:` list) gives its reward on that step; any other quest you can do there
(named, picked up, or in the step's zone) gives it at the first step in its zone where you've reached the
quest's level and minimum level, and an item that needs a higher level waits until you have it. Then the
tool walks the steps in order and puts on each reward that's an upgrade for the class (the stat weights are
in `CLASSES` at the top of the tool). On the page, the window shows what you have when you *start* your
step; the step's own rewards are listed under "This step gives you".

It also saves a pool of every other green and blue item the class can use, levels 1–60, with where each
comes from (another quest, a dungeon boss, a profession recipe, a vendor, or the Auction House for items
that bind when equipped; from classicdb.ch, with stats and icons from Wowhead's classic tooltips). The Gear
tab fills empty slots with the best one you can buy or craft, lists "Worth buying now" upgrades, and shows
all the options for a slot when you click it. Items you buy rather than earn from a quest (the magic wands)
go in `tools/gear-extra.json`. Downloads are cached in `tools/.gear-cache` (not in git); the first run
without it takes about half an hour. Needs Node.js, curl and the game install (`--game "<folder>"` if it
isn't at `E:/World of Warcraft/_forever_`). A new class needs an entry in `CLASSES` first.

## Hosting on GitHub Pages

1. Push this folder to a GitHub repository.
2. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
3. The site appears at `https://<your-username>.github.io/<repo-name>/`.

Static HTML, CSS and JavaScript only. No build step and no dependencies. To preview locally, run
`python -m http.server` in this folder and open http://localhost:8000.

Fan-made; not affiliated with Blizzard Entertainment.
