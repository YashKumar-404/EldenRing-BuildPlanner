import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import {
  stats,
  items,
  byName,
  classes,
  areas,
  profile,
  level,
  archetype,
  bosses,
} from "./world.js";
import { presets, shadowPresets, rank, allocate, locations } from "./engine.js";

test("local artwork exists for all inventory items, classes, regions and encounters", () => {
  assert.equal(items.length, new Set(items.map((x) => x.name)).size);
  for (const x of [
    ...items,
    ...classes,
    ...areas,
    ...areas.flatMap((a) => a.targets),
  ]) {
    assert.ok(x.name && existsSync("public" + x.image), x.name + " " + x.image);
  }
  for (const b of rank(profile(true), true))
    for (const n of b.gear) assert.ok(byName[n] && locations[n], n);
});
test("respec respects class, level, equipment and 99 cap across all classes", () => {
  for (const [i, c] of classes.entries()) {
    assert.equal(level(c.base), +c.stats.level);
    for (const points of [
      0,
      1,
      5,
      15,
      41,
      80,
      100,
      150,
      250,
      500,
      713 - level(c.base),
    ]) {
      let left = points;
      const p = {
        ...profile(),
        origin: i,
        stats: c.base.map((v) => {
          const use = Math.min(left, 99 - v);
          left -= use;
          return v + use;
        }),
      };
      for (const b of [...presets, ...shadowPresets]) {
        const { next, needed } = allocate(p, b);
        assert.equal(level(next), Math.max(needed, level(p.stats)), b.title);
        assert.ok(
          next.every(
            (n, j) => Number.isInteger(n) && n >= c.base[j] && n <= 99,
          ),
        );
        for (const n of b.core)
          for (const r of byName[n].req || []) {
            if (r.amount)
              assert.ok(
                next[
                  stats.findIndex((s) => s.startsWith(r.name.slice(0, 3)))
                ] >= r.amount,
                n,
              );
          }
      }
    }
  }
});
test("all owned weapons rank without broken loadouts", () => {
  const p = profile(true);
  p.owned = items.map((x) => x.name);
  const list = rank(p);
  assert.ok(list.length > 260);
  for (const b of list) {
    assert.ok(b.score > 0 && b.score <= 100, b.title);
    assert.equal(new Set(b.gear).size, b.gear.length, b.title);
    for (const n of b.gear) assert.ok(byName[n], n);
  }
});
test("Shadow inventory, region indexes and encounters remain independent of base profiles", () => {
  const sample = profile(true);
  assert.equal(areas[sample.area].name, "Miquella's Haligtree");
  assert.equal(
    areas.findIndex((x) => x.dlc),
    18,
  );
  const dlc = items.filter((x) => x.dlc);
  assert.equal(dlc.filter((x) => x.group === "talismans").length, 39);
  assert.equal(
    dlc.filter((x) => x.group === "weapons" || x.group === "shields").length,
    102,
  );
  for (const name of [
    "Scadutree Fragment",
    "Revered Spirit Ash",
    "Rellana's Cameo",
    "Milady",
    "Messmer's Orb",
    "Hefty Furnace Pot",
    "Black Steel Greatshield",
  ])
    assert.ok(byName[name].dlc, name);
  for (const a of areas.filter((a) => a.dlc)) {
    assert.equal(areas[a.index], a);
    for (const t of a.targets) {
      assert.equal(t.region, a.index);
      assert.ok(t.dlc && t.good.length);
      assert.ok(!t.bad.some((k) => t.good.includes(k)));
    }
  }
  const bayle = bosses.find((x) => x.name === "Bayle the Dread");
  assert.equal(
    rank({ ...sample, area: bayle.region, target: bayle.name })[0].id,
    "Dragon-Hunter's Great Katana",
  );
  assert.ok(rank(sample).every((b) => !byName[b.id].dlc));
  assert.ok(
    rank({ ...sample, saved: ["Milady"] }).some((b) => b.id === "Milady"),
  );
  assert.ok(
    rank({ ...sample, owned: ["Great Katana"] })
      .find((b) => b.id === "Great Katana")
      .types.includes("Bleed"),
  );
});
test("target, stats and gear alter the recommendations", () => {
  const p = profile(true);
  assert.equal(archetype(p.stats), "Dexterity / Arcane");
  assert.equal(rank(p)[0].id, "Rivers of Blood");
  for (const b of bosses) {
    const list = rank({ ...p, area: b.region, target: b.name });
    if (b.name === "Elden Beast") assert.ok(!list[0].types.includes("Bleed"));
    if (b.name.startsWith("Rykard")) assert.equal(list[0].id, "Serpent-hunter");
    if (b.name.startsWith("Radagon of"))
      assert.ok(list[0].hit.includes("Strike"));
  }
  const q = profile();
  q.stats = [50, 35, 20, 12, 18, 75, 8, 8];
  assert.equal(archetype(q.stats), "Intelligence");
  assert.equal(rank(q)[0].scale[0], 5);
  const before = rank(q).find((b) => b.id === "Moonveil").score;
  q.owned = ["Moonveil", "Claymore"];
  assert.ok(rank(q).find((b) => b.id === "Moonveil").score > before);
  assert.ok(rank(q).some((b) => b.id === "Claymore"));
});
