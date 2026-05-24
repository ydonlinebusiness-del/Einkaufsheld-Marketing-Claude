import { SLIDESHOWS } from './render.mjs';

const SHOW_NAMES = {
  '1':  'Problem → Lösung',
  '2':  'Screenshot-Liste',
  '3':  'Gemeinsame Listen',
  '4':  'Vorher / Nachher',
  '5':  '5 Gründe',
  '6':  'iOS & Android',
  '7':  'Ein Tag mit Einkaufsheld',
  '8':  'Versteckte Features',
  '9':  'Du machst Einkaufen falsch',
  '10': 'Für wen ist Einkaufsheld?',
};

export function generateGallery(results, { lang = 'de', githubRepo = '' } = {}) {
  const passed = results.filter(r => r.check.ok).length;
  const failed = results.filter(r => !r.check.ok).length;
  const slideshows = [...new Set(results.map(r => r.ss))].sort((a, b) => +a - +b);
  const formats = [...new Set(results.map(r => r.fmt))];

  const byShow = {};
  for (const r of results) {
    byShow[r.ss] ??= {};
    byShow[r.ss][r.fmt] ??= [];
    byShow[r.ss][r.fmt].push(r);
  }

  const igDispatch = githubRepo
    ? `https://github.com/${githubRepo}/actions/workflows/post.yml`
    : '#';
  const ttDispatch = githubRepo
    ? `https://github.com/${githubRepo}/actions/workflows/post.yml`
    : '#';

  const navItems = slideshows.map(ss =>
    `<a href="#ss${ss}" class="${Object.values(byShow[ss]).flat().some(r => !r.check.ok) ? 'nav-fail' : ''}">SS ${ss}</a>`
  ).join('');

  const sectionHtml = slideshows.map(ss => {
    const allSlides = Object.values(byShow[ss]).flat();
    const ssFailed = allSlides.filter(r => !r.check.ok).length;
    const ssPassed = allSlides.filter(r => r.check.ok).length;

    const fmtSections = formats.filter(f => byShow[ss][f]).map(fmt => {
      const slides = byShow[ss][fmt];
      const cards = slides.map(r => {
        const imgPath = `./slides/ss${r.ss}-${r.fmt}/${r.filename}`;
        return `<div class="card ${r.check.ok ? 'card-ok' : 'card-fail'}">
  <a href="${imgPath}" target="_blank"><img src="${imgPath}" loading="lazy" alt="Slide ${r.n}" /></a>
  <div class="card-body">
    <span class="badge ${r.check.ok ? 'badge-ok' : 'badge-fail'}">${r.check.ok ? '✓ PASS' : '✗ FAIL'}</span>
    <span class="card-meta">Slide ${r.n} · ${r.check.sizeKB} KB · ${r.w}×${r.h}</span>
    ${r.check.issues.map(i => `<div class="issue">⚠ ${i}</div>`).join('')}
  </div>
</div>`;
      }).join('\n');

      return `<div class="fmt-section">
  <div class="fmt-label">${fmt.toUpperCase()} · ${slides[0].w}×${slides[0].h}</div>
  <div class="slide-grid">${cards}</div>
</div>`;
    }).join('\n');

    return `<section class="show" id="ss${ss}">
  <div class="show-head">
    <h3>SS ${ss} — ${SHOW_NAMES[ss] || `Slideshow ${ss}`}</h3>
    <span class="show-badge ${ssFailed ? 'badge-fail' : 'badge-ok'}">${ssFailed ? `✗ ${ssFailed} failed` : `✓ ${ssPassed} passed`}</span>
    <div class="show-actions">
      <a href="${igDispatch}?slideshow=${ss}" class="act-btn act-ig" target="_blank">📸 Post IG</a>
      <a href="${ttDispatch}?slideshow=${ss}" class="act-btn act-tt" target="_blank">🎵 Post TT</a>
    </div>
  </div>
  ${fmtSections}
</section>`;
  }).join('\n');

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>QA Gallery — Einkaufsheld</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;background:#0d0d0d;color:#e8e8e8}
a{color:inherit}

.topbar{background:#111;border-bottom:1px solid #222;padding:14px 24px;display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:100}
.topbar h1{font-size:16px;font-weight:700}
.topbar-stats{margin-left:auto;display:flex;gap:8px}
.stat{padding:4px 12px;border-radius:20px;font-size:12px;font-weight:700}
.stat-ok{background:#0d2e1c;color:#4ade80}
.stat-fail{background:#2e0d0d;color:#f87171}

nav{background:#0f0f0f;border-bottom:1px solid #1e1e1e;padding:8px 24px;display:flex;gap:6px;overflow-x:auto}
nav a{padding:5px 11px;border-radius:6px;font-size:12px;color:#777;text-decoration:none;white-space:nowrap;transition:all .15s}
nav a:hover{background:#1e1e1e;color:#fff}
nav a.nav-fail{color:#f87171}

.post-panel{margin:24px 24px 0;background:#151515;border:1px solid #222;border-radius:12px;padding:18px 22px}
.post-panel h3{font-size:14px;font-weight:700;margin-bottom:6px}
.post-panel p{font-size:12px;color:#666;margin-bottom:14px}
.post-panel-row{display:flex;gap:8px;flex-wrap:wrap}
.pp-btn{padding:7px 16px;border-radius:8px;font-size:12px;font-weight:600;text-decoration:none;color:#fff}
.pp-ig{background:#E85D3B}
.pp-ig:hover{background:#C74A2A}
.pp-tt{background:#111;border:1px solid #333}
.pp-tt:hover{background:#1e1e1e}

main{padding:24px;max-width:2000px;margin:0 auto}

.show{margin-bottom:48px}
.show-head{display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap}
.show-head h3{font-size:18px;font-weight:700}
.show-badge{padding:3px 10px;border-radius:10px;font-size:11px;font-weight:700}
.badge-ok{background:#0d2e1c;color:#4ade80}
.badge-fail{background:#2e0d0d;color:#f87171}
.show-actions{margin-left:auto;display:flex;gap:6px}
.act-btn{padding:5px 12px;border-radius:7px;font-size:12px;font-weight:600;text-decoration:none}
.act-ig{background:#E85D3B;color:#fff}
.act-tt{background:#111;border:1px solid #444;color:#fff}

.fmt-section{margin-bottom:20px}
.fmt-label{font-size:11px;font-weight:700;color:#555;letter-spacing:1.5px;margin-bottom:10px;text-transform:uppercase}

.slide-grid{display:flex;gap:10px;flex-wrap:wrap}
.card{border-radius:10px;overflow:hidden;background:#151515;border:2px solid transparent;flex:0 0 auto;width:160px}
.card-ok{border-color:#0d2e1c}
.card-fail{border-color:#2e0d0d}
.card img{display:block;width:100%;height:auto}
.card-body{padding:7px}
.badge{display:inline-block;padding:2px 7px;border-radius:4px;font-size:10px;font-weight:700}
.card-meta{display:block;font-size:10px;color:#555;margin-top:4px}
.issue{font-size:10px;color:#f87171;margin-top:3px}
</style>
</head>
<body>

<div class="topbar">
  <h1>🎯 Einkaufsheld · QA Gallery</h1>
  <div class="topbar-stats">
    <span class="stat stat-ok">✓ ${passed} passed</span>
    ${failed > 0 ? `<span class="stat stat-fail">✗ ${failed} failed</span>` : ''}
  </div>
</div>

<nav>${navItems}</nav>

<div class="post-panel">
  <h3>🚀 Ready to post? Trigger via GitHub Actions</h3>
  <p>Review slides above, then open the workflow to post an approved slideshow to your platforms.</p>
  <div class="post-panel-row">
    <a href="${igDispatch}" class="pp-btn pp-ig" target="_blank">📸 Post to Instagram →</a>
    <a href="${ttDispatch}" class="pp-btn pp-tt" target="_blank">🎵 Post to TikTok →</a>
  </div>
</div>

<main>
${sectionHtml}
</main>

</body>
</html>`;
}
