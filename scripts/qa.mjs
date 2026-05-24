import { renderSlides, SLIDESHOWS, FORMATS } from './render.mjs';
import { generateGallery } from './gallery.mjs';
import { mkdirSync, writeFileSync, readFileSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const LANG        = process.env.QA_LANG      || 'de';
const SS_FILTER   = process.env.QA_SLIDESHOW || 'all';
const FMT_FILTER  = process.env.QA_FORMAT    || 'carousel';
const GITHUB_REPO = process.env.GITHUB_REPOSITORY || '';

function checkPNG(filepath, expectedW, expectedH) {
  const issues = [];

  let stat;
  try {
    stat = statSync(filepath);
  } catch {
    return { ok: false, issues: ['File missing or unreadable'], sizeKB: 0 };
  }

  const sizeKB = Math.round(stat.size / 1024);
  if (sizeKB < 10) issues.push(`File too small (${sizeKB} KB) — likely blank or error`);
  if (sizeKB > 8000) issues.push(`File very large (${sizeKB} KB)`);

  try {
    const buf = readFileSync(filepath);
    // PNG magic bytes
    if (buf[0] !== 0x89 || buf[1] !== 0x50 || buf[2] !== 0x4e || buf[3] !== 0x47) {
      issues.push('Invalid PNG magic bytes');
    } else {
      const w = buf.readUInt32BE(16);
      const h = buf.readUInt32BE(20);
      if (w !== expectedW) issues.push(`Width ${w} ≠ ${expectedW}`);
      if (h !== expectedH) issues.push(`Height ${h} ≠ ${expectedH}`);
    }
  } catch (e) {
    issues.push(`Could not read PNG header: ${e.message}`);
  }

  return { ok: issues.length === 0, issues, sizeKB };
}

async function main() {
  const outputDir = join(__dirname, '../qa-output');
  const slidesDir = join(outputDir, 'slides');
  mkdirSync(slidesDir, { recursive: true });

  const slideshows = SS_FILTER === 'all'
    ? Object.keys(SLIDESHOWS)
    : SS_FILTER.split(',').map(s => s.trim()).filter(s => SLIDESHOWS[s]);
  const formats = FMT_FILTER === 'all'
    ? Object.keys(FORMATS)
    : FMT_FILTER.split(',').map(s => s.trim()).filter(s => FORMATS[s]);

  if (!slideshows.length) throw new Error(`No valid slideshows in QA_SLIDESHOW="${SS_FILTER}"`);
  if (!formats.length) throw new Error(`No valid formats in QA_FORMAT="${FMT_FILTER}"`);

  console.log('═══════════════════════════════════════════════');
  console.log('  Einkaufsheld — QA Pipeline');
  console.log(`  Slideshows: ${slideshows.join(', ')}`);
  console.log(`  Formats:    ${formats.join(', ')}`);
  console.log(`  Language:   ${LANG}`);
  console.log('═══════════════════════════════════════════════\n');

  const results = [];

  for (const ss of slideshows) {
    for (const fmt of formats) {
      const { w, h } = FORMATS[fmt];
      const ssDir = join(slidesDir, `ss${ss}-${fmt}`);

      console.log(`\n▶ Slideshow ${ss} · ${fmt} (${w}×${h})`);
      let files;
      try {
        files = await renderSlides({ slideshow: ss, format: fmt, lang: LANG, outputDir: ssDir });
      } catch (e) {
        console.error(`  ✗ Render failed: ${e.message}`);
        results.push({ ss, fmt, n: 0, filename: 'render-error', filepath: '', check: { ok: false, issues: [e.message], sizeKB: 0 }, w, h });
        continue;
      }

      for (const { n, filename, filepath } of files) {
        const check = checkPNG(filepath, w, h);
        const relPath = filepath.replace(outputDir + '/', '');
        results.push({ ss, fmt, n, filename, filepath: relPath, check, w, h });
        const icon = check.ok ? '✓' : '✗';
        const issues = check.issues.length ? `  ← ${check.issues.join('; ')}` : '';
        console.log(`  ${icon} Slide ${n}: ${filename} (${check.sizeKB} KB)${issues}`);
      }
    }
  }

  // Summary
  const passed = results.filter(r => r.check.ok).length;
  const failed = results.filter(r => !r.check.ok).length;
  console.log(`\n${'═'.repeat(47)}`);
  console.log(`  QA Result: ${passed} passed · ${failed} failed`);
  console.log('═'.repeat(47));

  // Generate gallery
  const gallery = generateGallery(results, { lang: LANG, githubRepo: GITHUB_REPO });
  writeFileSync(join(outputDir, 'index.html'), gallery);
  console.log(`\n📁 Gallery: ${outputDir}/index.html`);

  // Write JSON report for CI
  const report = {
    timestamp: new Date().toISOString(),
    lang: LANG,
    passed,
    failed,
    results: results.map(r => ({
      ss: r.ss,
      fmt: r.fmt,
      n: r.n,
      filename: r.filename,
      ok: r.check.ok,
      sizeKB: r.check.sizeKB,
      issues: r.check.issues,
    })),
  };
  writeFileSync(join(outputDir, 'report.json'), JSON.stringify(report, null, 2));

  if (failed > 0) {
    console.error(`\n✗ QA FAILED — ${failed} slide(s) need attention.`);
    process.exit(1);
  }

  console.log('\n✅ All slides passed QA.');
}

main().catch(err => {
  console.error('\n✗ QA error:', err.message);
  process.exit(1);
});
