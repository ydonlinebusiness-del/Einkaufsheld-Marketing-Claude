// Slideshow 10 — Für wen ist Einkaufsheld? (persona-driven)
// Hook → 5 personas → CTA (7 slides)

const S10_COPY = (lang) => T[lang].s10;

const S10Slides = {
  hook: ({ w, h, lang }) => {
    const c = S10_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}><BrandMark size={w * 0.055} /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>01 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.16 }}>
          <div style={{ fontSize: big * 0.14, fontWeight: 800, lineHeight: 0.95, letterSpacing: -2, color: BRAND.ink, whiteSpace: 'pre-line', textWrap: 'balance' }}>{c.hook}</div>
          <div style={{ marginTop: w * 0.04, fontSize: big * 0.07, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.primary }}>{c.sub}</div>
          {/* 5 stacked avatar peek */}
          <div style={{ marginTop: w * 0.08, display: 'flex', alignItems: 'center', gap: 0 }}>
            {['👨‍👩‍👧‍👦', '🏠', '💑', '🥗', '👵'].map((a, i) => (
              <div key={i} style={{
                width: w * 0.11, height: w * 0.11, borderRadius: '50%',
                background: '#fff', border: `3px solid ${BRAND.cream}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: w * 0.055,
                marginLeft: i === 0 ? 0 : -w * 0.025,
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                zIndex: 10 - i,
              }}>{a}</div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
  persona: (n) => ({ w, h, lang }) => {
    const c = S10_COPY(lang);
    const personas = [
      { name: c.p1n, desc: c.p1d, emoji: '👨‍👩‍👧‍👦', bg: BRAND.paper,    fg: BRAND.ink, tag: lang === 'de' ? 'FAMILIE' : 'FAMILY' },
      { name: c.p2n, desc: c.p2d, emoji: '🏠',           bg: BRAND.secondary, fg: '#fff',    tag: lang === 'de' ? 'WG' : 'FLAT-SHARE' },
      { name: c.p3n, desc: c.p3d, emoji: '💑',           bg: BRAND.cream,    fg: BRAND.ink, tag: lang === 'de' ? 'PAAR' : 'COUPLE' },
      { name: c.p4n, desc: c.p4d, emoji: '🥗',           bg: BRAND.accent,   fg: BRAND.ink, tag: lang === 'de' ? 'MEAL-PREP' : 'MEAL-PREP' },
      { name: c.p5n, desc: c.p5d, emoji: '👵',           bg: BRAND.primary,  fg: '#fff',    tag: lang === 'de' ? 'OMA & OPA' : 'GRANDPARENTS' },
    ];
    const p = personas[n - 1];
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={p.bg}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: p.fg + 'aa' }}>0{n + 1} / 07</div>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, fontFamily: FONTS.mono, fontSize: big * 0.035, color: p.fg + 'aa', letterSpacing: 2, fontWeight: 600 }}>0{n} · {p.tag}</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.18 }}>
          <div style={{ fontSize: big * 0.28, lineHeight: 1, marginBottom: w * 0.03 }}>{p.emoji}</div>
          <div style={{ fontSize: big * 0.095, fontWeight: 800, color: p.fg, lineHeight: 1.0, letterSpacing: -1, textWrap: 'balance' }}>{p.name}</div>
          <div style={{ marginTop: w * 0.025, fontSize: big * 0.05, fontFamily: FONTS.serif, fontStyle: 'italic', color: p.fg + 'cc', lineHeight: 1.35, textWrap: 'balance' }}>{p.desc}</div>
          {/* mini phone showing list */}
          <div style={{ marginTop: w * 0.05, alignSelf: 'flex-end' }}>
            <PhoneFrame width={w * 0.38} rotate={n % 2 === 0 ? -4 : 4}>
              <AppListScreen width={w * 0.38} lang={lang} />
            </PhoneFrame>
          </div>
        </div>
      </Slide>
    );
  },
  cta: ({ w, h, lang }) => {
    const c = S10_COPY(lang);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>07 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.08} />
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.095, fontFamily: FONTS.serif, fontStyle: 'italic', lineHeight: 1.15, textWrap: 'balance' }}>{c.cta}</div>
          <div style={{ marginTop: w * 0.08 }}><StoreBadges scale={w / 260} /></div>
          <div style={{ marginTop: w * 0.04, fontSize: w * 0.035, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600 }}>{lang === 'de' ? 'EGAL WER — EINKAUFSHELD' : 'WHOEVER YOU ARE — EINKAUFSHELD'}</div>
        </div>
      </Slide>
    );
  },
};

function S10Slide({ n, w, h, lang }) {
  const map = [S10Slides.hook, S10Slides.persona(1), S10Slides.persona(2), S10Slides.persona(3), S10Slides.persona(4), S10Slides.persona(5), S10Slides.cta];
  return map[n - 1]({ w, h, lang });
}

window.S10Slide = S10Slide;
