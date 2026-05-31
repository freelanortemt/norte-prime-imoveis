import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "portfolio-assets");
const desktopDir = path.join(outDir, "desktop");
const mobileDir = path.join(outDir, "mobile");
const mockupsDir = path.join(outDir, "mockups");
const baseUrl = process.env.SITE_URL ?? "http://localhost:3000";

const created = [];

async function ensureDirs() {
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(desktopDir, { recursive: true });
  await fs.mkdir(mobileDir, { recursive: true });
  await fs.mkdir(mockupsDir, { recursive: true });
}

async function imageDataUrl(filePath) {
  const buffer = await fs.readFile(filePath);
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

async function waitForPage(page) {
  await page.waitForLoadState("domcontentloaded");
  await page.waitForFunction(async () => {
    const images = Array.from(document.images);
    await Promise.all(
      images.map((img) => {
        if (img.complete && img.naturalWidth > 0) return true;
        return new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      })
    );
    return true;
  }, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(900);
}

async function savePageScreenshot(page, target, options = {}) {
  await page.screenshot({ path: target, animations: "disabled", ...options });
  created.push(path.relative(root, target));
}

async function saveLocatorScreenshot(locator, target, options = {}) {
  await locator.screenshot({ path: target, animations: "disabled", ...options });
  created.push(path.relative(root, target));
}

async function makeMockup(browser, name, html, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2 });
  await page.setContent(html, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(600);
  const target = path.join(mockupsDir, name);
  await page.screenshot({ path: target, fullPage: true, animations: "disabled" });
  await page.close();
  created.push(path.relative(root, target));
}

function mockupBaseCSS() {
  return `
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #111111;
      background: #F6F5F2;
      -webkit-font-smoothing: antialiased;
    }
    .noise {
      position: fixed;
      inset: 0;
      pointer-events: none;
      opacity: .28;
      background-image: radial-gradient(circle at 1px 1px, rgba(17,17,17,.12) 1px, transparent 0);
      background-size: 5px 5px;
      mix-blend-mode: multiply;
    }
    .label {
      font-size: 15px;
      letter-spacing: .34em;
      text-transform: uppercase;
      color: rgba(17,17,17,.46);
      font-weight: 700;
    }
    .title {
      margin: 0;
      letter-spacing: -.075em;
      line-height: .84;
      font-weight: 650;
    }
    .device-shadow { box-shadow: 0 54px 160px rgba(17,17,17,.28); }
    .screen {
      overflow: hidden;
      background: #111;
      position: relative;
    }
    .screen img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  `;
}

function macbookMarkup(image) {
  return `
    <div class="mac device-shadow">
      <div class="screen"><img src="${image}" /></div>
      <div class="hinge"></div>
      <div class="base"></div>
    </div>
  `;
}

function iphoneMarkup(image) {
  return `
    <div class="phone device-shadow">
      <div class="island"></div>
      <div class="phone-screen screen"><img src="${image}" /></div>
    </div>
  `;
}

function ipadMarkup(image) {
  return `
    <div class="ipad device-shadow">
      <div class="ipad-screen screen"><img src="${image}" /></div>
    </div>
  `;
}

function deviceCSS() {
  return `
    .mac { width: 1540px; position: relative; margin: 0 auto; }
    .mac .screen { height: 965px; border: 18px solid #111; border-radius: 28px 28px 12px 12px; }
    .mac .hinge { height: 18px; width: 40%; margin: 0 auto; background: linear-gradient(90deg,#858585,#f5f5f5,#777); border-radius: 0 0 18px 18px; }
    .mac .base { height: 54px; background: linear-gradient(180deg,#efefef,#bcbcbc); border-radius: 0 0 52px 52px; transform: perspective(760px) rotateX(56deg); transform-origin: top; margin-top: -1px; }
    .phone { width: 390px; height: 844px; padding: 15px; border-radius: 58px; background: linear-gradient(145deg,#2B2B31,#070707 46%,#6d6d70); position: relative; }
    .phone-screen { width: 100%; height: 100%; border-radius: 44px; }
    .island { position: absolute; z-index: 4; top: 26px; left: 50%; width: 118px; height: 33px; transform: translateX(-50%); border-radius: 999px; background: #050505; }
    .ipad { width: 760px; height: 1040px; padding: 18px; border-radius: 42px; background: linear-gradient(145deg,#2B2B31,#0c0c0d 48%,#6f7075); }
    .ipad-screen { width: 100%; height: 100%; border-radius: 28px; }
  `;
}

async function generateMockups(browser) {
  const heroDesktop = await imageDataUrl(path.join(desktopDir, "hero-desktop.png"));
  const fullDesktop = await imageDataUrl(path.join(desktopDir, "fullpage-desktop.png"));
  const cardsDesktop = await imageDataUrl(path.join(desktopDir, "cards-desktop.png"));
  const mobileHome = await imageDataUrl(path.join(mobileDir, "mobile-home.png"));
  const mobileFull = await imageDataUrl(path.join(mobileDir, "fullpage-mobile.png"));

  await makeMockup(
    browser,
    "macbook-mockup.png",
    `<!doctype html><style>${mockupBaseCSS()}${deviceCSS()}
      body { width: 2400px; min-height: 1600px; display: grid; place-items: center; background:
        radial-gradient(circle at 75% 20%, rgba(200,169,107,.16), transparent 28%),
        linear-gradient(135deg,#F6F5F2,#EFECE6); }
      .caption { position: absolute; left: 135px; top: 120px; }
      .caption h1 { font-size: 108px; max-width: 740px; }
    </style><div class="noise"></div><div class="caption"><p class="label">Norte Prime Imoveis</p><h1 class="title">Desktop hero experience</h1></div>${macbookMarkup(heroDesktop)}`,
    { width: 2400, height: 1600 }
  );

  await makeMockup(
    browser,
    "iphone-mockup.png",
    `<!doctype html><style>${mockupBaseCSS()}${deviceCSS()}
      body { width: 1600px; min-height: 2000px; display: grid; place-items: center; background: #111111; color: white; }
      .phone { transform: scale(1.6); }
      .caption { position: absolute; left: 120px; bottom: 128px; color: white; }
      .caption h1 { font-size: 96px; max-width: 720px; }
      .label { color: rgba(200,169,107,.78); }
    </style><div class="caption"><p class="label">Mobile interface</p><h1 class="title">Private real estate, palm sized.</h1></div>${iphoneMarkup(mobileHome)}`,
    { width: 1600, height: 2000 }
  );

  await makeMockup(
    browser,
    "ipad-mockup.png",
    `<!doctype html><style>${mockupBaseCSS()}${deviceCSS()}
      body { width: 1800px; min-height: 1500px; display: grid; place-items: center; background:
        linear-gradient(120deg,#EFECE6,#F6F5F2 52%,#D9D9D6); }
      .ipad { transform: rotate(-3deg); }
      .caption { position: absolute; right: 110px; top: 128px; max-width: 500px; }
      .caption h1 { font-size: 86px; }
    </style><div class="noise"></div><div class="caption"><p class="label">Editorial tablet</p><h1 class="title">Large visual storytelling.</h1></div>${ipadMarkup(fullDesktop)}`,
    { width: 1800, height: 1500 }
  );

  await makeMockup(
    browser,
    "behance-composition.png",
    `<!doctype html><style>${mockupBaseCSS()}${deviceCSS()}
      body { width: 2600px; min-height: 1800px; overflow: hidden; background:
        radial-gradient(circle at 70% 15%, rgba(200,169,107,.18), transparent 26%),
        linear-gradient(135deg,#F6F5F2 0%,#EFECE6 44%,#D9D9D6 100%); }
      .wrap { position: relative; width: 100%; height: 1800px; }
      .mac { position: absolute; left: 190px; top: 520px; width: 1520px; }
      .phone { position: absolute; right: 360px; top: 440px; transform: scale(1.08) rotate(4deg); z-index: 4; }
      .ipad { position: absolute; right: 180px; bottom: 110px; transform: scale(.58) rotate(-5deg); z-index: 2; opacity: .98; }
      .caption { position: absolute; left: 180px; top: 140px; }
      .caption h1 { font-size: 154px; max-width: 1120px; }
      .meta { position: absolute; right: 190px; top: 165px; width: 370px; font-size: 24px; line-height: 1.55; color: rgba(17,17,17,.56); }
    </style><div class="noise"></div><div class="wrap"><div class="caption"><p class="label">Behance case study</p><h1 class="title">Norte Prime Imoveis</h1></div><p class="meta">A cinematic landing page system for luxury real estate branding, built for senior design portfolio presentation.</p>${macbookMarkup(heroDesktop)}${iphoneMarkup(mobileHome)}${ipadMarkup(mobileFull)}</div>`,
    { width: 2600, height: 1800 }
  );

  await makeMockup(
    browser,
    "editorial-minimal-mockup.png",
    `<!doctype html><style>${mockupBaseCSS()}
      body { width: 2200px; min-height: 1500px; background:#F6F5F2; padding: 130px; }
      .grid { display:grid; grid-template-columns: 1fr .58fr; gap: 54px; align-items:end; height: 100%; }
      .panel { box-shadow: 0 45px 120px rgba(17,17,17,.14); overflow:hidden; background:#111; }
      .panel img { display:block; width:100%; height:100%; object-fit:cover; }
      .big { height: 980px; }
      .side { height: 620px; }
      h1 { font-size: 122px; margin: 0 0 80px; max-width: 1200px; }
    </style><div class="noise"></div><h1 class="title">Editorial luxury real estate interface.</h1><div class="grid"><div class="panel big"><img src="${fullDesktop}" /></div><div class="panel side"><img src="${cardsDesktop}" /></div></div>`,
    { width: 2200, height: 1500 }
  );

  await makeMockup(
    browser,
    "light-premium-mockup.png",
    `<!doctype html><style>${mockupBaseCSS()}${deviceCSS()}
      body { width: 2200px; min-height: 1500px; display:grid; place-items:center; background:
        linear-gradient(180deg,#FFFFFF,#F6F5F2 60%,#EFECE6); }
      .mac { width: 1420px; transform: translateY(70px); }
      .caption { position:absolute; left:120px; top:115px; }
      .caption h1 { font-size: 104px; max-width: 760px; }
    </style><div class="noise"></div><div class="caption"><p class="label">Light premium frame</p><h1 class="title">Clean, global, quiet luxury.</h1></div>${macbookMarkup(fullDesktop)}`,
    { width: 2200, height: 1500 }
  );

  await makeMockup(
    browser,
    "cinematic-mockup.png",
    `<!doctype html><style>${mockupBaseCSS()}${deviceCSS()}
      body { width: 2400px; min-height: 1500px; display:grid; place-items:center; background:#050505; color:white; overflow:hidden; }
      body::before, body::after { content:""; position:fixed; left:0; right:0; height:94px; background:#000; z-index:5; }
      body::before { top:0; } body::after { bottom:0; }
      .mac { width: 1640px; transform: translateY(40px); }
      .caption { position:absolute; left:120px; bottom:150px; z-index:6; }
      .caption h1 { font-size: 112px; max-width: 900px; }
      .label { color: rgba(200,169,107,.78); }
    </style><div class="caption"><p class="label">Cinematic portfolio crop</p><h1 class="title">Designed for the first impression.</h1></div>${macbookMarkup(heroDesktop)}`,
    { width: 2400, height: 1500 }
  );
}

async function main() {
  await ensureDirs();
  const browser = await chromium.launch({ headless: true });

  const desktop = await browser.newPage({
    viewport: { width: 1920, height: 1200 },
    deviceScaleFactor: 2
  });
  await desktop.goto(baseUrl);
  await waitForPage(desktop);
  await saveLocatorScreenshot(desktop.locator("section").first(), path.join(desktopDir, "hero-desktop.png"));
  await savePageScreenshot(desktop, path.join(desktopDir, "fullpage-desktop.png"), { fullPage: true });
  await saveLocatorScreenshot(desktop.locator("#imoveis"), path.join(desktopDir, "cards-desktop.png"));
  await saveLocatorScreenshot(desktop.locator("#experiencia"), path.join(desktopDir, "premium-section-desktop.png"));
  await saveLocatorScreenshot(desktop.locator("#contato"), path.join(desktopDir, "cta-desktop.png"));
  await saveLocatorScreenshot(desktop.locator("footer"), path.join(desktopDir, "footer-desktop.png"));
  await desktop.close();

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true
  });
  await mobile.goto(baseUrl);
  await waitForPage(mobile);
  await savePageScreenshot(mobile, path.join(mobileDir, "mobile-home.png"));
  await saveLocatorScreenshot(mobile.locator("section").first(), path.join(mobileDir, "hero-mobile.png"));
  await mobile.evaluate(() => window.scrollTo(0, Math.round(window.innerHeight * 0.92)));
  await mobile.waitForTimeout(500);
  await savePageScreenshot(mobile, path.join(mobileDir, "scroll-mobile.png"));
  await mobile.locator("#imoveis").scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(600);
  await savePageScreenshot(mobile, path.join(mobileDir, "cards-mobile.png"));
  await mobile.goto(baseUrl);
  await waitForPage(mobile);
  await mobile.locator(".mobile-menu summary").click();
  await mobile.waitForTimeout(500);
  await savePageScreenshot(mobile, path.join(mobileDir, "menu-mobile.png"));
  await mobile.goto(baseUrl);
  await waitForPage(mobile);
  await savePageScreenshot(mobile, path.join(mobileDir, "fullpage-mobile.png"), { fullPage: true });
  await mobile.close();

  await generateMockups(browser);
  await browser.close();

  await fs.writeFile(path.join(outDir, "manifest.json"), JSON.stringify({ created }, null, 2));
  console.log(created.join("\n"));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
