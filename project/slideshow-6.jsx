// Slideshow 6 — iOS ↔ Android Cross-Platform (NEW feature)
// Hook → problem → reveal → 3 steps → claim → CTA (7 slides)

const S6_COPY = (lang) => T[lang].s6;

// Side-by-side iOS + Android phones showing same list
function CrossPlatformPair({ w, lang, rotate = true }) {
  const pw = w * 0.38;
  return (
    <div style={{ position: 'relative', width: w, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: w * 0.04 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: w * 0.015 }}>
        <PhoneFrame width={pw} rotate={rotate ? -5 : 0}>
          <AppListScreen width={pw} lang={lang} />
        </PhoneFrame>
        <div style={{ fontFamily: FONTS.mono, fontSize: w * 0.025, color: BRAND.ink3, fontWeight: 600, letterSpacing: 1 }}>iOS</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: w * 0.015 }}>
        <AndroidFrame width={pw} rotate={rotate ? 5 : 0}>
          <AppListScreen width={pw} lang={lang} />
        </AndroidFrame>
        <div style={{ fontFamily: FONTS.mono, fontSize: w * 0.025, color: BRAND.ink3, fontWeight: 600, letterSpacing: 1 }}>ANDROID</div>
      </div>
      <div style={{
        position: 'absolute', top: '40%', left: '50%',
        transform: 'translate(-50%, -50%)',
        background: BRAND.primary, color: '#fff',
        padding: `${w * 0.012}px ${w * 0.025}px`, borderRadius: w * 0.02,
        fontFamily: FONTS.mono, fontSize: w * 0.025, fontWeight: 700,
        boxShadow: `0 6px 20px ${BRAND.primary}66`,
        display: 'flex', alignItems: 'center', gap: w * 0.008,
      }}>
        <span style={{ display: 'inline-block', width: w * 0.012, height: w * 0.012, borderRadius: '50%', background: '#fff', animation: 'ekhPulse 1.2s infinite' }} />
        LIVE
      </div>
    </div>
  );
}

