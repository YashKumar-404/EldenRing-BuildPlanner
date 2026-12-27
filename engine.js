import { classes, byName, short, level, targetOf } from "./world.js";
const shard = "Shard of Alexander",
  blood = "Lord of Blood's Exultation",
  wing = "Winged Sword Insignia",
  turtle = "Green Turtle Talisman",
  ritual = "Ritual Sword Talisman",
  axe = "Axe Talisman",
  magic = "Magic Scorpion Charm",
  fire = "Fire Scorpion Charm",
  bolt = "Lightning Scorpion Charm",
  graven = "Graven-mass Talisman",
  claw = "Claw Talisman",
  godfrey = "Godfrey Icon";
const fireT = "Flame-shrouding Cracked Tear",
  magicT = "Magic-shrouding Cracked Tear",
  boltT = "Lightning-shrouding Cracked Tear",
  thorn = "Thorny Cracked Tear",
  spike = "Spiked Cracked Tear",
  green = "Greenburst Crystal Tear";
const vow = "Ashes of War: Golden Vow",
  flame = "Flame, Grant Me Strength",
  seal = "Finger Seal";
export const locations = {
  Milady:
    "Climb the watchtower near the entrance to Castle Ensis and open the chest.",
  "Ash of War: Wing Stance":
    "Follow the cliffs below the Castle Lord’s Chamber balcony in Castle Ensis. Climb the nearby tower.",
  "Rellana's Cameo":
    "Search the chapel altar beyond Moonrithyll in Castle Ensis.",
  "Two-Headed Turtle Talisman":
    "Look behind the waterfall east of Rivermouth Cave in Gravesite Plain.",
  "Two-Handed Sword Talisman":
    "Open the chest at the top of Temple Town Ruins, past the Horned Warrior.",
  "Shattered Stone Talisman":
    "Search the ruined house southeast of the Moorth Ruins grace.",
  "Backhand Blade":
    "Look beside the coffin northeast of Scorched Ruins in Gravesite Plain.",
  "Rellana's Twin Blades":
    "Trade the Remembrance of the Twin Moon Knight with Enia at Roundtable Hold.",
  "Dragon-Hunter's Great Katana":
    "Defeat the Ancient Dragon-Man in Dragon’s Pit.",
  "Bloodfiend's Arm":
    "Defeat the group of Bloodfiends on top of Prospect Town in Gravesite Plain.",
  "Spear of the Impaler":
    "Trade the Remembrance of the Impaler with Enia at Roundtable Hold.",
  "Dane's Footwork": "Loot Dryleaf Dane after the group fight in Enir-Ilim.",
  "Ash of War: Dryleaf Whirlwind":
    "Search beside a pillar near the waterfall northeast of Rauh Ancient Ruins, East.",
  Euporia:
    "Descend the hidden ledges below Spiral Rise in Enir-Ilim. Follow the route back into Belurat and ride the lifts down.",
  "Fire Knight's Seal":
    "Drain Shadow Keep’s Church District and search behind the large Marika statue.",
  "Fire Serpent":
    "Climb the ladder at Storehouse, Back Section and check the balcony beyond the reading spirits.",
  "Knight's Lightning Spear":
    "Cross the ledge beside the second set of deathblight eyes in Scorpion River Catacombs.",
  "Dryleaf Seal":
    "Follow the cliffs below the Recluses’ River Downstream grace to a corpse on a ledge.",
  "Multilayered Ring of Light":
    "Defeat the spectral Misbegotten Crusader in Stone Coffin Fissure.",
  "Staff of the Great Beyond":
    "Exchange the Remembrance of the Mother of Fingers with Enia.",
  "Rellana's Twin Moons":
    "Exchange the Remembrance of the Twin Moon Knight with Enia.",
  Longbow:
    "Start as Samurai or buy from the Twin Maiden Husks in Roundtable Hold.",
  "Arrow's Sting Talisman":
    "Find the chest at the top of the siege tower near Impassable Greatbridge, Caelid.",
  "Arrow's Reach Talisman":
    "Loot the tower above Stormgate, accessible from Stormhill in Limgrave.",
  "Nightrider Flail":
    "Defeat the Night’s Cavalry near Castle Morne Rampart in the Weeping Peninsula at night.",
  "White Mask":
    "Defeat the Nameless White Mask invader near the blood lake in Mohgwyn Palace before defeating Mohg.",
  "Raptor's Black Feathers":
    "Check the chests behind the illusory walls in Sage’s Cave, Altus Plateau.",
  "Mushroom Crown":
    "Climb the broken pillars at the southeast corner of the Lake of Rot.",
  "Spellblade's Pointed Hat":
    "Collect Rogier’s gear at Roundtable Hold after his quest ends.",
  "Carian Glintstone Staff":
    "Loot the body on the stairs in Carian Study Hall, Liurnia.",
  "Carian Slicer":
    "Give the Royal House Scroll from eastern Limgrave to Sellen, then purchase the spell.",
  "Carian Regal Scepter":
    "Trade Rennala’s remembrance to Enia at Roundtable Hold.",
  "Comet Azur":
    "Speak to Primeval Sorcerer Azur beyond Hermit Village on Mt. Gelmir.",
  "Cerulean Hidden Tear":
    "Defeat the Ulcerated Tree Spirit near the Minor Erdtree on Mt. Gelmir.",
  "Dragon Communion Seal":
    "Defeat the Banished Knight in Fringefolk Hero’s Grave in Limgrave.",
  "Rotten Breath":
    "Trade a Dragon Heart at the Cathedral of Dragon Communion, Caelid.",
  "Godslayer's Seal":
    "Use a Stonesword Key in the rat-filled cellar in Stormveil Castle and open the chest.",
  "Black Flame":
    "Give the Godskin Prayerbook from the sealed Stormveil cellar to Miriel or Corhyn.",
  "Rivers of Blood":
    "Defeat Bloody Finger Okina outside the Church of Repose in the Mountaintops of the Giants.",
  Moonveil:
    "Defeat the Magma Wyrm in Gael Tunnel on the Limgrave–Caelid border.",
  Uchigatana:
    "Loot the ledge in Deathtouched Catacombs, Limgrave, or start as Samurai.",
  Nagakiba:
    "Follow Yura’s quest to the Second Church of Marika on Altus Plateau.",
  Greatsword: "Loot the carriage northwest of the Caelem Ruins in Caelid.",
  "Giant-Crusher":
    "Open the carriage south of Outer Wall Phantom Tree on Altus Plateau.",
  "Dark Moon Greatsword":
    "Complete Ranni’s quest beneath the Cathedral of Manus Celes.",
  "Blasphemous Blade":
    "Trade the Remembrance of the Blasphemous with Enia at Roundtable Hold.",
  "Bolt of Gransax":
    "Climb the giant spear in Leyndell before the capital becomes ash.",
  Reduvia: "Defeat Bloody Finger Nerijus outside Murkwater Cave in Limgrave.",
  "Bloodhound's Fang": "Defeat Darriwil at Forlorn Hound Evergaol in Limgrave.",
  "Antspur Rapier":
    "Defeat Maleigh Marais west of the Shaded Castle on Altus Plateau.",
  "Winged Scythe":
    "Open the underground chest at Tombsward Ruins, Weeping Peninsula.",
  "Staff of Loss": "Loot the balcony in Sellia, Town of Sorcery, Caelid.",
  "Night Comet":
    "Break the seal on the central chest by lighting the towers in Sellia.",
  "Meteorite Staff":
    "Search the ruined tower in Street of Sages Ruins, Caelid.",
  "Rock Sling": "Find the underground chest in Street of Sages Ruins, Caelid.",
  "Lightning Spear":
    "Give the Dragon Cult Prayerbook from the knight south of Artist’s Shack in Liurnia to Miriel or Corhyn.",
  "Serpent-hunter": "Pick it up just inside Rykard’s arena in Volcano Manor.",
  "Golden Vow (spell)": "Loot the corpse at Corpse-Stench Shack on Mt. Gelmir.",
  [seal]: "Buy from the Twin Maiden Husks at Roundtable Hold.",
  [shard]: "Finish Iron Fist Alexander’s quest in Crumbling Farum Azula.",
  [blood]: "Defeat Esgar in Leyndell Catacombs beneath the capital.",
  [wing]: "Defeat the Cleanrot Knight in Stillwater Cave, southern Liurnia.",
  [turtle]:
    "Use a Stonesword Key at the cellar in Summonwater Village, Limgrave.",
  [ritual]: "Defeat Godefroy and open the chest in Golden Lineage Evergaol.",
  [axe]: "Search the cellar beneath Mistwood Ruins in eastern Limgrave.",
  [claw]: "Climb the rooftop tower above Rampart Tower in Stormveil Castle.",
  [magic]:
    "Give Seluvis the Amber Starlight before giving Ranni the Fingerslayer Blade.",
  [fire]:
    "Climb the ramparts of Fort Laiedd, Mt. Gelmir, and jump onto the wooden platform.",
  [bolt]: "Use a Stonesword Key in Wyndham Catacombs on Altus Plateau.",
  [graven]: "Solve the Albinauric Rise puzzle in Consecrated Snowfield.",
  [godfrey]: "Defeat Godefroy in Golden Lineage Evergaol on Altus Plateau.",
  [vow]:
    "Defeat the mounted Godrick Knight above Deathtouched Catacombs, Limgrave.",
  [flame]: "Behind Fort Gael in Caelid, between two flame chariots.",
  [thorn]:
    "Defeat the Putrid Avatar at the Minor Erdtree in Consecrated Snowfield.",
  [magicT]:
    "Defeat the Erdtree Avatar at the Minor Erdtree in northeast Liurnia.",
  [boltT]:
    "Defeat the Erdtree Avatar at the Minor Erdtree in northeast Liurnia.",
  [fireT]:
    "Defeat the Erdtree Avatar at the Minor Erdtree in northwest Caelid.",
  [green]:
    "Defeat the Erdtree Avatar at the Minor Erdtree in northwest Caelid.",
  [spike]: "Collect from the stone basin at the Minor Erdtree in Mistwood.",
  "Exalted Flesh":
    "Craft using Armorer’s Cookbook [3] from the nomadic merchant in East Limgrave.",
  "Ash of War: Chilling Mist":
    "Kill the scarab in the ruins south of Renna’s Rise in the Three Sisters, Liurnia.",
  "Ash of War: Royal Knight's Resolve":
    "Find the fireplace room beyond the imp statue seal in Volcano Manor.",
  "Kindred of Rot's Exultation":
    "Defeat the Kindred of Rot in Seethewater Cave, Mt. Gelmir.",
  "Spear Talisman": "Open the chest in Lakeside Crystal Cave, Liurnia.",
  "Sacred Scorpion Charm": "Defeat Anastasia at the Smoldering Church, Caelid.",
  "Holy-shrouding Cracked Tear":
    "Defeat the Erdtree Avatar at the Minor Erdtree in northeast Liurnia.",
  "Flock's Canvas Talisman":
    "Finish Millicent’s quest, then return to Gowry’s Shack in Caelid and loot Gowry.",
  "Radagon Icon":
    "Climb the ladder outside the Debate Parlor in Raya Lucaria and enter the broken window.",
  "Terra Magicus":
    "Ride the lift after the boss in Academy Crystal Cave and climb the tower.",
  Dagger: "Buy from the Twin Maiden Husks in Roundtable Hold.",
};
const resolve = "Ash of War: Royal Knight's Resolve";
// primary and secondary scaling, damage routes, core equipment, talismans and Physick
function build(
  title,
  art,
  scale,
  types,
  core,
  talismans,
  tear,
  play,
  power = 0,
) {
  return {
    title,
    art,
    scale,
    types: types.split(" "),
    core,
    talismans,
    tear,
    play,
    power,
    id: core[0],
  };
}
export const presets = [
  build(
    "Rivers of Blood",
    0,
    [4, 7],
    "Bleed Fire Slash",
    ["Rivers of Blood"],
    [blood, shard, wing, fire],
    thorn,
    "Use Corpse Piler at blade range so the sword and blood arcs both connect. Punish long recoveries with follow-up slashes.",
    6,
  ),
  build(
    "Moonveil Spellblade",
    1,
    [5, 4],
    "Magic Bleed Slash",
    ["Moonveil"],
    [shard, magic, ritual, turtle],
    magicT,
    "Use Transient Moonlight’s heavy draw at close range for stance pressure. The blade needs to connect to build blood loss.",
    5,
  ),
  build(
    "Bloodhound’s Finesse",
    2,
    [4, 3],
    "Slash Bleed",
    ["Bloodhound's Fang"],
    [shard, claw, blood, turtle],
    green,
    "Open with a jumping heavy and use Bloodhound’s Finesse to retreat. Only take the teleport follow-up when safe.",
    3,
  ),
  build(
    "Blasphemous Paladin",
    3,
    [6, 3],
    "Fire Physical",
    ["Blasphemous Blade"],
    [shard, fire, ritual, turtle],
    fireT,
    "Line up Taker’s Flames on a grounded target. Prioritize Faith for the wave and maintain full HP for Ritual Sword.",
    5,
  ),
  build(
    "Frostmoon Knight",
    1,
    [5, 3],
    "Frostbite Magic",
    ["Dark Moon Greatsword"],
    [magic, shard, godfrey, ritual],
    magicT,
    "Activate Moonlight Greatsword, then launch charged heavy beams to build frostbite. Hit with both sword and beam when safe.",
    4,
  ),
  build(
    "Greatsword Vanguard",
    2,
    [3],
    "Physical",
    ["Greatsword", resolve],
    [axe, claw, ritual, turtle],
    spike,
    "Use Heavy affinity. Activate Royal Knight’s Resolve just before a charged or jumping heavy attack.",
    4,
  ),
  build(
    "Frost Nagakiba",
    1,
    [4, 5],
    "Frostbite Bleed Slash Magic",
    ["Nagakiba", "Ash of War: Chilling Mist"],
    [blood, wing, turtle, claw],
    thorn,
    "Choose Cold affinity and use Chilling Mist to coat the blade. Alternate running thrusts and quick slashes to build both frostbite and blood loss.",
    4,
  ),
  build(
    "Dragonbolt Lancer",
    7,
    [4, 3],
    "Lightning Pierce",
    ["Bolt of Gransax"],
    [bolt, shard, godfrey, "Spear Talisman"],
    boltT,
    "Charge Ancient Lightning Spear from range. Switch to thrust counterattacks when the target closes in.",
    4,
  ),
  build(
    "Giant-Crusher",
    2,
    [3],
    "Strike",
    ["Giant-Crusher", resolve],
    [axe, claw, ritual, turtle],
    spike,
    "Choose Heavy affinity and use Royal Knight’s Resolve just before the hit. Charge heavies during long recovery windows.",
    5,
  ),
  build(
    "Night Comet Mage",
    6,
    [5],
    "Magic",
    ["Staff of Loss", "Night Comet", "Terra Magicus"],
    [graven, magic, ritual, "Radagon Icon"],
    magicT,
    "Cast Terra Magicus on stable ground, stand in its circle and charge Night Comet. Staff of Loss boosts night sorceries.",
    5,
  ),
  build(
    "Scarlet Duelist",
    8,
    [4, 3],
    "Rot Pierce",
    ["Antspur Rapier"],
    ["Kindred of Rot's Exultation", "Spear Talisman", wing, turtle],
    thorn,
    "Land quick thrusts until scarlet rot triggers. Keep pressure with counterattacks while the damage ticks.",
    2,
  ),
  build(
    "Sacred Reaper",
    5,
    [6, 4],
    "Holy Bleed Slash",
    ["Winged Scythe"],
    ["Sacred Scorpion Charm", shard, blood, claw],
    "Holy-shrouding Cracked Tear",
    "Use Angel’s Wings during openings. Alternate jumping attacks and slashes to build blood loss.",
    3,
  ),
  build(
    "Lightning Prophet",
    7,
    [6],
    "Lightning",
    [seal, "Lightning Spear"],
    ["Flock's Canvas Talisman", godfrey, bolt, "Radagon Icon"],
    boltT,
    "Cast Lightning Spear from midrange. Fully charge to benefit from Godfrey Icon when the enemy is committed.",
    3,
  ),
  build(
    "Carian Duelist",
    1,
    [5],
    "Magic",
    ["Carian Glintstone Staff", "Carian Slicer"],
    [graven, magic, ritual, turtle],
    magicT,
    "Close the gap and chain quick Carian Slicer casts. The staff boosts Carian sword sorceries.",
    3,
  ),
  build(
    "Comet Azur",
    6,
    [5],
    "Magic",
    [
      "Carian Regal Scepter",
      "Comet Azur",
      "Terra Magicus",
      "Cerulean Hidden Tear",
    ],
    [graven, magic, ritual, "Radagon Icon"],
    magicT,
    "Mix the Cerulean Hidden Tear with the magic tear. Cast Terra Magicus before drinking. Only channel the beam against stationary or slowly advancing targets.",
    5,
  ),
  build(
    "Black Flame Apostle",
    3,
    [6],
    "Fire",
    ["Godslayer's Seal", "Black Flame"],
    ["Flock's Canvas Talisman", fire, godfrey, ritual],
    fireT,
    "Charge Black Flame for extra impact and let the brief health drain finish before the next cast. Particularly useful against high-HP targets.",
    5,
  ),
  build(
    "Rot Communion",
    8,
    [7, 6],
    "Rot Physical",
    ["Dragon Communion Seal", "Rotten Breath"],
    ["Kindred of Rot's Exultation", "Flock's Canvas Talisman", ritual, turtle],
    green,
    "Cast Rotten Breath at the start of a long opening. Once rot is active, switch to shorter casts or physical attacks rather than trying to stack it.",
    2,
  ),
  build(
    "Gravity Sorcerer",
    6,
    [5],
    "Physical",
    ["Meteorite Staff", "Rock Sling"],
    [graven, "Radagon Icon", ritual, turtle],
    green,
    "Cast Rock Sling at medium range for physical damage and stance pressure. The Meteorite Staff boosts gravity sorcery.",
    2,
  ),
  build(
    "Keen Uchigatana",
    4,
    [4],
    "Slash Bleed",
    ["Uchigatana"],
    [shard, wing, blood, turtle],
    thorn,
    "Keep Unsheathe and choose Keen affinity when available. Use the heavy draw to break stance and light strings to build bleed.",
  ),
  build(
    "Reduvia Assassin",
    8,
    [7, 4],
    "Bleed Slash",
    ["Reduvia"],
    [shard, blood, wing, turtle],
    thorn,
    "Use Reduvia Blood Blade at close range to connect with both the dagger and the projectile.",
  ),
  build(
    "Nightrider Flail",
    2,
    [4],
    "Strike Bleed",
    ["Nightrider Flail"],
    [axe, claw, turtle, ritual],
    spike,
    "Choose Keen affinity. Against stone or armored targets rely on strike damage, not bleed. Charge a heavy after a long recovery.",
    2,
  ),
  build(
    "Serpent Hunter",
    2,
    [3, 4],
    "Pierce Physical",
    ["Serpent-hunter"],
    [shard, axe, ritual, turtle],
    spike,
    "Use Great-Serpent Hunt from outside the lava against Rykard. Its extended reach is specific to this arena.",
    -8,
  ),
];
const swift = "Two-Headed Turtle Talisman",
  stance = "Rellana's Cameo",
  twoHand = "Two-Handed Sword Talisman";
