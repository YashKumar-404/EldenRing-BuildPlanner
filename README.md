# Graceforge — Elden Ring Build Planner

A responsive, browser-local companion for Elden Ring and Shadow of the Erdtree. No account or API key is required.

## Run

Use Node.js 22.12+ (tested with Node 24). Run `npm ci` and `npm run dev`, then open the URL Vite prints. To build static files, run `npm run build`; use `npm run preview` to inspect the production build. Serve from the site root on localhost or HTTPS.

## Plan a character

- The initial Tarnished profile is an editable level-125 example. Use the profile menu → New profile for an empty inventory. Pick a starting class and use Reset stats to start at that class’s minimums. Otherwise class changes keep current values where legal.
- Type attributes or use the stepper controls. Rune level is their sum minus 79. The strongest offensive attributes determine the displayed archetype.
- Choose a region for general advice, then select a nearby enemy or search for a boss. Choosing a boss from another region also switches the area.
- Mark gear in Inventory. Open a ranked card to see the loadout, buff order, same-level respec and missing gear locations. Applying a respec changes only the planner. Bookmarks are live recommendations, not frozen copies.
- Profiles, inventory and bookmarks are saved in local storage for this browser and origin. Clearing site data removes them. There is no cloud synchronization.

## Shadow of the Erdtree

Choose **All content → Shadow of the Erdtree** in Inventory, Boss Guide, Current Area, or Target Boss to browse the expansion. The gold DLC label identifies expansion content. Selecting a DLC area or owning DLC gear adds expansion recommendations alongside base-game options. Use **Filters → Shadow of the Erdtree** for just expansion builds, even before collecting any of the gear.

The [expansion catalog](./shadow.json) adds 599 illustrated entries: 92 weapons, 10 shields, 39 talismans, 145 armor pieces, 42 spells and incantations, 25 Ashes of War, 20 spirit ashes and 226 other items. [Expansion areas](./shadow-areas.json) add 17 regions and 43 boss selections, counting repeat encounters and separate phase options for Messmer and Radahn. Inventory ownership is a checklist; fragment counts and blessing levels are not modeled.

## Scope and model

The [catalog](./catalog.json) and [world data](./world.js) provide 2,320 illustrated inventory entries, 35 regions and 148 boss selections plus selected regular enemies. This is a curated guide, not an exhaustive database. Some bosses occur in multiple regions.

The [ranking engine](./engine.js) evaluates 22 base-game and 11 expansion setups and generates additional estimates for owned non-catalyst weapons other than torches. Only gear that participates in a setup contributes to its ranking. Equipment that can be reached at the current level comes first. Match is a heuristic, not measured DPS: it combines a preset rating, offensive stats, requirements, ownership, favorable damage/status types and resistance penalties. Special cases favor Serpent-Hunter in its intended arena and Dragon-Hunter’s Great Katana against dragons. Matchup tags are tactical suggestions, not exact negation values. Resists includes immunities. Weapon upgrades, individual motion values, phase changes, equip load and patch-specific defense formulas aren't simulated.

Respecs start at class and core gear requirements, reserve points for survival and resource stats, then distribute remaining points to scaling stats and finally other attributes up to 99. If the required minimum exceeds the player's level, the app displays the required level instead of enabling an invalid respec.

## Verification

- `npm test` runs catalog integrity, allocation, ranking and inventory checks.
- With the local server running at http://127.0.0.1:5173, run `npx playwright install chromium` then `npm run test:browser`. Alternatively set `BROWSER_CHANNEL=msedge` to use installed Edge. The test uses an isolated browser context.

## Sources

Game data and thumbnails adapted from [deliton/eldenring-api](https://github.com/deliton/eldenring-api); supplemental region, boss and incantation thumbnails from [Elden Ring Wiki](https://eldenring.wiki.fextralife.com/). Expansion names and icons use [Roundtable Hold](https://github.com/RoundtableHold/roundtablehold.github.io) and the Elden Ring Wiki. Expansion armament requirements, base scaling and selected encounter matchups reference [Elden Ring Calculator](https://github.com/kideuler/Elden-Ring-Calculator), with spell requirements also checked against [Eldenpedia](https://eldenring.wiki.gg/wiki/Mass_of_Putrescence). Landscape and archetype illustrations are generated artwork. Fonts are bundled via Fontsource; icons use Lucide. This is an unofficial fan tool, not affiliated with FromSoftware or Bandai Namco. Game imagery, names and other third-party content remain the property of their respective owners and are not relicensed by the project license.
