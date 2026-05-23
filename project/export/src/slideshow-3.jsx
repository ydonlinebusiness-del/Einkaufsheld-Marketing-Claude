// Slideshow 3 — Family Sharing (Einkaufen zu zweit)
// Hook → 3 features → quote → CTA (6 slides)

const S3_COPY = (lang) => T[lang].s3;

// Two phones side by side showing live sync
function DualPhones({ w, lang }) {
  const pw = w * 0.42;
  return (
    <div style={{ position: 'relative', width: w, display: 'flex', justifyContent: 'center', gap: w * 0.04 }}>
      <PhoneFrame width={pw} rotate={-4}>
        <AppListScreen width={pw} lang={lang} highlight="Tomaten" />
      </PhoneFrame>
      <PhoneFrame width={pw} rotate={4}>
        <AppListScreen width={pw} lang={lang} highlight="Tomatoes" />
      </PhoneFrame>
      {/* sync pill */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        background: BRAND.primary, color: '#fff',
        padding: `${w * 0.012}px ${w * 0.025}px`, borderRadius: w * 0.02,
        fontFamily: FONTS.mono, fontSize: w * 0.028, fontWeight: 700,
        boxShadow: `0 6px 20px ${BRAND.primary}66`,
        display: 'flex', alignItems: 'center', gap: w * 0.01,
      }}>
        <span style={{ display: 'inline-block', width: w * 0.015, height: w * 0.015, borderRadius: '50%', background: '#fff', animation: 'ekhPulse 1.2s infinite' }} />
        SYNC
      </div>
    </div>
  );
}

const S3Slides = {
  hook: ({ w, h, lang }) => {
    const c = S3_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}><BrandMark size={w * 0.055} /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>01 / 06</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.09, paddingTop: w * 0.15 }}>
          <div style={{ fontSize: big * 0.11, fontWeight: 800, lineHeight: 0.95, letterSpacing: -1.5, textWrap: 'balance' }}>{c.hook}</div>
          <div style={{ marginTop: w * 0.04, fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: big * 0.065, color: BRAND.primary }}>{c.sub}</div>
        </div>
        <div style={{ position: 'absolute', bottom: w * 0.08, left: '50%', transform: 'translateX(-50%)', fontSize: w * 0.3, opacity: 0.08 }}>👥</div>
      </Slide>
    );
  },
  feature: (n) => ({ w, h, lang }) => {
    const c = S3_COPY(lang);
    const features = [
      { num: '01', t: c.feature1, s: c.feature1sub, bg: BRAND.paper, fg: BRAND.ink, accent: BRAND.primary },
      { num: '02', t: c.feature2, s: c.feature2sub, bg: BRAND.secondary, fg: '#fff', accent: BRAND.accent },
      { num: '03', t: c.feature3, s: c.feature3sub, bg: BRAND.cream, fg: BRAND.ink, accent: BRAND.primary },
    ];
    const f = features[n - 1];
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={f.bg}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: f.fg + 'aa' }}>0{n + 1} / 06</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.09, paddingTop: w * 0.12 }}>
          <div style={{ fontSize: big * 0.09, fontFamily: FONTS.serif, color: f.accent, fontStyle: 'italic' }}>{f.num}</div>
          <div style={{ marginTop: w * 0.015, fontSize: big * 0.085, fontWeight: 700, color: f.fg, lineHeight: 1.05, letterSpacing: -0.8, textWrap: 'balance' }}>{f.t}</div>
          <div style={{ marginTop: w * 0.025, fontSize: big * 0.045, color: f.fg + 'cc', lineHeight: 1.4 }}>{f.s}</div>
          {n === 2 && (
            <div style={{ marginTop: w * 0.06, display: 'flex', justifyContent: 'center' }}>
              <DualPhones w={w * 0.8} lang={lang} />
            </div>
          )}
          {n === 1 && (
            <div style={{ marginTop: w * 0.06, display: 'flex', gap: w * 0.02, justifyContent: 'center' }}>
              {['👩', '👨', '👧', '👴'].map((a, i) => (
                <div key={i} style={{ width: w * 0.12, height: w * 0.12, borderRadius: '50%', background: BRAND.cream, border: `2px solid ${BRAND.primary}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.06, marginLeft: i === 0 ? 0 : -w * 0.03, zIndex: 10 - i }}>{a}</div>
              ))}
            </div>
          )}
          {n === 3 && (
            <div style={{ marginTop: w * 0.06, display: 'flex', justifyContent: 'center' }}>
              <PhoneFrame width={w * 0.55}>
                <AppListScreen width={w * 0.55} lang={lang} />
              </PhoneFrame>
            </div>
          )}
        </div>
      </Slide>
    );
  },
  quote: ({ w, h, lang }) => {
    const c = S3_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.primary}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffffaa' }}>05 / 06</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.1, textAlign: 'center' }}>
          <div style={{ fontSize: big * 0.35, fontFamily: FONTS.serif, color: '#ffffff44', lineHeight: 0.7, marginBottom: -w * 0.04 }}>"</div>
          <div style={{ fontSize: big * 0.085, fontFamily: FONTS.serif, fontStyle: 'italic', color: '#fff', lineHeight: 1.2, textWrap: 'balance' }}>{c.quote}</div>
          <div style={{ marginTop: w * 0.05, fontSize: big * 0.04, color: '#ffffffbb', fontFamily: FONTS.mono }}>{c.quoteAttr}</div>
        </div>
      </Slide>
    );
  },
  cta: ({ w, h, lang }) => {
    const c = S3_COPY(lang);
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>06 / 06</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.08} />
          <div style={{ marginTop: w * 0.06, fontSize: w * 0.09, fontFamily: FONTS.serif, fontStyle: 'italic', lineHeight: 1.15 }}>
            {lang === 'de' ? 'Teile die Liste.\nNicht den Frust.' : 'Share the list.\nNot the stress.'}
          </div>
          <div style={{ marginTop: w * 0.08 }}><StoreBadges scale={w / 260} /></div>
          <div style={{ marginTop: w * 0.05, fontSize: w * 0.035, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600 }}>{c.cta.toUpperCase()}</div>
        </div>
      </Slide>
    );
  },
};

function S3Slide({ n, w, h, lang }) {
  const map = [S3Slides.hook, S3Slides.feature(1), S3Slides.feature(2), S3Slides.feature(3), S3Slides.quote, S3Slides.cta];
  return map[n - 1]({ w, h, lang });
}

window.S3Slide = S3Slide;
