// Slideshow 1 — Problem/Lösung
// "Kennst du das?" → Nie wieder.
// Story arc: hook → 4 pain slides → solution → CTA (7 slides)

const S1_COPY = (lang) => T[lang].s1;

// Shared slide builders. The 9:16/1:1/4:5 artboards all use these, scaled.
const S1Slides = {
  // Slide 1 — Hook
  hook: ({ w, h, lang, style }) => {
    const c = S1_COPY(lang);
    const big = Math.min(w, h) * 0.11;
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}>
          <BrandMark size={w * 0.055} />
        </div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `${w * 0.1}px` }}>
          <div style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: big * 0.5, color: BRAND.ink3, marginBottom: w * 0.02 }}>
            {lang === 'de' ? 'eine Geschichte' : 'a short story'}
          </div>
          <div style={{ fontSize: big * 1.3, fontWeight: 800, lineHeight: 0.95, letterSpacing: -1.5, color: BRAND.ink, textWrap: 'balance' }}>
            {c.hook}
          </div>
          <div style={{ marginTop: w * 0.08, display: 'flex', alignItems: 'center', gap: w * 0.02, color: BRAND.ink3, fontSize: big * 0.35, fontFamily: FONTS.mono }}>
            <span>→ {lang === 'de' ? 'wische weiter' : 'swipe'}</span>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: w * 0.06, right: w * 0.06, fontSize: big * 0.35, fontFamily: FONTS.mono, color: BRAND.ink3 }}>01 / 07</div>
      </Slide>
    );
  },
  // Slide 2-5 — Pains
  pain: (n) => ({ w, h, lang }) => {
    const c = S1_COPY(lang);
    const texts = [c.pain1, c.pain2, c.pain3, c.pain4];
    const bg = n % 2 === 0 ? BRAND.paper : BRAND.cream;
    const big = Math.min(w, h) * 0.08;
    return (
      <Slide w={w} h={h} bg={bg}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, fontFamily: FONTS.mono, fontSize: big * 0.35, color: BRAND.ink3 }}>
          0{n + 1} / 07
        </div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `${w * 0.1}px` }}>
          <div style={{
            fontSize: big * 1.7, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1,
            color: BRAND.ink, textWrap: 'balance',
          }}>{texts[n - 1]}</div>
        </div>
        {/* decorative */}
        {n === 1 && <div style={{ position: 'absolute', bottom: w * 0.15, right: w * 0.1, fontSize: w * 0.4, opacity: 0.08 }}>🛒</div>}
        {n === 2 && <div style={{ position: 'absolute', bottom: w * 0.15, right: w * 0.1, fontSize: w * 0.35, opacity: 0.08 }}>📝</div>}
        {n === 3 && <div style={{ position: 'absolute', bottom: w * 0.15, right: w * 0.1, fontSize: w * 0.35, opacity: 0.08 }}>💬</div>}
        {n === 4 && <div style={{ position: 'absolute', bottom: w * 0.15, right: w * 0.1, fontSize: w * 0.35, opacity: 0.08 }}>🤦</div>}
      </Slide>
    );
  },
  // Slide 6 — Solution reveal
  solution: ({ w, h, lang }) => {
    const c = S1_COPY(lang);
    const isPortrait = h > w * 1.2;
    const isSquare = Math.abs(w - h) < w * 0.15;
    const phoneW = isPortrait ? w * 0.52 : (isSquare ? w * 0.38 : w * 0.45);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.primary}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}>
          <BrandMark size={w * 0.055} onDark />
        </div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffffaa' }}>06 / 07</div>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: isPortrait ? 'column' : 'row',
          alignItems: 'center', justifyContent: 'center',
          gap: isPortrait ? w * 0.05 : w * 0.04,
          padding: w * 0.08, paddingTop: w * 0.16,
        }}>
          <div style={{ flex: isPortrait ? '0 0 auto' : 1, color: '#fff', textAlign: isPortrait ? 'center' : 'left', minWidth: 0 }}>
            <div style={{ fontSize: big * 0.14, fontWeight: 800, lineHeight: 0.9, letterSpacing: -1.5, textWrap: 'balance' }}>{c.solution}</div>
            <div style={{ marginTop: w * 0.02, fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: big * 0.075, opacity: 0.9 }}>{c.solutionSub}</div>
          </div>
          <div style={{ flexShrink: 0 }}>
            <PhoneFrame width={phoneW} rotate={-3}>
              <AppListScreen width={phoneW} lang={lang} />
            </PhoneFrame>
          </div>
        </div>
      </Slide>
    );
  },
  // Slide 7 — CTA
  cta: ({ w, h, lang }) => {
    const c = S1_COPY(lang);
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.08} />
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.095, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.ink, lineHeight: 1.2 }}>
            {lang === 'de' ? 'Deine Einkaufsliste,\nimmer dabei.' : 'Your shopping list,\nalways with you.'}
          </div>
          <div style={{ marginTop: w * 0.08 }}>
            <StoreBadges scale={w / 260} />
          </div>
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.035, fontFamily: FONTS.mono, color: BRAND.ink3 }}>{c.cta.toUpperCase()}</div>
        </div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>07 / 07</div>
      </Slide>
    );
  },
};

// Renders all 7 slides inside a single artboard, stacked vertically for the
// given format.  Because design canvas artboards need fixed width/height, we
// embed each slide as its own artboard in the canvas.  This helper renders
// ONE slide.
function S1Slide({ n, w, h, lang, style }) {
  const map = [
    S1Slides.hook,
    S1Slides.pain(1), S1Slides.pain(2), S1Slides.pain(3), S1Slides.pain(4),
    S1Slides.solution,
    S1Slides.cta,
  ];
  return map[n - 1]({ w, h, lang, style });
}

window.S1Slide = S1Slide;
