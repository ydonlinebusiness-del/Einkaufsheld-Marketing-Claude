import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const RENDER_HTML = resolve(__dirname, '../project/render-single.html');

export const SLIDESHOWS = {
  '1':  { slides: 7,  name: '1-problem-loesung' },
  '2':  { slides: 7,  name: '2-screenshot-liste' },
  '3':  { slides: 6,  name: '3-gemeinsame-listen' },
  '4':  { slides: 6,  name: '4-before-after' },
  '5':  { slides: 7,  name: '5-fuenf-gruende' },
  '6':  { slides: 7,  name: '6-ios-android' },
  '7':  { slides: 8,  name: '7-ein-tag' },
  '8':  { slides: 7,  name: '8-versteckte-features' },
  '9':  { slides: 7,  name: '9-einkaufen-falsch' },
  '10': { slides: 7,  name: '10-fuer-wen' },
};

export const FORMATS = {
  carousel: { w: 1080, h: 1350 },
  reel:     { w: 1080, h: 1920 },
};

export async function renderSlides({ slideshow, format, lang = 'de', outputDir }) {
  const ss = SLIDESHOWS[slideshow];
  const { w, h } = FORMATS[format];
  if (!ss) throw new Error(`Unknown slideshow: ${slideshow}`);

  mkdirSync(outputDir, { recursive: true });

  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const results = [];

  console.log(`Rendering SS${slideshow} (${ss.slides} slides) at ${w}×${h}...`);

  for (let n = 1; n <= ss.slides; n++) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: w, height: h });
    const url = `file://${RENDER_HTML}?ss=${slideshow}&n=${n}&w=${w}&h=${h}&lang=${lang}`;
    await page.goto(url);

    // Wait until the render signals it's ready (title set to 'ready')
    await page.waitForFunction(() => window.__ready === true, { timeout: 15000 });
    // Extra buffer for any final paint
    await page.waitForTimeout(200);

    const filename = `${String(n).padStart(2, '0')}-${ss.name}.png`;
    const filepath = join(outputDir, filename);
    await page.screenshot({ path: filepath, type: 'png', clip: { x: 0, y: 0, width: w, height: h } });
    await page.close();

    results.push({ n, filename, filepath });
    console.log(`  ✓ Slide ${n}/${ss.slides}: ${filename}`);
  }

  await browser.close();
  return results;
}
