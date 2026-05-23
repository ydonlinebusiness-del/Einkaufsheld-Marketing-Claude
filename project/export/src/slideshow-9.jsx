// Slideshow 9 — Du machst Einkaufen falsch (provocative reverse-psych hook)
// Hook → 4 accusatory statements → fix → CTA (6 slides — wait, 7 since hook+4+fix+cta = 7)
// Actually: hook → 4 mistakes → fix → CTA = 7 slides

const S9_COPY = (lang) => T[lang].s9;

const S9Slides = {
  hook: ({ w, h, lang }) => {
    const c = S9_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.ink}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, color: '#fff' }}><BrandMark size={w * 0.055} onDark /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffff88' }}>01 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.14 }}>
          <div style={{ fontSize: big * 0.16, fontWeight: 800, lineHeight: 0.92, letterSpacing: -2, color: '#fff', textWrap: 'balance' }}>{c.hook}</div>
          <div style={{ marginTop: w * 0.04, fontSize: big * 0.06, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.accent, textWrap: 'balance' }}>{c.sub}</div>
          <div style={{ marginTop: w * 0.06, fontFamily: FONTS.mono, fontSize: big * 0.035, color: '#ffffff66', letterSpacing: 2 }}>{lang === 'de' ? '4 PUNKTE →' : '4 POINTS →'}</div>
        </div>
      </Slide>
    );
  },
  mistake: (n) => ({ w, h, lang }) => {
    const c = S9_COPY(lang);
    const mistakes = [c.mistake1, c.mistake2, c.mistake3, c.mistake4];
    const m = mistakes[n - 1];
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>0{n + 1} / 07</div>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, fontFamily: FONTS.mono, fontSize: big * 0.04, color: BRAND.primary, fontWeight: 700, letterSpacing: 2 }}>{lang === 'de' ? `PUNKT 0${n}` : `POINT 0${n}`}</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.16 }}>
          {/* big number */}
          <div style={{ fontSize: big * 0.45, fontFamily: FONTS.serif, color: BRAND.primary + '22', lineHeight: 0.8, letterSpacing: -10, marginBottom: -w * 0.1 }}>0{n}</div>
          <div style={{ fontSize: big * 0.12, fontWeight: 800, lineHeight: 1.0, letterSpacing: -1.5, color: BRAND.ink, whiteSpace: 'pre-line', textWrap: 'balance' }}>{m}</div>
          {/* checkbox unchecked, dramatic */}
          <div style={{ marginTop: w * 0.06, display: 'flex', alignItems: 'center', gap: w * 0.025 }}>
            <div style={{ width: w * 0.05, height: w * 0.05, border: `3px solid ${BRAND.primary}`, borderRadius: w * 0.012, position: 'relative' }}>
              <div style={{ position: 'absolute', top: 4, left: 4, right: 4, bottom: 4, background: BRAND.primary, transform: `scaleX(${0.25 * n})`, transformOrigin: 'left' }} />
            </div>
            <span style={{ fontFamily: FONTS.mono, fontSize: big * 0.038, color: BRAND.ink3, letterSpacing: 1 }}>{n}/4 {lang === 'de' ? 'Fehler' : 'mistakes'}</span>
          </div>
        </div>
      </Slide>
    );
  },
  fix: ({ w, h, lang }) => {
    const c = S9_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.primary}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffffaa' }}>06 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: big * 0.14, fontWeight: 800, lineHeight: 0.95, letterSpacing: -1.5, whiteSpace: 'pre-line', textWrap: 'balance' }}>{c.fix}</div>
          <div style={{ marginTop: w * 0.06, display: 'flex', flexDirection: 'column', gap: w * 0.015, width: '100%', maxWidth: w * 0.7 }}>
            {[
              c.mistake1.replace('\n', ' '),
              c.mistake2.replace('\n', ' '),
              c.mistake3.replace('\n', ' '),
              c.mistake4.replace('\n', ' '),
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: w * 0.02, padding: `${w * 0.015}px ${w * 0.025}px`, background: '#ffffff11', borderRadius: w * 0.02, border: '1px solid #ffffff33' }}>
                <div style={{ width: w * 0.025, height: w * 0.025, background: '#fff', borderRadius: w * 0.006, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ color: BRAND.primary, fontSize: big * 0.025, fontWeight: 800 }}>✓</span>
                </div>
                <span style={{ fontSize: big * 0.034, color: '#fff', textAlign: 'left', textDecoration: 'line-through', textDecorationColor: '#ffffff66' }}>{m}</span>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
  cta: ({ w, h, lang }) => {
    const c = S9_COPY(lang);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>07 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.08} />
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.09, fontFamily: FONTS.serif, fontStyle: 'italic', lineHeight: 1.15, textWrap: 'balance' }}>{c.cta}</div>
          <div style={{ marginTop: w * 0.08 }}><StoreBadges scale={w / 260} /></div>
        </div>
      </Slide>
    );
  },
};

function S9Slide({ n, w, h, lang }) {
  const map = [S9Slides.hook, S9Slides.mistake(1), S9Slides.mistake(2), S9Slides.mistake(3), S9Slides.mistake(4), S9Slides.fix, S9Slides.cta];
  return map[n - 1]({ w, h, lang });
}

window.S9Slide = S9Slide;
