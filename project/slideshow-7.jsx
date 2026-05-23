// Slideshow 7 — Ein Tag mit Einkaufsheld (day-in-the-life narrative)
// Hook → 5 timestamped scenes → verdict → CTA (8 slides)

const S7_COPY = (lang) => T[lang].s7;

const S7Slides = {
  hook: ({ w, h, lang }) => {
    const c = S7_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.ink}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, color: '#fff' }}><BrandMark size={w * 0.055} onDark /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffff88' }}>01 / 08</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.16, color: '#fff' }}>
          <div style={{ fontSize: big * 0.04, fontFamily: FONTS.mono, color: BRAND.accent, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase' }}>{lang === 'de' ? 'Eine Story' : 'A short story'}</div>
          <div style={{ marginTop: w * 0.02, fontSize: big * 0.13, fontWeight: 800, lineHeight: 0.95, letterSpacing: -1.5, textWrap: 'balance' }}>{c.hook}</div>
          <div style={{ marginTop: w * 0.03, fontSize: big * 0.07, fontFamily: FONTS.serif, fontStyle: 'italic', opacity: 0.7 }}>{c.sub}</div>
        </div>
        {/* clock decoration */}
        <div style={{ position: 'absolute', bottom: w * 0.08, right: w * 0.08, fontFamily: FONTS.mono, fontSize: big * 0.045, color: '#ffffff55', letterSpacing: 2 }}>—— 24h ——</div>
      </Slide>
    );
  },
  scene: (n) => ({ w, h, lang }) => {
    const c = S7_COPY(lang);
    const scenes = [
      { t: c.t1, l: c.l1, sub: c.l1sub, bg: BRAND.cream,    icon: '🛏️',  fg: BRAND.ink },
      { t: c.t2, l: c.l2, sub: c.l2sub, bg: BRAND.paper,    icon: '💼',  fg: BRAND.ink },
      { t: c.t3, l: c.l3, sub: c.l3sub, bg: BRAND.secondary, icon: '🥗', fg: '#fff' },
      { t: c.t4, l: c.l4, sub: c.l4sub, bg: BRAND.cream,    icon: '🛒',  fg: BRAND.ink },
      { t: c.t5, l: c.l5, sub: c.l5sub, bg: BRAND.primary,  icon: '🍝',  fg: '#fff' },
    ];
    const s = scenes[n - 1];
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={s.bg}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: s.fg + '88' }}>0{n + 1} / 08</div>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, display: 'flex', alignItems: 'center', gap: w * 0.02 }}>
          <span style={{ display: 'inline-block', width: w * 0.012, height: w * 0.012, borderRadius: '50%', background: s.fg, opacity: 0.6 }} />
          <span style={{ fontFamily: FONTS.mono, fontSize: w * 0.03, color: s.fg + 'aa', letterSpacing: 1 }}>{lang === 'de' ? `KAPITEL ${n}` : `CHAPTER ${n}`}</span>
        </div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.14 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: big * 0.18, fontWeight: 700, color: s.fg, letterSpacing: -2, lineHeight: 0.9 }}>{s.t}</div>
          <div style={{ marginTop: w * 0.03, fontSize: big * 0.085, fontWeight: 700, color: s.fg, lineHeight: 1.1, letterSpacing: -0.5, whiteSpace: 'pre-line', textWrap: 'balance' }}>{s.l}</div>
          <div style={{ marginTop: w * 0.025, fontSize: big * 0.05, fontFamily: FONTS.serif, fontStyle: 'italic', color: s.fg + 'cc' }}>{s.sub}</div>
          <div style={{ marginTop: w * 0.06, fontSize: big * 0.22, alignSelf: 'flex-end', opacity: 0.85 }}>{s.icon}</div>
        </div>
      </Slide>
    );
  },
  verdict: ({ w, h, lang }) => {
    const c = S7_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.ink}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffff88' }}>07 / 08</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: big * 0.115, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5, whiteSpace: 'pre-line', textWrap: 'balance' }}>{c.verdict}</div>
        </div>
      </Slide>
    );
  },
  cta: ({ w, h, lang }) => {
    const c = S7_COPY(lang);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>08 / 08</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.08} />
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.09, fontFamily: FONTS.serif, fontStyle: 'italic', lineHeight: 1.15, textWrap: 'balance' }}>{c.cta}</div>
          <div style={{ marginTop: w * 0.08 }}><StoreBadges scale={w / 260} /></div>
        </div>
      </Slide>
    );
  },
};

function S7Slide({ n, w, h, lang }) {
  const map = [S7Slides.hook, S7Slides.scene(1), S7Slides.scene(2), S7Slides.scene(3), S7Slides.scene(4), S7Slides.scene(5), S7Slides.verdict, S7Slides.cta];
  return map[n - 1]({ w, h, lang });
}

window.S7Slide = S7Slide;
