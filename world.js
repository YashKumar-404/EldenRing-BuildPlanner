import data from "./catalog.json" with { type: "json" };
import shadow from "./shadow.json" with { type: "json" };
import shadowAreas from "./shadow-areas.json" with { type: "json" };
export const stats = [
  "Vigor",
  "Mind",
  "Endurance",
  "Strength",
  "Dexterity",
  "Intelligence",
  "Faith",
  "Arcane",
];
export const short = stats.map((s) => s.slice(0, 3).toUpperCase());
export const classes = data.classes.map((c) => ({
  ...c,
  base: stats.map((s) => +c.stats[s.toLowerCase()]),
}));
data.incantations.push({
  name: "Flame, Grant Me Strength",
  image: "/e8.webp",
  req: [{ name: "Faith", amount: 15 }],
  effect: "Increases physical and fire attack power.",
});
export const groups = {
  weapons: "Weapons",
  talismans: "Talismans",
  sorceries: "Sorceries",
  incantations: "Incantations",
  ashes: "Ashes of War",
  shields: "Shields",
  armors: "Armor",
  spirits: "Spirit Ashes",
  items: "Items",
};
const seen = new Set();
export const items = Object.keys(groups)
  .flatMap((k) => [
    ...data[k].map((x) => ({ ...x, group: k })),
    ...shadow[k].map((x) => ({ ...x, group: k, dlc: true })),
  ])
  .filter((x) => {
    if (seen.has(x.name)) return false;
    seen.add(x.name);
    return true;
  });
