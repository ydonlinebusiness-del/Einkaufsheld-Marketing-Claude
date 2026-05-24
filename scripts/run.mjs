import { renderSlides, SLIDESHOWS, FORMATS } from './render.mjs';
import { uploadAndGetUrls } from './github-host.mjs';
import { createCarouselPost } from './instagram.mjs';
import { createPhotoPost as createTikTokPost } from './tiktok.mjs';
import { rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Platform → optimal format mapping (drives rendering automatically)
const PLATFORM_FORMAT = {
  instagram: 'carousel',  // 4:5  · 1080×1350 — carousel feed post
  tiktok:    'reel',      // 9:16 · 1080×1920 — photo slideshow (fills screen)
};

// ── Config from environment ─────────────────────────────────────────
const IG_USER_ID  = process.env.INSTAGRAM_USER_ID;
const IG_TOKEN    = process.env.INSTAGRAM_ACCESS_TOKEN;
const TT_TOKEN    = process.env.TIKTOK_ACCESS_TOKEN;
const GH_TOKEN    = process.env.GITHUB_TOKEN;
const GH_REPO     = process.env.GITHUB_REPOSITORY;

const SLIDESHOW   = process.env.SLIDESHOW || '5';
const LANG        = process.env.LANG      || 'de';
const PLATFORMS   = (process.env.PLATFORMS || 'instagram').toLowerCase().split(',').map(s => s.trim());
const CAPTION     = process.env.CAPTION   || defaultCaption(SLIDESHOW, LANG);

function defaultCaption(ss, lang) {
  const de = {
    '1':  '🛒 Kennst du das? Im Laden stehen und den Zettel vergessen. Nie wieder mit Einkaufsheld. Gratis laden ↓\n\n#einkaufen #organisation #haushalt #einkaufsheld #app',
    '2':  '📸 Rezept auf Instagram entdeckt? Screenshot machen → fertige Einkaufsliste. So einfach ist das mit Einkaufsheld!\n\n#rezept #kochen #organisation #einkaufsheld',
    '3':  '👥 Nie wieder 17 WhatsApp-Nachrichten beim Einkaufen. Eine Liste für alle – live synchronisiert.\n\n#familienleben #wg #paar #organisation #einkaufsheld',
    '4':  '📝 Zettel vs. App. Ein ehrlicher Vergleich. Du weißt schon wer gewinnt 😉\n\n#vorher #nachher #organisation #einkaufsheld #produktivität',
    '5':  '✨ 5 Gründe, warum Einkaufsheld dein Einkaufen revolutioniert. Welcher Grund überzeugt dich am meisten?\n\n#einkaufen #tipps #organisation #einkaufsheld #app',
    '6':  '📱🤖 iPhone trifft Android. Endlich teilt ihr eine Liste – egal welches Handy.\n\n#ios #android #crossplatform #organisation #einkaufsheld',
    '7':  '⏰ Ein Tag mit Einkaufsheld – vom Frühstück bis zum Kochtopf. Kein Stress mehr.\n\n#alltag #organisation #einkaufen #einkaufsheld',
    '8':  '🔥 5 Features, die du noch nicht kennst. Power-User-Guide für Einkaufsheld.\n\n#tipps #tricks #app #organisation #einkaufsheld',
    '9':  '😤 Du machst Einkaufen falsch. 4 Fehler und wie du sie löst.\n\n#einkaufen #tipps #organisation #einkaufsheld #produktivität',
    '10': '👨‍👩‍👧‍👦 Für wen ist Einkaufsheld? Spoiler: für dich. Welcher Typ bist du?\n\n#familie #wg #paar #mealprep #einkaufsheld',
  };
  const en = {
    '5': '✨ 5 reasons why Einkaufsheld will revolutionize your grocery shopping. Which reason convinces you most?\n\n#groceries #organization #productivity #einkaufsheld #app',
  };
  return (lang === 'en' && en[ss]) ? en[ss] : (de[ss] || '#einkaufsheld');
}

async function main() {
  const wantIG = PLATFORMS.includes('instagram');
  const wantTT = PLATFORMS.includes('tiktok');

  // Validate
  if (!SLIDESHOWS[SLIDESHOW]) throw new Error(`Unknown slideshow: ${SLIDESHOW} (valid: ${Object.keys(SLIDESHOWS).join(', ')})`);
  if (wantIG && (!IG_USER_ID || !IG_TOKEN)) throw new Error('Instagram: missing INSTAGRAM_USER_ID or INSTAGRAM_ACCESS_TOKEN');
  if (wantTT && !TT_TOKEN)                  throw new Error('TikTok: missing TIKTOK_ACCESS_TOKEN');
  if (!GH_TOKEN || !GH_REPO)               throw new Error('Missing GITHUB_TOKEN or GITHUB_REPOSITORY');

  console.log('═══════════════════════════════════════════════');
  console.log('  Einkaufsheld → Social Media Auto-Post');
  console.log(`  Slideshow:  ${SLIDESHOW}`);
  console.log(`  Language:   ${LANG}`);
  console.log(`  Platforms:  ${PLATFORMS.join(', ')}`);
  console.log('═══════════════════════════════════════════════\n');

  // Determine which formats we need to render (deduplicated)
  const formatsNeeded = [...new Set(PLATFORMS.map(p => PLATFORM_FORMAT[p]).filter(Boolean))];
  console.log(`Formats to render: ${formatsNeeded.map(f => `${f} (${FORMATS[f].w}×${FORMATS[f].h})`).join(', ')}\n`);

  // Render + upload each format once
  const rendered = {}; // format → { urls, cleanup, outputDir }
  let step = 1;
  const totalSteps = formatsNeeded.length * 2 + 1; // render + upload per format + cleanup

  for (const fmt of formatsNeeded) {
    const outputDir = join(__dirname, '../output', `ss${SLIDESHOW}-${fmt}`);

    console.log(`Step ${step++}/${totalSteps}: Rendering ${fmt} slides...`);
    const files = await renderSlides({ slideshow: SLIDESHOW, format: fmt, lang: LANG, outputDir });

    console.log(`\nStep ${step++}/${totalSteps}: Uploading ${fmt} slides to GitHub...`);
    const { urls, cleanup } = await uploadAndGetUrls({ files, githubToken: GH_TOKEN, repo: GH_REPO });

    rendered[fmt] = { urls, cleanup, outputDir };
  }

  const errors = [];

  // Post to each platform using the right format's URLs
  if (wantIG) {
    const { urls } = rendered[PLATFORM_FORMAT.instagram];
    console.log(`\nStep ${step++}/${totalSteps}: Posting to Instagram (carousel 4:5)...`);
    try {
      const result = await createCarouselPost({ userId: IG_USER_ID, token: IG_TOKEN, imageUrls: urls, caption: CAPTION });
      console.log(`  ✓ Instagram published! Media ID: ${result.id}`);
    } catch (e) {
      console.error(`  ✗ Instagram failed: ${e.message}`);
      errors.push(`Instagram: ${e.message}`);
    }
  }

  if (wantTT) {
    const { urls } = rendered[PLATFORM_FORMAT.tiktok];
    console.log(`\nStep ${step++}/${totalSteps}: Posting to TikTok (photo slideshow 9:16)...`);
    try {
      const result = await createTikTokPost({ token: TT_TOKEN, imageUrls: urls, caption: CAPTION });
      console.log(`  ✓ TikTok published! Publish ID: ${result.publish_id}`);
    } catch (e) {
      console.error(`  ✗ TikTok failed: ${e.message}`);
      errors.push(`TikTok: ${e.message}`);
    }
  }

  // Cleanup all uploads + local output
  console.log(`\nStep ${step}/${totalSteps}: Cleaning up...`);
  await Promise.all(Object.values(rendered).map(r => r.cleanup()));
  Object.values(rendered).forEach(r => rmSync(r.outputDir, { recursive: true, force: true }));

  if (errors.length) {
    console.error('\n⚠ Done with errors:');
    errors.forEach(e => console.error(`  • ${e}`));
    process.exit(1);
  }

  console.log('\n✅ Done! Post is live.');
}

main().catch(err => {
  console.error('\n✗ Fatal:', err.message);
  process.exit(1);
});