export const shadowPresets = [
  build(
    "Milady",
    4,
    [4, 3],
    "Pierce Slash",
    ["Milady", "Ash of War: Wing Stance"],
    [stance, shard, wing, swift],
    thorn,
    "Choose Keen affinity. Hold Wing Stance until the Cameo activates, then use a leaping thrust against pierce openings or a light flurry for successive hits.",
    5,
  ),
  build(
    "Dragon-Hunter’s Great Katana",
    2,
    [4, 3],
    "Slash Bleed Pierce",
    ["Dragon-Hunter's Great Katana"],
    [shard, godfrey, twoHand, swift],
    green,
    "Charge Dragonwound Slash toward the head after a dragon lands. Use two-handed thrusts between openings; the Two-Handed Sword Talisman enhances normal attacks, not the skill.",
    4,
  ),
  build(
    "Impaler’s Spear",
    3,
    [4, 6],
    "Fire Pierce",
    ["Spear of the Impaler"],
    [shard, fire, "Spear Talisman", swift],
    fireT,
    "Counterattack with thrusts. Save Messmer’s Assault for a long opening and stop early if the target starts to retaliate.",
    6,
  ),
  build(
    "Rellana’s Twin Blades",
    1,
    [4, 5],
    "Magic Fire Slash",
    ["Rellana's Twin Blades"],
    [stance, shard, wing, swift],
    magicT,
    "Hold Moon-and-Fire Stance for the Cameo boost. This Intelligence split favors magic waves. Use the fire follow-up against magic-resistant enemies.",
    5,
  ),
  build(
    "Bloodfiend’s Arm",
    0,
    [7, 3],
    "Bleed Strike",
    ["Bloodfiend's Arm", "Ash of War: Royal Knight's Resolve"],
    [blood, axe, twoHand, swift],
    spike,
    "Use Blood affinity with the Black Whetblade. Two-hand the arm, activate Royal Knight’s Resolve and land charged heavy attacks during long openings.",
    6,
  ),
  build(
    "Backhand Blade",
    4,
    [4, 3],
    "Slash Pierce",
    ["Backhand Blade"],
    [wing, shard, ritual, swift],
    thorn,
    "Keep Blind Spot and choose Keen affinity. Use paired attacks to build the consecutive hit bonus and the skill to attack around guards.",
    4,
  ),
  build(
    "Dane’s Footwork",
    4,
    [4, 3],
    "Strike",
    ["Dane's Footwork", "Ash of War: Dryleaf Whirlwind"],
    ["Shattered Stone Talisman", shard, wing, swift],
    thorn,
    "Use Keen affinity and chain kicks during recovery windows. Dryleaf Whirlwind benefits from both the kicking and skill talismans.",
    5,
  ),
  build(
    "Euporia",
    5,
    [6, 4],
    "Holy Physical",
    ["Euporia"],
    ["Sacred Scorpion Charm", shard, wing, swift],
    "Holy-shrouding Cracked Tear",
    "Charge the twinblade’s luster on living targets with repeated hits, then release Euporia Vortex. Undead targets do not charge the blade.",
    5,
  ),
  build(
    "Fire Knight",
    3,
    [6],
    "Fire",
    ["Fire Knight's Seal", "Fire Serpent"],
    [fire, "Flock's Canvas Talisman", ritual, "Radagon Icon"],
    fireT,
    "Use Fire Serpent’s delayed tracking at medium range. The Fire Knight’s Seal boosts Messmer fire incantations.",
    5,
  ),
  build(
    "Golden Rings",
    5,
    [6],
    "Holy",
    ["Dryleaf Seal", "Multilayered Ring of Light"],
    [
      "Sacred Scorpion Charm",
      "Flock's Canvas Talisman",
      ritual,
      "Radagon Icon",
    ],
    "Holy-shrouding Cracked Tear",
    "Send the ring through a slow target during its recovery so the lingering hits connect. Dryleaf Seal strengthens Miquella’s incantations.",
    5,
  ),
  build(
    "Twin Moons",
    1,
    [5, 6],
    "Magic",
    ["Staff of the Great Beyond", "Rellana's Twin Moons", "Terra Magicus"],
    [magic, graven, ritual, "Radagon Icon"],
    magicT,
    "Stand inside Terra Magicus. Wait for a stagger or a long recovery before casting all three close-range shockwaves.",
    4,
  ),
];
const statIndex = (s) => short.indexOf(s.slice(0, 3).toUpperCase());
function custom(item) {
  const scale = (item.scale || [])
    .filter((s) => statIndex(s.name) >= 3 && "SABCDE".includes(s.scaling))
    .sort((a, b) => "SABCDE".indexOf(a.scaling) - "SABCDE".indexOf(b.scaling))
    .map((s) => statIndex(s.name))
    .slice(0, 2);
  const category = item.category;
  const type = /Hammer|hammer|Flail|Fist|Hand-to-Hand/.test(category)
    ? "Strike"
    : /Spear|Thrusting|Bow|bow|Ballista/.test(category)
      ? "Pierce"
      : /Katana|Curved|Claw|Reaper|Backhand/.test(category)
        ? "Slash"
        : "Physical";
  const ranged = /Bow|bow|Ballista/.test(category);
  const types = [...(item.elementOnly ? [] : [type]), ...(item.elements || [])];
  if (
    /Claws|Hookclaws|Fan[g]|Great Stars|Scavenger|Flamberge|Ghiza|Bloody|Morgott|Mohgwyn|Eleonora|Spiked|Morning Star|Star Fist|Bloodstained|Great Knife|Hand of Malenia|Cross-naginata/.test(
      item.name,
    ) &&
    !item.dlc &&
    item.name !== "Venomous Fang"
  )
    types.push("Bleed");
  return build(
    item.name,
    scale[0] === 5 ? 1 : scale[0] === 6 ? 5 : scale[0] === 3 ? 2 : 4,
    scale.length ? scale : [3, 4],
    types.join(" "),
    [item.name],
    ranged
      ? ["Arrow's Sting Talisman", "Arrow's Reach Talisman", ritual, turtle]
      : [ritual, turtle, claw, axe],
    green,
    "Inventory estimate based on weapon class and base scaling. " +
      (ranged
        ? "Use compatible ammunition against exposed weak spots."
        : "Use jumping attacks for short openings and charged heavies for longer ones.") +
      " Unique skills, damage proportions and infusions are not modeled.",
    -4,
  );
}
export function allocate(p, b) {
  const next = [...classes[p.origin].base];
  for (const name of b.core)
    for (const r of byName[name].req || []) {
      const i = statIndex(r.name);
      if (i >= 0) next[i] = Math.max(next[i], r.amount);
    }
  const needed = level(next),
    ready = next.every((n, i) => n <= p.stats[i]);
  let points = level(p.stats) - needed;
  const add = (i, target) => {
    const count = Math.max(0, Math.min(points, target - next[i]));
    next[i] += count;
    points -= count;
  };
  // Preserve durability, then use the first offensive soft caps before late-level spending.
  const [main, secondary] = b.scale,
    cast = main === 5 || main === 6;
  const budget = Math.max(0, points);
  add(0, Math.min(55, next[0] + Math.ceil(budget * 0.32)));
  add(2, Math.min(main === 3 ? 35 : 24, next[2] + Math.floor(budget * 0.12)));
  add(
    1,
    Math.min(
      cast ? 32 : 18,
      next[1] + Math.floor(budget * (cast ? 0.18 : 0.07)),
    ),
  );
  const offense = points;
  if (secondary)
    add(secondary, Math.min(45, next[secondary] + Math.floor(offense * 0.36)));
  add(main, 80);
  if (secondary) add(secondary, 80);
  add(0, 60);
  for (const i of new Set([...b.scale, 2, 1, 0, 3, 4, 5, 6, 7])) add(i, 99);
  return { next, needed, ready };
}
export function rank(p, includeExpansion = false) {
  const target = targetOf(p);
  const expansion =
    includeExpansion || target.dlc || p.owned.some((name) => byName[name]?.dlc);
  const available = presets.concat(
    shadowPresets.filter((b) => expansion || p.saved.includes(b.id)),
  );
  const options = available.concat(
    [...new Set([...p.owned, ...p.saved])]
      .map((n) => byName[n])
      .filter(
        (x) =>
          x?.group === "weapons" &&
          !/Staff|Seal|Torch/.test(x.category) &&
          !available.some((b) => b.id === x.name),
      )
      .map(custom),
  );
  return options
    .map((b) => {
      // Swap the stamina talisman rather than recommending both versions together.
      if (p.owned.includes(swift) && b.talismans.includes(turtle)) {
        b = {
          ...b,
          talismans: b.talismans.map((n) => (n === turtle ? swift : n)),
        };
      }
      const plan = allocate(p, b),
        [first, second] = b.scale;
      const hit = b.types.filter(
        (t) =>
          target.good.includes(t) ||
          (target.good.includes("Physical") &&
            ["Slash", "Strike", "Pierce"].includes(t)),
      );
      const avoid = b.types.filter((t) => target.bad.includes(t));
      const armor =
        b.types.includes("Bleed") && !target.bad.includes("Bleed")
          ? ["White Mask"]
          : b.types.includes("Rot") && !target.bad.includes("Rot")
            ? ["Mushroom Crown"]
            : b.talismans.includes(claw)
              ? ["Raptor's Black Feathers"]
              : b.id === "Moonveil"
                ? ["Spellblade's Pointed Hat"]
                : [];
      const physical =
        b.types.some((t) =>
          ["Slash", "Pierce", "Strike", "Physical"].includes(t),
        ) && b.id !== "Meteorite Staff";
      const buffs =
        plan.next[6] >= 25
          ? [
              b.tear,
              "Golden Vow (spell)",
              ...(b.core.includes(seal) ? [] : [seal]),
            ]
          : [b.tear, vow, "Dagger"];
      if ((physical || b.types.includes("Fire")) && plan.next[6] >= 15)
        buffs.push(
          flame,
          ...(b.core.includes(seal) || buffs.includes(seal) ? [] : [seal]),
        );
      else if (physical) buffs.push("Exalted Flesh");
      const gear = [
        ...new Set([...b.core, ...b.talismans, ...armor, ...buffs]),
      ];
      const owned = gear.filter((n) => p.owned.includes(n));
      const peak = Math.max(...p.stats.slice(3));
      const affinity =
        Math.min(
          22,
          (p.stats[first] + (second ? p.stats[second] * 0.45 : 0)) * 0.31,
        ) - Math.min(15, (peak - p.stats[first]) * 0.4);
      const matchup =
        Math.min(19, hit.length * 11) * (target.targets?.length ? 0.55 : 1);
      const penalty = avoid.reduce(
        (sum, t) =>
          sum +
          (t === b.types[0]
            ? 31
            : b.id === "Nightrider Flail" && t === "Bleed"
              ? 4
              : 17),
        0,
      );
      const dragonBonus =
        b.id === "Dragon-Hunter's Great Katana" &&
        /Bayle|Senessax|Drake|Dragon|Agheel|Greyll|Ekzykes|Smarag|Adula|Placidusax|Fortissax|Lansseax|Borealis/.test(
          target.name,
        ) &&
        !/Dragon-Man|Dragonkin|Dragonbarrow|Draconic Tree Sentinel/.test(
          target.name,
        )
          ? 22
          : 0;
      const bonus =
        [46, 95].includes(target.i) &&
        !target.enemy &&
        b.id === "Serpent-hunter"
          ? 60
          : 0;
      const score = Math.min(
        100,
        Math.max(
          1,
          Math.round(
            35 +
              b.power +
              affinity +
              (plan.ready ? 6 : 0) +
              matchup -
              penalty +
              (owned.includes(b.id) ? 6 : 0) +
              Math.min(7, owned.length * 1.4) +
              bonus +
              dragonBonus -
              Math.max(0, plan.needed - level(p.stats)) * 2,
          ),
        ),
      );
      return { ...b, ...plan, gear, armor, buffs, owned, hit, avoid, score };
    })
    .sort(
      (a, b) =>
        (a.needed > level(p.stats)) - (b.needed > level(p.stats)) ||
        b.score - a.score,
    );
}