export const byName = Object.fromEntries(items.map((x) => [x.name, x]));
const extra = [
  "Margit, the Fell Omen",
  "Rennala, Queen of the Full Moon",
  "Morgott, the Omen King",
  "Astel, Naturalborn of the Void",
  "Loretta, Knight of the Haligtree",
  "Commander O'Neil",
  "Abductor Virgins",
  "Misbegotten Crusader",
];
const list = [
  ...data.bosses,
  ...extra.map((name, i) => ({ name, i: 106 + i, image: "/e" + i + ".webp" })),
];
// Each region has a default matchup for exploration and a set of specific targets.
const regions = [
  [
    "Limgrave",
    21,
    "Slash Fire",
    [11, 12, 14, 15, 16, 23, 25, 32, 42, 59, 63, 68, 81, 98, 101, 105],
    [70, 59, 11, 110, 75],
  ],
  ["Stormveil Castle", 30, "Lightning Bleed", [106, 53, 70], [53, 70, 59]],
  [
    "Weeping Peninsula",
    26,
    "Fire Slash",
    [7, 31, 38, 66, 73, 86, 94, 96],
    [38, 107, 110],
  ],
  [
    "Liurnia of the Lakes",
    22,
    "Slash Pierce",
    [107, 1, 3, 4, 17, 22, 47, 48, 78, 82, 89, 92, 93, 99],
    [100, 35, 66, 88, 84],
  ],
  [
    "Caelid",
    20,
    "Fire Strike",
    [100, 111, 24, 39, 45, 54, 69, 80, 87],
    [11, 1, 110, 53],
  ],
  ["Dragonbarrow", 28, "Pierce Rot", [13, 44], [11, 1]],
  [
    "Altus Plateau",
    23,
    "Lightning Pierce",
    [5, 29, 36, 40, 49, 79, 83, 84, 104],
    [74, 95, 91],
  ],
  [
    "Mt. Gelmir",
    null,
    "Pierce Frostbite",
    [95, 46, 112, 58, 62, 90, 102],
    [65, 56, 35],
  ],
  [
    "Leyndell, Royal Capital",
    29,
    "Lightning Strike",
    [108, 52, 21, 27, 37, 77],
    [74, 95, 75],
  ],
  [
    "Mountaintops of the Giants",
    24,
    "Fire Strike",
    [43, 18, 19, 54, 55, 56],
    [65, 81, 35],
  ],
  ["Consecrated Snowfield", 27, "Fire Strike", [9, 60, 85, 113], [52, 13]],
  ["Miquella's Haligtree", 9, "Fire Bleed", [71, 110], [53, 95, 84]],
  [
    "Crumbling Farum Azula",
    11,
    "Pierce Lightning",
    [72, 64, 34, 8],
    [54, 53, 107],
  ],
  ["Leyndell, Capital of Ash", 29, "Strike Fire", [88, 35, 51, 61, 97], [95]],
  ["Siofra River & Nokron", 13, "Fire Holy", [6, 30, 74, 91, 103], [84, 107]],
  ["Ainsel River & Lake of Rot", 14, "Pierce Fire", [109, 33], [75]],
  ["Deeproot Depths", 15, "Pierce Fire", [67, 41], [107, 110]],
  ["Mohgwyn Palace", 12, "Bleed Pierce", [76], [52, 11]],
];
// Favorable attack types (including useful statuses), then types to avoid.
const matchups = [
  [[71], "Bleed Frostbite Fire", "Holy Rot"],
  [[100], "Rot Pierce Bleed", "Holy"],
  [[106, 108, 53, 49], "Slash Bleed Rot", "Holy"],
  [[107], "Slash Pierce Bleed", "Magic"],
  [[35], "Physical", "Holy Magic Fire Lightning Bleed Rot Frostbite"],
  [[88], "Strike Fire", "Holy Bleed"],
  [[72, 8], "Physical Frostbite", "Holy"],
  [[76], "Bleed Physical", "Fire"],
  [[77], "Physical", "Fire Bleed Rot Frostbite"],
  [[43], "Slash Bleed Rot", "Fire Frostbite"],
  [[95, 46], "Pierce Frostbite", "Fire"],
  [[51, 61], "Lightning Slash Pierce", "Holy"],
  [[52], "Lightning Pierce", "Holy Bleed Rot Frostbite"],
  [[5, 34, 67], "Pierce", "Lightning"],
  [[64, 54, 55, 57, 58], "Slash Bleed Sleep", "Fire Holy"],
  [[22, 16, 27, 63, 13, 103], "Strike", "Slash Bleed Rot Frostbite"],
  [[23, 56, 101, 31], "Holy Strike", "Bleed Rot Frostbite"],
  [[38, 87, 102, 73], "Fire", "Holy Bleed"],
  [[47, 48, 89, 90, 9, 109], "Pierce Physical", "Magic"],
  [[18], "Strike Fire", "Frostbite Slash Pierce"],
  [[24, 104], "Fire", "Rot"],
  [[69, 78, 60], "Strike Pierce", "Fire"],
  [[21, 32], "Lightning Fire", "Holy Bleed"],
  [[92, 110, 29, 105, 19, 111, 36, 12], "Pierce", "Holy"],
  [[112], "Lightning", "Bleed Frostbite Rot"],
  [[1, 14], "Frostbite", "Holy Bleed"],
  [[42, 44, 30, 33], "Pierce Bleed", ""],
  [[6, 91], "Fire Holy", ""],
  [[39], "Magic Fire", "Bleed Frostbite"],
  [[7], "Fire", "Frostbite"],
  [
    [
      11, 15, 17, 25, 40, 41, 45, 59, 66, 68, 70, 79, 80, 81, 82, 84, 85, 86,
      94, 96, 97, 98, 113,
    ],
    "Slash Bleed",
    "",
  ],
  [[3, 83], "Physical", "Magic"],
  [[4], "Lightning", "Fire"],
  [[37], "Physical", ""],
  [[62], "Fire Frostbite", "Rot"],
  [[93], "Holy", ""],
  [[99], "Physical", ""],
  [[74], "Physical", ""],
];
const enemyTypes = {
  107: ["Holy Strike", "Bleed Rot"],
  75: ["Strike Lightning", "Bleed Rot"],
  35: ["Fire Bleed", ""],
  84: ["Strike", "Bleed"],
  66: ["Strike", "Slash"],
  100: ["Slash Pierce", "Magic"],
  65: ["Slash", "Fire"],
  56: ["Slash", "Fire"],
  81: ["Fire", "Frostbite"],
  74: ["Pierce", "Lightning"],
  88: ["Strike Fire", "Bleed Rot"],
};
function tags([good, bad = ""]) {
  return {
    good: good.split(" ").filter(Boolean),
    bad: bad.split(" ").filter(Boolean),
  };
}
export const areas = regions.map(([name, pic, good, ids, enemies], index) => {
  const region = {
    name,
    index,
    image:
      pic === null
        ? data.locations.find((x) => x.name === "Fort Laiedd").image
        : "/e" + pic + ".webp",
    ...tags([good]),
  };
  region.targets = ids
    .map((id) => {
      const b = list.find((x) => x.i === id);
      const row = matchups.find((r) => r[0].includes(id));
      return {
        ...b,
        image: id === 71 ? "/e17.webp" : id === 53 ? "/e19.webp" : b.image,
        region: index,
        ...tags(row ? row.slice(1) : [good]),
        name: b.name
          .replace("hoarah", "Hoarah")
          .replace("golden Shade", "Golden Shade"),
      };
    })
    .concat(
      enemies.map((id) => ({
        ...data.creatures.find((x) => x.i === id),
        enemy: true,
        region: index,
        ...tags(
          enemyTypes[id] || [
            /Knight/.test(data.creatures.find((x) => x.i === id).name)
              ? "Pierce Lightning"
              : "Slash Fire",
            "",
          ],
        ),
      })),
    );
  return region;
});
// Profiles persist numeric area indexes. Never insert expansion areas before existing ones.
for (const a of shadowAreas) {
  const index = areas.length;
  areas.push({
    name: a.name,
    index,
    dlc: true,
    image: a.image,
    ...tags([a.good]),
    targets: a.targets.map(({ name, image, good, bad, enemy }) => ({
      name,
      image,
      region: index,
      dlc: true,
      enemy: !!enemy,
      ...tags([good, bad]),
    })),
  });
}
export const bosses = areas.flatMap((a) => a.targets.filter((t) => !t.enemy));
export const targetOf = (p) =>
  areas[p.area].targets.find((t) => t.name === p.target) || areas[p.area];
export const level = (a) => a.reduce((sum, v) => sum + v, 0) - 79;
export function archetype(a) {
  const [first, second] = [3, 4, 5, 6, 7].sort((x, y) => a[y] - a[x]);
  if (
    a[first] === a[second] &&
    a[first] === a[3] &&
    a[4] === a[5] &&
    a[5] === a[6] &&
    a[6] === a[7]
  )
    return "Balanced";
  return (
    stats[first] + (a[second] >= a[first] * 0.72 ? " / " + stats[second] : "")
  );
}
export function profile(sample = false) {
  return {
    id: crypto.randomUUID(),
    name: "Tarnished",
    origin: 9,
    stats: sample ? [45, 18, 24, 18, 45, 9, 10, 35] : classes[9].base,
    area: sample ? 11 : 0,
    target: sample ? areas[11].targets[0].name : "",
    owned: sample
      ? [
          "Rivers of Blood",
          "Uchigatana",
          "Nagakiba",
          "Lord of Blood's Exultation",
          "Shard of Alexander",
          "Winged Sword Insignia",
          "Green Turtle Talisman",
          "Fire Scorpion Charm",
          "Moonveil",
          "Longbow",
        ]
      : [],
    saved: [],
  };
}
