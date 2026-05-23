// Slideshow 8 — 5 versteckte Features (power-user discovery)
// Hook → 5 features → CTA (7 slides)

const S8_COPY = (lang) => T[lang].s8;

const S8Slides = {
  hook: ({ w, h, lang }) => {
    const c = S8_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}><BrandMark size={w * 0.055} /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>01 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.16 }}>
          <div style={{ fontSize: big * 0.04, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600, letterSpacing: 2 }}>{lang === 'de' ? 'POWER-USER GUIDE' : 'POWER-USER GUIDE'}</div>
          <div style={{ marginTop: w * 0.02, display: 'flex', alignItems: 'baseline', gap: w * 0.025, flexWrap: 'wrap' }}>
            <span style={{ fontSize: big * 0.32, fontWeight: 800, color: BRAND.primary, letterSpacing: -6, lineHeight: 0.8 }}>5</span>
            <span style={{ fontSize: big * 0.11, fontWeight: 800, color: BRAND.ink, letterSpacing: -1.5, lineHeight: 1 }}>{c.hook.replace(/^5\s*/, '')}</span>
          </div>
          <div style={{ marginTop: w * 0.02, fontSize: big * 0.08, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.ink2, textWrap: 'balance' }}>{c.hookSub}</div>
          <div style={{ marginTop: w * 0.05, fontFamily: FONTS.mono, fontSize: big * 0.035, color: BRAND.ink3, letterSpacing: 0.5 }}>{lang === 'de' ? 'Swipe →' : 'swipe →'}</div>
        </div>
      </Slide>
    );
  },
  tip: (n) => ({ w, h, lang }) => {
    const c = S8_COPY(lang);
    const tips = [
      { t: c.t1, s: c.s1, demo: 'quantities' },
      { t: c.t2, s: c.s2, demo: 'cross' },
      { t: c.t3, s: c.s3, demo: 'routes' },
      { t: c.t4, s: c.s4, demo: 'archive' },
      { t: c.t5, s: c.s5, demo: 'voice' },
    ];
    const tip = tips[n - 1];
    const bgs = [BRAND.cream, BRAND.secondary, BRAND.paper, BRAND.accent, BRAND.primary];
    const fgs = [BRAND.ink, '#fff', BRAND.ink, BRAND.ink, '#fff'];
    const bg = bgs[n - 1]; const fg = fgs[n - 1];
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={bg}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: fg + 'aa' }}>0{n + 1} / 07</div>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, fontFamily: FONTS.mono, fontSize: big * 0.045, fontWeight: 700, color: fg + 'aa', letterSpacing: 1 }}>NR.&nbsp;0{n}</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.16, color: fg }}>
          <div style={{ fontSize: big * 0.1, fontWeight: 800, lineHeight: 1.0, letterSpacing: -1.2, textWrap: 'balance' }}>{tip.t}</div>
          <div style={{ marginTop: w * 0.025, fontSize: big * 0.05, fontFamily: FONTS.serif, fontStyle: 'italic', color: fg + 'dd', lineHeight: 1.3, textWrap: 'balance' }}>{tip.s}</div>
          {/* demo visual */}
          <div style={{ marginTop: w * 0.05, display: 'flex', justifyContent: 'center' }}>
            {tip.demo === 'quantities' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: w * 0.025, background: '#fff', padding: `${w * 0.03}px ${w * 0.04}px`, borderRadius: w * 0.025, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: big * 0.045, color: BRAND.ink2 }}>"2 Kilo Tomaten"</div>
                <span style={{ fontSize: big * 0.05, color: BRAND.primary, fontWeight: 700 }}>→</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: w * 0.015 }}>
                  <div style={{ width: w * 0.025, height: w * 0.025, borderRadius: w * 0.012, background: BRAND.success }} />
                  <span style={{ fontSize: big * 0.045, fontWeight: 700, color: BRAND.ink }}>Tomaten</span>
                  <span style={{ fontSize: big * 0.04, color: BRAND.ink3 }}>2 kg</span>
                </div>
              </div>
            )}
            {tip.demo === 'cross' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: w * 0.03 }}>
                <div style={{ background: '#000', color: '#fff', padding: `${w * 0.02}px ${w * 0.035}px`, borderRadius: w * 0.022, fontWeight: 700, fontSize: big * 0.045 }}> iOS</div>
                <div style={{ width: w * 0.08, height: 2, background: '#fff' }} />
                <div style={{ background: '#3DDC84', color: '#000', padding: `${w * 0.02}px ${w * 0.035}px`, borderRadius: w * 0.022, fontWeight: 700, fontSize: big * 0.045 }}>▲ Android</div>
              </div>
            )}
            {tip.demo === 'routes' && (
              <div style={{ background: '#fff', padding: w * 0.025, borderRadius: w * 0.025, boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: w * 0.012, minWidth: w * 0.5 }}>
                {[
                  { cat: lang === 'de' ? 'Obst & Gemüse' : 'Produce', n: 3, color: BRAND.success },
                  { cat: lang === 'de' ? 'Milchprodukte' : 'Dairy', n: 2, color: BRAND.accent },
                  { cat: lang === 'de' ? 'Backwaren' : 'Bakery', n: 1, color: BRAND.primary },
                ].map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: w * 0.02, padding: `${w * 0.012}px ${w * 0.018}px` }}>
                    <div style={{ width: w * 0.02, height: w * 0.02, borderRadius: 2, background: r.color }} />
                    <span style={{ fontSize: big * 0.038, fontWeight: 600, color: BRAND.ink, flex: 1 }}>{r.cat}</span>
                    <span style={{ fontSize: big * 0.032, fontFamily: FONTS.mono, color: BRAND.ink3 }}>{r.n}</span>
                  </div>
                ))}
              </div>
            )}
            {tip.demo === 'archive' && (
              <div style={{ display: 'flex', gap: w * 0.02, alignItems: 'center' }}>
                {[1, 2, 3].map((i) => (
                  <div key={i} style={{
                    width: w * 0.16, height: w * 0.2, background: '#fff', borderRadius: w * 0.015,
                    boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
                    padding: w * 0.015, display: 'flex', flexDirection: 'column',
                    transform: `rotate(${(i - 2) * 4}deg)`,
                  }}>
                    <div style={{ fontSize: big * 0.025, fontFamily: FONTS.mono, color: BRAND.ink3 }}>{lang === 'de' ? 'Vor' : 'KW'} {i}w</div>
                    <div style={{ marginTop: w * 0.005, fontSize: big * 0.03, fontWeight: 600, color: BRAND.ink, lineHeight: 1.1 }}>{lang === 'de' ? 'Wocheneinkauf' : 'Weekly'}</div>
                    {[1, 2, 3].map(j => <div key={j} style={{ height: 2, background: BRAND.border, marginTop: 4, borderRadius: 1 }} />)}
                  </div>
                ))}
              </div>
            )}
            {tip.demo === 'voice' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: w * 0.025, background: '#ffffff22', border: `1px solid #ffffff44`, padding: `${w * 0.03}px ${w * 0.04}px`, borderRadius: w * 0.06, color: '#fff' }}>
                <div style={{ width: w * 0.05, height: w * 0.05, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🎙️</div>
                <div style={{ display: 'flex', gap: w * 0.006, alignItems: 'flex-end' }}>
                  {[8, 14, 10, 22, 16, 26, 18, 12, 20, 14, 8].map((hh, i) => (
                    <div key={i} style={{ width: w * 0.008, height: hh, background: '#fff', borderRadius: 2, opacity: 0.85 }} />
                  ))}
                </div>
                <span style={{ fontFamily: FONTS.mono, fontSize: big * 0.035 }}>00:08</span>
              </div>
            )}
          </div>
        </div>
      </Slide>
    );
  },
  cta: ({ w, h, lang }) => {
    const c = S8_COPY(lang);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>07 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.08} />
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.085, fontFamily: FONTS.serif, fontStyle: 'italic', lineHeight: 1.15 }}>
            {lang === 'de' ? '5 von vielen.\nMehr in der App.' : '5 of many.\nMore in the app.'}
          </div>
          <div style={{ marginTop: w * 0.08 }}><StoreBadges scale={w / 260} /></div>
          <div style={{ marginTop: w * 0.04, fontSize: w * 0.035, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600 }}>{c.cta.toUpperCase()}</div>
        </div>
      </Slide>
    );
  },
};

function S8Slide({ n, w, h, lang }) {
  const map = [S8Slides.hook, S8Slides.tip(1), S8Slides.tip(2), S8Slides.tip(3), S8Slides.tip(4), S8Slides.tip(5), S8Slides.cta];
  return map[n - 1]({ w, h, lang });
}

window.S8Slide = S8Slide;
