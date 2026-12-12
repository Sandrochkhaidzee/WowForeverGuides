/* =========================================================
   Path of Exile build registry: one entry per guide.
   poe/index.html draws its cards from this list, so a new
   build shows up there by adding an entry here.
   Icons are file names in assets/poe/icons (without .webp).
   ========================================================= */

window.POE_BUILDS = [
  {
    id: "poe2-grenade-merc",            // must match POE_GUIDE.id in the build's data file
    game: "Path of Exile 2",
    patch: "1.0",
    name: "Grenade Mercenary",
    cls: "Mercenary",
    ascendancy: "Tactician",
    role: "Ranged · Area damage",
    portrait: "class-tactician",
    skills: ["explosive-grenade", "mortar-cannon", "supporting-fire", "oil-grenade", "flash-grenade"],
    color: "#e0874a",
    glow: "rgba(224, 135, 74, .35)",
    orb: "radial-gradient(circle at 40% 35%, #6b3218, #150805 75%)",
    difficulty: 2,
    blurb: "Fire volleys of grenades from a crossbow, call in an artillery squad to burn the screen, and let two Mortar Cannons throw grenades for you on bosses.",
    perks: ["Big area damage from Act 1", "No critical hits needed", "Tested on 1.0 for Acts 1–4"],
    page: "poe2-grenade-mercenary.html",
  },
];
