// Náhledy home stránky pro úvodní stránku (/): public/home/images/home-preview-{dark,light}.webp
// (používá src/components/start/StartPage.tsx). Po větší změně home je obnov — spusť proti
// běžícímu serveru (`npm run dev`):
//   node scripts/start-home-preview.mjs [baseUrl]      (výchozí http://localhost:3000)
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const executablePath = process.env.CHROME_PATH ?? "/usr/bin/chromium";
const browser = await chromium.launch({
  executablePath: existsSync(executablePath) ? executablePath : chromium.executablePath(),
  args: ["--no-sandbox"],
});

try {
  for (const colorScheme of ["dark", "light"]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme, locale: "cs-CZ" });
    await page.goto(`${base}/cs/home`, { waitUntil: "load" });
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" }); // ukazatel dev režimu
    await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(3500); // vstupní animace hero
    const png = await page.screenshot({ type: "png" });
    const out = fileURLToPath(new URL(`../public/home/images/home-preview-${colorScheme}.webp`, import.meta.url));
    const info = await sharp(png).webp({ quality: 80 }).toFile(out);
    console.log(`${out}  (${Math.round(png.length / 1024)} KB PNG → ${Math.round(info.size / 1024)} KB webp)`);
    await page.close();
  }
} finally {
  await browser.close();
}