const S6Slides = {
  hook: ({ w, h, lang }) => {
    const c = S6_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}><BrandMark size={w * 0.055} /></div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>01 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.16 }}>
          <div style={{ fontSize: big * 0.04, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>{lang === 'de' ? 'NEU' : 'NEW'}</div>
          <div style={{ marginTop: w * 0.02, fontSize: big * 0.115, fontWeight: 800, lineHeight: 0.95, letterSpacing: -1.5, textWrap: 'balance' }}>{c.hook}</div>
          <div style={{ marginTop: w * 0.025, fontSize: big * 0.07, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.primary, lineHeight: 1.1 }}>{c.sub}</div>
          <div style={{ marginTop: w * 0.06, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: w * 0.03 }}>
            <div style={{ fontSize: big * 0.18, lineHeight: 1 }}>📱</div>
            <div style={{ fontSize: big * 0.07, color: BRAND.primary, fontWeight: 800 }}>+</div>
            <div style={{ fontSize: big * 0.18, lineHeight: 1 }}>🤖</div>
          </div>
        </div>
      </Slide>
    );
  },
  problem: ({ w, h, lang }) => {
    const c = S6_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>02 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: w * 0.08, paddingTop: w * 0.14 }}>
          <div style={{ fontSize: big * 0.11, fontWeight: 800, lineHeight: 1.0, letterSpacing: -1.5, color: BRAND.ink, whiteSpace: 'pre-line', textWrap: 'balance' }}>{c.problem}</div>
          <div style={{ marginTop: w * 0.04, fontSize: big * 0.05, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.ink3, lineHeight: 1.3, textWrap: 'balance' }}>{c.problemSub}</div>
          <div style={{ marginTop: w * 0.06, display: 'flex', flexDirection: 'column', gap: w * 0.015, maxWidth: '85%' }}>
            {[
              { from: '👩 ', text: lang === 'de' ? 'Wir brauchen noch Milch' : 'We still need milk', side: 'left' },
              { from: '👨 ', text: lang === 'de' ? 'Was steht auf der Liste?' : 'What\'s on the list?', side: 'right' },
              { from: '👩 ', text: lang === 'de' ? 'Ich kann sie dir nicht teilen 🤷' : 'I can\'t share it with you 🤷', side: 'left' },
            ].map((m, i) => (
              <div key={i} style={{ alignSelf: m.side === 'left' ? 'flex-start' : 'flex-end', maxWidth: '80%' }}>
                <div style={{
                  padding: `${w * 0.015}px ${w * 0.025}px`,
                  background: m.side === 'left' ? '#e7e7e9' : BRAND.primary,
                  color: m.side === 'left' ? BRAND.ink : '#fff',
                  borderRadius: w * 0.025,
                  fontSize: big * 0.038,
                  lineHeight: 1.3,
                }}>{m.text}</div>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
  reveal: ({ w, h, lang }) => {
    const c = S6_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.primary}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: '#ffffffaa' }}>03 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: big * 0.14, fontWeight: 800, lineHeight: 0.95, letterSpacing: -2, whiteSpace: 'pre-line', textWrap: 'balance' }}>{c.reveal}</div>
          <div style={{ marginTop: w * 0.08, width: '100%' }}>
            <CrossPlatformPair w={w * 0.86} lang={lang} />
          </div>
        </div>
      </Slide>
    );
  },
  step: (n) => ({ w, h, lang }) => {
    const c = S6_COPY(lang);
    const steps = [
      { t: c.step1, s: c.step1sub, visual: 'qr' },
      { t: c.step2, s: c.step2sub, visual: 'platforms' },
      { t: c.step3, s: c.step3sub, visual: 'pair' },
    ];
    const st = steps[n - 1];
    const big = Math.min(w, h);
    const isTall = h > w * 1.2;
    return (
      <Slide w={w} h={h} bg={n === 2 ? BRAND.cream : BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>0{n + 3} / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: w * 0.08, paddingTop: w * 0.14, gap: w * 0.04 }}>
          <div>
            <div style={{ fontSize: big * 0.04, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 700, letterSpacing: 2 }}>SCHRITT 0{n}</div>
            <div style={{ marginTop: w * 0.015, fontSize: big * 0.085, fontWeight: 800, lineHeight: 1.0, letterSpacing: -1, textWrap: 'balance' }}>{st.t}</div>
            <div style={{ marginTop: w * 0.015, fontSize: big * 0.04, color: BRAND.ink3, lineHeight: 1.3 }}>{st.s}</div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {st.visual === 'qr' && (
              <div style={{ background: '#fff', padding: w * 0.04, borderRadius: w * 0.03, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: w * 0.02 }}>
                {/* Fake QR */}
                <div style={{ width: w * 0.36, height: w * 0.36, background: '#fff', position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(11, 1fr)', gridTemplateRows: 'repeat(11, 1fr)', gap: 1, padding: 2, border: `1px solid ${BRAND.border}` }}>
                  {Array.from({ length: 121 }).map((_, i) => {
                    const row = Math.floor(i / 11); const col = i % 11;
                    // Always-on finder squares in 3 corners
                    const inFinder = (r, c) => (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
                    const onFinder = inFinder(row, col);
                    const ringed = onFinder && (row === 0 || col === 0 || row === 2 || col === 2 || (col === 10 && row < 3) || (row === 10 && col < 3) || (col === 8 && row < 3) || (row === 8 && col < 3));
                    const inner = onFinder && row >= 1 && row <= 1 && col >= 1 && col <= 1;
                    const filled = onFinder ? (row === 0 || row === 2 || col === 0 || col === 2 || (col >= 8 && row < 3 && (row === 0 || col === 8 || col === 10 || row === 2)) || (row >= 8 && col < 3 && (col === 0 || row === 8 || row === 10 || col === 2))) : ((i * 7 + row * col) % 3 === 0);
                    return <div key={i} style={{ background: filled ? BRAND.ink : 'transparent' }} />;
                  })}
                  {/* Logo overlay */}
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                    <AppIconTile size={w * 0.07} />
                  </div>
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: big * 0.028, color: BRAND.ink3 }}>{lang === 'de' ? 'scan oder Link' : 'scan or link'}</div>
              </div>
            )}
            {st.visual === 'platforms' && (
              <div style={{ display: 'flex', gap: w * 0.04, alignItems: 'center' }}>
                <div style={{ background: '#000', color: '#fff', padding: `${w * 0.025}px ${w * 0.04}px`, borderRadius: w * 0.025, fontWeight: 700, fontSize: big * 0.045, display: 'flex', alignItems: 'center', gap: w * 0.015 }}>
                  <span style={{ fontSize: big * 0.06 }}></span> iOS
                </div>
                <div style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: big * 0.06, color: BRAND.ink3 }}>+</div>
                <div style={{ background: '#3DDC84', color: '#000', padding: `${w * 0.025}px ${w * 0.04}px`, borderRadius: w * 0.025, fontWeight: 700, fontSize: big * 0.045 }}>
                  ▲ Android
                </div>
              </div>
            )}
            {st.visual === 'pair' && (
              <CrossPlatformPair w={isTall ? w * 0.9 : w * 0.7} lang={lang} rotate={false} />
            )}
          </div>
        </div>
      </Slide>
    );
  },
  claim: ({ w, h, lang }) => {
    const c = S6_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>07 / 07</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: w * 0.08, textAlign: 'center' }}>
          <BrandMark size={w * 0.07} />
          <div style={{ marginTop: w * 0.05, fontSize: big * 0.13, fontWeight: 800, lineHeight: 0.95, letterSpacing: -2, whiteSpace: 'pre-line', textWrap: 'balance', color: BRAND.ink }}>{c.claim}</div>
          <div style={{ marginTop: w * 0.06 }}><StoreBadges scale={w / 260} /></div>
          <div style={{ marginTop: w * 0.04, fontSize: big * 0.035, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600 }}>↓ {c.cta.toUpperCase()} ↓</div>
        </div>
      </Slide>
    );
  },
};

function S6Slide({ n, w, h, lang }) {
  const map = [S6Slides.hook, S6Slides.problem, S6Slides.reveal, S6Slides.step(1), S6Slides.step(2), S6Slides.step(3), S6Slides.claim];
  return map[n - 1]({ w, h, lang });
}

window.S6Slide = S6Slide;
