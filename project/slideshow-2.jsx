// Slideshow 2 — Screenshot → Liste (the Insta/TikTok magic feature)
// Hook → 4 steps → magic statement → CTA (7 slides)

const S2_COPY = (lang) => T[lang].s2;

// A little mock "Instagram post" / "TikTok screenshot" for the hook and step 2
function FakeInstaPost({ w, lang }) {
  const s = (n) => n * (w / 300);
  return (
    <div style={{
      width: w, background: '#fff', borderRadius: s(16),
      fontFamily: FONTS.sans, boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
      overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: s(10), gap: s(8), borderBottom: `1px solid ${BRAND.border}` }}>
        <div style={{ width: s(28), height: s(28), borderRadius: s(14), background: `linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)` }} />
        <div style={{ flex: 1, fontSize: s(11), fontWeight: 600 }}>@pasta_amore</div>
        <div style={{ fontSize: s(14), color: BRAND.ink3 }}>⋯</div>
      </div>
      <div style={{
        aspectRatio: '1/1',
        background: `repeating-linear-gradient(45deg, ${BRAND.creamDeep}, ${BRAND.creamDeep} 6px, ${BRAND.cream} 6px, ${BRAND.cream} 12px)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: BRAND.ink3, fontSize: s(10), fontFamily: FONTS.mono, textAlign: 'center',
      }}>
        {lang === 'de' ? 'Food-Reel\n(Caprese)' : 'food reel\n(caprese)'}
      </div>
      <div style={{ padding: s(10), fontSize: s(11), lineHeight: 1.4 }}>
        <div style={{ display: 'flex', gap: s(10), marginBottom: s(6), fontSize: s(16) }}>
          <span>♡</span><span>💬</span><span>✈</span>
        </div>
        <div><b>@pasta_amore</b> {lang === 'de' ? '3 Zutaten. 5 Minuten. Der Sommer-Klassiker.' : '3 ingredients. 5 minutes. Summer classic.'}</div>
      </div>
    </div>
  );
}

// Arrow label  pointing at phone
function ArrowLabel({ text, color = BRAND.primary, w = 100 }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      color, fontFamily: FONTS.mono, fontSize: w * 0.09,
      fontWeight: 600,
    }}>
      <svg width={w * 0.3} height={w * 0.2} viewBox="0 0 30 20" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
        <path d="M2 10 L26 10 M22 6 L28 10 L22 14" />
      </svg>
      <span>{text}</span>
    </div>
  );
}

const S2Slides = {
  hook: ({ w, h, lang }) => {
    const c = S2_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}><BrandMark size={w * 0.055} /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>01 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.18 }}>
          <div style={{ fontSize: big * 0.1, fontWeight: 800, lineHeight: 0.95, letterSpacing: -1.5, textWrap: 'balance' }}>{c.hook}</div>
          <div style={{ marginTop: w * 0.04, fontSize: big * 0.06, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.primary, lineHeight: 1.1 }}>{c.sub}</div>
          <div style={{ marginTop: w * 0.08, alignSelf: 'center' }}>
            <FakeInstaPost w={w * 0.5} lang={lang} />
          </div>
        </div>
      </Slide>
    );
  },
  step: (n) => ({ w, h, lang }) => {
    const c = S2_COPY(lang);
    const steps = [
      { t: c.step1, s: c.step1sub, visual: 'insta' },
      { t: c.step2, s: c.step2sub, visual: 'screenshot' },
      { t: c.step3, s: c.step3sub, visual: 'import' },
      { t: c.step4, s: c.step4sub, visual: 'library' },
    ];
    const st = steps[n - 1];
    const big = Math.min(w, h);
    const isPortrait = h / w > 1.4; // 9:16 only
    const isTallish = h > w;         // 9:16 + 4:5
    // Make visuals big on 9:16 — they were swimming before
    const visualW = isPortrait ? w * 0.82 : isTallish ? w * 0.72 : w * 0.42;
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>0{n + 1} / 07</div>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: isTallish ? 'column' : 'row',
          alignItems: 'center', justifyContent: isPortrait ? 'flex-start' : 'center',
          gap: isPortrait ? w * 0.04 : w * 0.05,
          padding: w * 0.08,
          paddingTop: isPortrait ? w * 0.14 : w * 0.12,
        }}>
          <div style={{ flex: isTallish ? '0 0 auto' : 1, alignSelf: isTallish ? 'flex-start' : 'center', width: isTallish ? '100%' : undefined }}>
            <div style={{ fontSize: big * (isPortrait ? 0.038 : 0.045), fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
              {lang === 'de' ? `Schritt ${n}` : `Step ${n}`}
            </div>
            <div style={{ marginTop: w * 0.02, fontSize: big * (isPortrait ? 0.065 : 0.075), fontWeight: 700, lineHeight: 1.05, letterSpacing: -0.8, color: BRAND.ink, textWrap: 'balance' }}>
              {st.t.replace(/^\d+\.\s*/, '')}
            </div>
            <div style={{ marginTop: w * 0.025, fontSize: big * (isPortrait ? 0.035 : 0.04), color: BRAND.ink3, lineHeight: 1.4 }}>{st.s}</div>
          </div>
          <div style={{ flex: isTallish ? '1 1 auto' : '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            {st.visual === 'insta' && <FakeInstaPost w={visualW} lang={lang} />}
            {st.visual === 'screenshot' && (
              <div style={{ position: 'relative' }}>
                <div style={{ transform: 'rotate(-3deg)', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))' }}>
                  <FakeInstaPost w={visualW * 0.95} lang={lang} />
                </div>
                <div style={{ position: 'absolute', bottom: -w * 0.02, right: -w * 0.04, background: BRAND.primary, color: '#fff', padding: `${w * 0.015}px ${w * 0.03}px`, borderRadius: w * 0.015, fontFamily: FONTS.mono, fontSize: w * 0.03, fontWeight: 700, transform: 'rotate(4deg)' }}>
                  📸 {lang === 'de' ? 'gespeichert' : 'saved'}
                </div>
              </div>
            )}
            {st.visual === 'import' && (
              <PhoneFrame width={visualW} rotate={0}>
                <AppImportScreen width={visualW} lang={lang} />
              </PhoneFrame>
            )}
            {st.visual === 'library' && (
              <PhoneFrame width={visualW} rotate={-2}>
                <AppListScreen width={visualW} lang={lang} />
              </PhoneFrame>
            )}
          </div>
        </div>
      </Slide>
    );
  },
  magic: ({ w, h, lang }) => {
    const c = S2_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.secondary}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffffaa' }}>06 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.1, textAlign: 'center' }}>
          <div style={{ fontSize: big * 0.14, fontWeight: 800, color: '#fff', lineHeight: 0.95, letterSpacing: -1.5 }}>{c.magic}</div>
          <div style={{ marginTop: w * 0.04, fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: big * 0.07, color: '#ffffffdd' }}>{c.magicSub}</div>
          <div style={{ marginTop: w * 0.08, display: 'flex', gap: w * 0.02, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['Insta', 'TikTok', 'Pinterest', 'WhatsApp', lang === 'de' ? 'Kochbuch' : 'Cookbook', lang === 'de' ? 'Zettel' : 'Notes'].map((src) => (
              <div key={src} style={{ padding: `${w * 0.015}px ${w * 0.025}px`, background: '#ffffff22', border: '1px solid #ffffff33', color: '#fff', borderRadius: w * 0.01, fontFamily: FONTS.mono, fontSize: w * 0.03 }}>{src}</div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
  cta: ({ w, h, lang }) => {
    const c = S2_COPY(lang);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>07 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.08} />
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.085, fontFamily: FONTS.serif, fontStyle: 'italic', lineHeight: 1.15, textWrap: 'balance' }}>
            {lang === 'de' ? 'Jedes Rezept,\ndas dir gefällt.\nAuf deiner Liste.' : 'Every recipe\nyou love.\nOn your list.'}
          </div>
          <div style={{ marginTop: w * 0.08 }}><StoreBadges scale={w / 260} /></div>
          <div style={{ marginTop: w * 0.05, fontSize: w * 0.035, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600 }}>↓ {c.cta.toUpperCase()} ↓</div>
        </div>
      </Slide>
    );
  },
};

function S2Slide({ n, w, h, lang }) {
  const map = [S2Slides.hook, S2Slides.step(1), S2Slides.step(2), S2Slides.step(3), S2Slides.step(4), S2Slides.magic, S2Slides.cta];
  return map[n - 1]({ w, h, lang });
}

window.S2Slide = S2Slide;
