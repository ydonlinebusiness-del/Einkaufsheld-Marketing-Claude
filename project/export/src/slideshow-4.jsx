// Slideshow 4 — Before / After
// Hook → 4 paired before/after rows → verdict → CTA (6 slides)

const S4_COPY = (lang) => T[lang].s4;

const S4Slides = {
  hook: ({ w, h, lang }) => {
    const c = S4_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}><BrandMark size={w * 0.055} /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>01 / 06</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.15 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: w * 0.04, flexWrap: 'wrap' }}>
            <span style={{ fontSize: big * 0.13, fontWeight: 800, color: BRAND.ink3, textDecoration: 'line-through', textDecorationThickness: big * 0.008, textDecorationColor: BRAND.primary }}>{c.before}</span>
            <span style={{ fontSize: big * 0.05, fontFamily: FONTS.mono, color: BRAND.ink3 }}>vs.</span>
          </div>
          <div style={{ marginTop: w * 0.02, fontSize: big * 0.16, fontWeight: 800, color: BRAND.primary, letterSpacing: -2, lineHeight: 0.9 }}>{c.after}</div>
          <div style={{ marginTop: w * 0.05, fontSize: big * 0.045, color: BRAND.ink3, fontFamily: FONTS.serif, fontStyle: 'italic' }}>{lang === 'de' ? 'Eine ehrliche Gegenüberstellung.' : 'An honest side-by-side.'}</div>
        </div>
      </Slide>
    );
  },
  comparison: (n) => ({ w, h, lang }) => {
    const c = S4_COPY(lang);
    const pairs = [
      { b: c.b1, a: c.a1 },
      { b: c.b2, a: c.a2 },
      { b: c.b3, a: c.a3 },
      { b: c.b4, a: c.a4 },
    ];
    const p = pairs[n - 1];
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>0{n + 1} / 06</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: w * 0.08, paddingTop: w * 0.12, gap: w * 0.05 }}>
          {/* Before */}
          <div style={{ flex: 1, background: BRAND.cream, borderRadius: w * 0.03, padding: w * 0.06, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', top: w * 0.03, left: w * 0.04, fontFamily: FONTS.mono, fontSize: big * 0.03, color: BRAND.ink3, letterSpacing: 1, textTransform: 'uppercase' }}>{c.before}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: w * 0.03 }}>
              <div style={{ fontSize: big * 0.1, opacity: 0.6 }}>📝</div>
              <div style={{ flex: 1, fontSize: big * 0.06, color: BRAND.ink2, textDecoration: 'line-through', textDecorationColor: '#00000033', lineHeight: 1.2, textWrap: 'balance' }}>{p.b}</div>
            </div>
          </div>
          {/* After */}
          <div style={{ flex: 1, background: BRAND.primary, borderRadius: w * 0.03, padding: w * 0.06, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: '#fff' }}>
            <div style={{ position: 'absolute', top: w * 0.03, left: w * 0.04, fontFamily: FONTS.mono, fontSize: big * 0.03, color: '#ffffffaa', letterSpacing: 1, textTransform: 'uppercase' }}>{c.after}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: w * 0.03 }}>
              <AppIconTile size={big * 0.12} />
              <div style={{ flex: 1, fontSize: big * 0.065, fontWeight: 600, lineHeight: 1.2, textWrap: 'balance' }}>{p.a}</div>
            </div>
          </div>
        </div>
      </Slide>
    );
  },
  cta: ({ w, h, lang }) => {
    const c = S4_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.primary}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffffaa' }}>06 / 06</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: big * 0.11, fontWeight: 800, lineHeight: 0.95, letterSpacing: -1.5, textWrap: 'balance' }}>{c.verdict}</div>
          <div style={{ marginTop: w * 0.06 }}><StoreBadges scale={w / 260} dark /></div>
          <div style={{ marginTop: w * 0.05, fontSize: big * 0.04, fontFamily: FONTS.mono, color: '#ffffffdd', fontWeight: 600 }}>↓ {c.cta.toUpperCase()} ↓</div>
        </div>
      </Slide>
    );
  },
};

function S4Slide({ n, w, h, lang }) {
  const map = [S4Slides.hook, S4Slides.comparison(1), S4Slides.comparison(2), S4Slides.comparison(3), S4Slides.comparison(4), S4Slides.cta];
  return map[n - 1]({ w, h, lang });
}

window.S4Slide = S4Slide;
