import { chromium } from "playwright";

const file = process.argv[2];
const shots = process.argv[3] || "shots";

const browser = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
page.on("pageerror", e => errs.push(String(e)));
await page.goto("file://" + file.replace(/\\/g, "/"), { waitUntil: "load" });
await page.waitForTimeout(1200);

const read = async (label) => {
  const t = await page.evaluate(() => document.body.innerText.replace(/\n+/g, " | ").slice(0, 460));
  console.log(`\n[${label}] ${t}`);
};

await read("initial");

// turn through all steps
for (const i of [2, 3, 4]) {
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${shots}/turn${i}.png` });
}
await read("turn4");

// presets
await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft");
for (const p of ["neet", "jee", "neet"]) {
  await page.click(`[data-preset="${p}"]`).catch(() => {});
  await page.waitForTimeout(700);
}
await read("preset-neet");
await page.screenshot({ path: `${shots}/preset.png` });

// vault
await page.click("#vaultTab");
await page.waitForTimeout(600);
await page.screenshot({ path: `${shots}/vault1.png` });
await page.click('.vtab[data-v="1"]'); await page.waitForTimeout(300);
await page.screenshot({ path: `${shots}/vault2.png` });
await page.click('.vtab[data-v="2"]'); await page.waitForTimeout(300);
await page.screenshot({ path: `${shots}/vault3.png` });
console.log("\nvault quiz options:", await page.locator(".opt").count());

// answer first quiz question (correct)
await page.locator(".opt").nth(0).click();
await page.waitForTimeout(1500);
await page.screenshot({ path: `${shots}/quiz.png` });
await read("after-quiz");

// trap
await page.click('.vtab[data-v="0"]');
await page.click("#loadTrap");
await page.waitForTimeout(1400);
await page.screenshot({ path: `${shots}/trap.png` });
await read("trap");

// fix
await page.click("#fixPill").catch(() => console.log("no fixPill"));
await page.waitForTimeout(600);

// drag the zinc float downward (should dilute the anode)
const box = await page.locator("#plate").boundingBox();
const fp = await page.evaluate(() => ({ x: L.zinc.floatX, y: floatYFor(L.zinc, pFromConc(state.concZn)) }));
console.log("float pos:", fp, "conc before:", await page.evaluate(() => state.concZn.toFixed(4)));
await page.mouse.move(box.x + fp.x, box.y + fp.y);
await page.waitForTimeout(150);
console.log("hover cursor:", await page.evaluate(() => document.getElementById("plate").style.cursor));
await page.mouse.down();
await page.mouse.move(box.x + fp.x, box.y + fp.y + 90, { steps: 10 });
await page.waitForTimeout(200);
console.log("conc during drag:", await page.evaluate(() => state.concZn.toFixed(4)));
await page.screenshot({ path: `${shots}/drag.png` });
await page.mouse.up();
await page.waitForTimeout(150);
console.log("conc after drag:", await page.evaluate(() => state.concZn.toFixed(4)), "E:", await page.evaluate(() => Ecell().toFixed(3)));

await page.keyboard.press("Escape");
await page.click("#vaultTab");
await page.waitForTimeout(500);
await page.screenshot({ path: `${shots}/final.png` });

console.log("\nconsole errors:", errs.length ? errs.slice(0, 6) : "none");
await browser.close();
