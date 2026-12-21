// Run with Node and Playwright. Only public illustrative examples are loaded.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const openPage = (page, name) =>
  page.goto(pathToFileURL(path.join(__dirname, name + ".html")).href);
async function testPreview(page) {
  await openPage(page, "index");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await page.waitForURL("**#content");
  assert(page.url().endsWith("#content"));
  for (const i of [2, 1, 0]) {
    const tab = page.locator(".picker button").nth(i);
    await tab.focus();
    await page.keyboard.press("Enter");
    assert.equal(await tab.getAttribute("aria-pressed"), "true");
    assert(await page.locator("#sample" + i).isVisible());
    assert.equal(await page.locator(".preview:visible").count(), 1);
  }
}
async function testReview(page) {
  await openPage(page, "demo");
  const open = page.getByRole("button", { name: "Open Group session" });
  await open.click();
  assert(await page.locator("#action").isDisabled());
  await page.keyboard.press("Escape");
  assert(await open.evaluate((e) => document.activeElement === e));
  await open.press("Enter");
  await page.fill("#size", "22");
  await page.fill("#note", "Practice listening in pairs next time.");
  await page.click("#action");
  assert.equal(
    await page.locator("[aria-current=step]").innerText(),
    "Approve",
  );
  await page.selectOption("#role", { index: 1 });
  await open.click();
  assert(await page.locator("#note").evaluate((e) => e.readOnly));
  await page.click("#action");
  await page.click("#report");
  assert.match(await page.innerText("#results"), /31 attendance entries/);
  await page.click("#reset");
  assert(!(await page.isVisible("#report")));
}
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
  });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(5000);
    await page.route("https://**", (route) => route.abort());
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const width of [320, 375, 390, 600, 760, 768, 820, 1024, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      for (const name of ["index", "training", "portal", "proames", "funding", "demo"]) {
        await openPage(page, name);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          name + " at " + width,
        );
        if (name === "training") {
          assert.equal(await page.locator(".catalog li").count(), 5);
          assert.match(await page.innerText("#mentorship"), /Pushing Forward: A New Beginning/);
          assert.match(await page.innerText("#programs"), /Little Ripples/);
        }
        if (name === "index") {
          assert.equal(await page.locator("#work .project").count(), 5);
          assert.match(await page.innerText("#story"), /Digital equity/);
        }
        if (name === "funding") {
          await page.locator("input").last().check();
          assert.match(await page.innerText("#decision"), /Ready/);
          await page.locator("input").first().uncheck();
          assert.match(await page.innerText("#decision"), /Reconsider/);
        }
        if (name === "proames") {
          await page.selectOption("#role", { index: 1 });
          assert(await page.isVisible("#extra"));
          await page.selectOption("#role", { index: 0 });
          assert(!(await page.isVisible("#extra")));
        }
      }
      await testPreview(page);
      await testReview(page);
      console.log(width, "passed");
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
