const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  page.on('console', msg => {
    if (msg.type() === 'error') console.log('BROWSER ERROR:', msg.text());
  });
  
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  
  try {
    await page.goto('http://localhost:4000/app/ofertas', { waitUntil: 'networkidle' });
    console.log("Navigated to ofertas");
  } catch(e) {
    console.log("Failed reaching localhost:4000", e);
  }
  
  // click
  try {
    const btn = await page.waitForSelector('button:has-text("Começar Grátis")', { timeout: 5000 });
    console.log("Found button, clicking...");
    await btn.click();
    await page.waitForTimeout(3000);
    console.log("URL after click:", page.url());
  } catch(e) {
    console.log('Click Failed:', e);
  }
  
  await browser.close();
})();
