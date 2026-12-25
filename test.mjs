import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
import { mkdir } from "node:fs/promises";
const server = await preview({ preview: { port: 0, host: "127.0.0.1" } });
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(6500);
  const click = async (a) =>
    page
      .locator(
        ((await page.locator("dialog").isVisible()) ? "dialog " : "") +
          '[data-act="' +
          a +
          '"]',
      )
      .first()
      .click();
  const text = () => page.locator("article").innerText();
  const open = async () => {
    await page.goto("http://127.0.0.1:" + server.httpServer.address().port);
    await page.waitForSelector(".stats b");
    await page.waitForTimeout(650);
  };
  await open();
  await mkdir("docs", { recursive: true });
  await page.screenshot({ path: "docs/preview.png" });
  for (let a of ["nav1", "nav2", "nav3", "settings"]) {
    await click(a);
    assert.ok((await text()).length);
    await click("close");
  }
  await click("zone2");
  await click("search");
  await page.fill("input", "星海鲸");
  await click("w36");
  await click("like36");
  await click("close");
  await open();
  await click("nav3");
  assert.match(await text(), /星海鲸/);
  await click("close");
  await click("nav2");
  await click("tx0");
  assert.match(await text(), /模拟接收/);
  await click("close");
  await click("hide");
  await page.keyboard.press("Escape");
  await click("pause");
  await page.setViewportSize({ width: 390, height: 844 });
  await open();
  assert.ok(
    await page.evaluate(
      () =>
        document.body.scrollWidth <= 390 &&
        document.querySelector(".dock").getBoundingClientRect().right <= 390,
    ),
  );
  await page.screenshot({ path: "docs/mobile.png" });
  await page.locator('.tools [data-act="feed"]').click();
  assert.ok(await page.locator("aside").isVisible());
  assert.deepEqual(errors, []);
  console.log("Desktop, interactions, persistence and mobile passed");
} finally {
  await browser.close();
  server.httpServer.close();
}
