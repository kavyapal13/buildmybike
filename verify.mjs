import { chromium } from "playwright";
let browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ reducedMotion: "reduce" });
page.on("pageerror", console.error);
page.setDefaultTimeout(3000);
await page.goto("http://localhost:3000");
await page.waitForSelector("h1");
await page.evaluate(() => document.fonts.ready);
for (let width of [1920, 1440, 1024, 768, 390, 360]) {
  await page.setViewportSize({ width, height: width > 700 ? 1000 : 844 });
  await page.screenshot({ path: "/tmp/" + width + ".jpg" });
  console.log(
    width,
    await page.evaluate(() => document.documentElement.scrollWidth),
  );
}
const click = (s) => page.locator(s).first().click();
await click(".actions button");
await click(".card");
await click("input[type=checkbox]");
await click(".sheet .btn");
console.log(await page.locator("dialog").innerText());
await click("[aria-label^=Decrease]");
console.log(await page.locator("dialog").innerText());
await click(".sheet .btn");
await page
  .locator("form input")
  .evaluateAll((els) =>
    els.forEach((el, i) => (el.value = i === 1 ? "demo@example.com" : "Test")),
  );
await click("form button");
console.log(await page.locator("dialog").innerText());
await click(".bar button");
if (await page.locator(".hero .controls").count())
  throw Error("Unexpected hero carousel");
await click(".film-toggle");
await click(".film-toggle");
console.log(await page.locator("h1").innerText());
await click('[aria-label="Search"]');
await page.locator("input").fill("mint");
await click(".row .fav");
await click(".bar button");
await click('[aria-label="Wishlist"]');
console.log(await page.locator("dialog").innerText());
await click(".bar button");
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto("http://localhost:3000");
await page.evaluate(() => {
  document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
});
await page.waitForLoadState("networkidle");
await page.screenshot({ path: "/tmp/full.jpg", fullPage: true });
await browser.close();
