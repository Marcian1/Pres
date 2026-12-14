// Usage: node shoot.js <baseUrl> <outDir> <jsonSteps>
// steps: [{name, nav?: "menu text", click?: ["text", ...], wait?: ms, fullPage?: bool, js?: "code"}]
const { chromium } = require('C:/Users/DELL/Mendix/Atlas_Light/e2e/node_modules/playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const [base, outDir, stepsFile, loginUser, loginPass] = process.argv.slice(2);
  const steps = JSON.parse(fs.readFileSync(stepsFile, 'utf8'));
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 });
  await page.goto(base, { waitUntil: 'networkidle' });
  if (loginUser) {
    if (!(await page.locator('#usernameInput').count())) await page.goto(base + 'login.html', { waitUntil: 'networkidle' });
    await page.fill('#usernameInput', loginUser);
    await page.fill('#passwordInput', loginPass);
    await page.click('#loginButton');
    await page.waitForLoadState('networkidle');
  }
  await page.waitForTimeout(2500);
  for (const s of steps) {
    try {
      if (s.goto) { await page.goto(base + s.goto, { waitUntil: 'networkidle' }); await page.waitForTimeout(2000); }
      if (s.nav) {
        await page.locator('.mx-navbar a, nav a, .navbar a, .mx-navigationtree a', { hasText: s.nav }).first().click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(1500);
      }
      for (const c of s.click || []) {
        await page.getByText(c, { exact: false }).first().click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(1200);
      }
      if (s.js) { const r = await page.evaluate(s.js); if (r !== undefined) console.log("JS", JSON.stringify(r)); await page.waitForTimeout(1500); }
      if (s.type) { await page.keyboard.type(s.type, { delay: 60 }); await page.waitForTimeout(2500); }
      if (s.wait) await page.waitForTimeout(s.wait);
      if (s.name) {
        const file = path.join(outDir, s.name + '.png');
        const opts = { path: file, fullPage: !!s.fullPage }; if (s.clip) opts.clip = s.clip; if (s.clipLeft) { const vs = page.viewportSize(); opts.clip = { x: s.clipLeft, y: 0, width: vs.width - s.clipLeft, height: vs.height }; } await page.screenshot(opts);
        console.log('saved', file);
      }
    } catch (e) {
      console.log('FAILED', s.name, e.message.split('\n')[0]);
    }
  }
  await browser.close();
})();
