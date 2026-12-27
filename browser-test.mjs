import { chromium } from "playwright";
import assert from "node:assert/strict";
(async () => {
  const browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || undefined,
    headless: true,
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1366, height: 930 } });
    p.setDefaultTimeout(4500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    const text = async (s) => p.locator(s).first().innerText();
    await p.goto("http://127.0.0.1:5173", { waitUntil: "networkidle" });

    await click("Increase Vigor");
    assert.equal(await text(".level"), "126");
    await click("Save Rivers of Blood");
    await click("Saved Builds");
    assert.equal(await text("h3"), "Rivers of Blood");
    await p.locator(".cardBody").first().click();
    await click("Buffs");

    await p.getByText("Missing (", { exact: false }).click();
    await p.locator(".item button").first().click();
    await click("Respec");
    await click("Apply to planner");
    await click("Build Planner");
    assert.equal(await text(".level"), "126");
    await click("Inventory");
    await p.getByPlaceholder("Search all items").fill("Claymore");
    await p.locator(".grid button").first().click();
    await p.reload({ waitUntil: "networkidle" });
    await click("Inventory");
    await p.getByPlaceholder("Search all items").fill("Claymore");
    assert.equal(await p.locator(".grid .chosen").count(), 1);
    await click("Boss Guide");
    await p.getByPlaceholder("Search bosses").fill("Rennala");
    await p.locator(".grid button").first().click();
    assert.match(await text(".encounter"), /Rennala/);
    await p.locator(".encounter button").first().click();
    await p
      .locator("dialog .pick button")
      .filter({ hasText: "Limgrave" })
      .first()
      .click();
    await p.locator(".encounter button").last().click();
    await p
      .locator("dialog .pick button")
      .filter({ hasText: "Godrick Soldier" })
      .click();
    assert.match(await text(".encounter"), /Target Enemy/);
    await click("Filters");
    await click("Owned weapons");
    await click("Save Profile");
    await click("New profile");
    await p.getByLabel("Character name").fill("Astra");
    await click("Create profile");
    assert.equal(await text(".level"), "9");
    await p.locator(".classRow button").click();
    await p
      .locator("dialog .pick button")
      .filter({ hasText: "Astrologer" })
      .click();
    await click("Reset stats");
    await p.locator("dialog .primary").click();
    assert.equal(await text(".level"), "6");
    await p.locator(".profile").click();
    await p
      .locator("dialog .pick button")
      .filter({ hasText: "Tarnished" })
      .click();
    assert.equal(await text(".level"), "126");
    await click("Inventory");
    await p.getByLabel("Game content").selectOption("dlc");
    await p.getByLabel("Category").selectOption("talismans");
    assert.equal(await p.locator(".grid button").count(), 39);
    await p.getByPlaceholder("Search all items").fill("Rellanas cameo");
    await p.locator(".grid button").click();
    await click("Boss Guide");
    await p.getByLabel("Game content").selectOption("dlc");
    await p.getByPlaceholder("Search bosses").fill("Messmer the Impaler");
    await p.locator(".grid button").click();
    assert.match(await text(".encounter"), /Shadow Keep/);
    assert.match(await text(".encounter"), /Frostbite/);
    await p.locator(".encounter button").first().click();
    await p.getByLabel("Game content").selectOption("dlc");
    await p
      .locator("dialog .pick button")
      .filter({ hasText: "Jagged Peak" })
      .click();
    await p.locator(".encounter button").last().click();
    await p
      .locator("dialog .pick button")
      .filter({ hasText: "Bayle the Dread" })
      .click();
    await click("Filters");
    await click("Shadow of the Erdtree");
    assert.match(await text("h3"), /Dragon-Hunter/);
    await p.locator(".cardBody").first().click();
    await click("Respec");
    assert.equal(await p.locator(".allocation").count(), 8);
    await click("Close");
    await p.reload({ waitUntil: "networkidle" });
    assert.match(await text(".encounter"), /Bayle the Dread/);
    await click("Inventory");
    await p.getByPlaceholder("Search all items").fill("Rellana’s Cameo");
    assert.equal(await p.locator(".grid .chosen").count(), 1);
    await click("Build Planner");
    for (let width of [320, 375, 430, 768, 810, 1000, 1280]) {
      await p.setViewportSize({ width, height: 850 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow at " + width,
      );
      assert.deepEqual(
        await p.evaluate(() =>
          [...document.images]
            .filter((i) => i.complete && !i.naturalWidth)
            .map((i) => i.src),
        ),
        [],
      );
    }
    assert.deepEqual(errors, []);
    console.log("Flow passed");
  } finally {
    await browser.close();
  }
})();
