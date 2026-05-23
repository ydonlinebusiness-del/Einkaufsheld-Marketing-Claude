// Slideshow 5 — 5 Gründe für Einkaufsheld
// Hook → 5 reasons → CTA (7 slides)

const S5_COPY = (lang) => T[lang].s5;

const S5Slides = {
  hook: ({ w, h, lang }) => {
    const c = S5_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}><BrandMark size={w * 0.055} /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>01 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.15 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: w * 0.025, flexWrap: 'wrap' }}>
            <span style={{ fontSize: big * 0.32, fontWeight: 800, color: BRAND.primary, letterSpacing: -6, lineHeight: 0.8 }}>5</span>
            <span style={{ fontSize: big * 0.11, fontWeight: 800, color: BRAND.ink, letterSpacing: -1.5, lineHeight: 1 }}>{c.hook.replace('5 ', '').replace('5 ', '')}</span>
          </div>
          <div style={{ marginTop: w * 0.02, fontSize: big * 0.08, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.ink2 }}>{c.hookSub}</div>
          <div style={{ marginTop: w * 0.06, display: 'flex', gap: w * 0.015 }}>
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} style={{ width: w * 0.08, height: w * 0.08, borderRadius: '50%', background: i === 1 ? BRAND.primary : '#00000011', display: 'flex', alignItems: 'center', justifyContent: 'center', color: i === 1 ? '#fff' : BRAND.ink3, fontFamily: FONTS.mono, fontSize: w * 0.035, fontWeight: 700 }}>{i}</div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
  reason: (n) => ({ w, h, lang }) => {
    const c = S5_COPY(lang);
    const reasons = [
      { t: c.r1t, s: c.r1s, icon: '📸', bg: BRAND.paper, visual: 'import' },
      { t: c.r2t, s: c.r2s, icon: '👥', bg: BRAND.secondary, fg: '#fff', visual: 'avatars' },
      { t: c.r3t, s: c.r3s, icon: '🏷', bg: BRAND.cream, visual: 'list' },
      { t: c.r4t, s: c.r4s, icon: '📚', bg: BRAND.accent, fg: BRAND.ink, visual: 'cards' },
      { t: c.r5t, s: c.r5s, icon: '✨', bg: BRAND.primary, fg: '#fff', visual: 'mark' },
    ];
    const r = reasons[n - 1];
    const fg = r.fg || BRAND.ink;
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={r.bg}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, fontFamily: FONTS.mono, fontSize: big * 0.045, fontWeight: 700, color: fg + 'aa' }}>Nr. 0{n}</div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: fg + 'aa' }}>0{n + 1} / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.18 }}>
          <div style={{ fontSize: big * 0.13, marginBottom: w * 0.03 }}>{r.icon}</div>
          <div style={{ fontSize: big * 0.1, fontWeight: 800, color: fg, lineHeight: 0.95, letterSpacing: -1.2, textWrap: 'balance' }}>{r.t}</div>
          <div style={{ marginTop: w * 0.025, fontSize: big * 0.048, color: fg + 'cc', lineHeight: 1.3, textWrap: 'balance' }}>{r.s}</div>
          {/* mini visual */}
          <div style={{ marginTop: w * 0.05, display: 'flex', justifyContent: 'center' }}>
            {r.visual === 'import' && (
              <PhoneFrame width={w * 0.5}><AppImportScreen width={w * 0.5} lang={lang} /></PhoneFrame>
            )}
            {r.visual === 'avatars' && (
              <div style={{ display: 'flex', gap: w * 0.015 }}>
                {['👩', '👨', '👧', '👴', '🧑'].map((a, i) => (
                  <div key={i} style={{ width: w * 0.1, height: w * 0.1, borderRadius: '50%', background: '#ffffff22', border: '2px solid #ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.05, marginLeft: i === 0 ? 0 : -w * 0.025 }}>{a}</div>
                ))}
              </div>
            )}
            {r.visual === 'list' && (
              <PhoneFrame width={w * 0.5}><AppListScreen width={w * 0.5} lang={lang} /></PhoneFrame>
            )}
            {r.visual === 'cards' && (
              <div style={{ display: 'flex', gap: w * 0.02, flexWrap: 'wrap', justifyContent: 'center', maxWidth: w * 0.7 }}>
                {(lang === 'de' ? ['Pasta Carbonara', 'Caprese', 'Ratatouille', 'Tiramisu'] : ['Pasta Carbonara', 'Caprese', 'Ratatouille', 'Tiramisu']).map((rec) => (
                  <div key={rec} style={{ padding: `${w * 0.02}px ${w * 0.03}px`, background: '#fff', borderRadius: w * 0.02, fontSize: big * 0.038, fontWeight: 600, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>{rec}</div>
                ))}
              </div>
            )}
            {r.visual === 'mark' && (
              <div style={{ background: '#ffffff22', border: `2px solid #ffffff44`, borderRadius: w * 0.03, padding: w * 0.05 }}>
                <BrandMark size={w * 0.08} />
              </div>
            )}
          </div>
        </div>
      </Slide>
    );
  },
  cta: ({ w, h, lang }) => {
    const c = S5_COPY(lang);
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>07 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.08} />
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.095, fontFamily: FONTS.serif, fontStyle: 'italic', lineHeight: 1.15 }}>
            {lang === 'de' ? '5 Gründe.\nEine App.' : '5 reasons.\nOne app.'}
          </div>
          <div style={{ marginTop: w * 0.08 }}><StoreBadges scale={w / 260} /></div>
          <div style={{ marginTop: w * 0.05, fontSize: w * 0.035, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600 }}>{c.cta.toUpperCase()}</div>
        </div>
      </Slide>
    );
  },
};

function S5Slide({ n, w, h, lang }) {
  const map = [S5Slides.hook, S5Slides.reason(1), S5Slides.reason(2), S5Slides.reason(3), S5Slides.reason(4), S5Slides.reason(5), S5Slides.cta];
  return map[n - 1]({ w, h, lang });
}

window.S5Slide = S5Slide;
