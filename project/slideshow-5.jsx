// Slideshow 5 — 5 Gründe für Einkaufsheld (optimiert)
// Hook → 5 reasons → CTA (7 slides)
// Optimiert für Instagram Carousel (4:5 / 1080×1350) und Reel (9:16 / 1080×1920)

const S5_COPY = (lang) => T[lang].s5;

// Sicheres Opacity-Suffix: '#fff' + 'aa' wäre '#fffaa' (ungültig) — daher rgba
const fgWithOpacity = (fg, opacity) =>
  fg === '#ffffff' || fg === '#fff'
    ? `rgba(255,255,255,${opacity})`
    : `rgba(0,0,0,${opacity})`;

const S5Slides = {
  hook: ({ w, h, lang }) => {
    const c = S5_COPY(lang);
    const isPortrait = h / w > 1.2;
    const big = Math.min(w, h);
    const hookWord = lang === 'de' ? 'Gründe,' : 'reasons';
    return (
      <Slide w={w} h={h} bg={BRAND.cream}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06 }}>
          <BrandMark size={w * 0.055} />
        </div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>01 / 07</div>

        {/* Dekoratives Hintergrund-"5" */}
        <div style={{
          position: 'absolute',
          right: -w * 0.04,
          bottom: isPortrait ? h * 0.12 : h * 0.06,
          fontSize: isPortrait ? h * 0.52 : h * 0.58,
          fontWeight: 800,
          color: BRAND.primary,
          opacity: 0.06,
          lineHeight: 1,
          letterSpacing: -10,
          fontFamily: FONTS.sans,
          userSelect: 'none',
          pointerEvents: 'none',
        }}>5</div>

        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: w * 0.08,
          paddingTop: w * 0.16,
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: w * 0.025, flexWrap: 'wrap' }}>
            <span style={{ fontSize: big * 0.34, fontWeight: 800, color: BRAND.primary, letterSpacing: -6, lineHeight: 0.85 }}>5</span>
            <span style={{ fontSize: big * 0.12, fontWeight: 800, color: BRAND.ink, letterSpacing: -1.5, lineHeight: 1 }}>{hookWord}</span>
          </div>
          <div style={{ marginTop: w * 0.015, fontSize: big * 0.085, fontFamily: FONTS.serif, fontStyle: 'italic', color: BRAND.ink2 }}>{c.hookSub}</div>

          {/* Nummerierte Punkte */}
          <div style={{ marginTop: w * 0.06, display: 'flex', gap: w * 0.018 }}>
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} style={{
                width: w * 0.09, height: w * 0.09, borderRadius: '50%',
                background: i === 1 ? BRAND.primary : 'rgba(0,0,0,0.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: i === 1 ? '#fff' : BRAND.ink3,
                fontFamily: FONTS.mono, fontSize: w * 0.036, fontWeight: 700,
              }}>{i}</div>
            ))}
          </div>

          <div style={{ marginTop: w * 0.06, fontFamily: FONTS.mono, fontSize: big * 0.032, color: BRAND.ink3, letterSpacing: 1 }}>
            {lang === 'de' ? 'Wisch →' : 'Swipe →'}
          </div>
        </div>
      </Slide>
    );
  },

  reason: (n) => ({ w, h, lang }) => {
    const c = S5_COPY(lang);
    const isPortrait = h / w > 1.2;
    const big = Math.min(w, h);

    const reasons = [
      { t: c.r1t, s: c.r1s, icon: '📸', bg: BRAND.paper,     fg: BRAND.ink,  visual: 'import'  },
      { t: c.r2t, s: c.r2s, icon: '👥', bg: BRAND.secondary, fg: '#ffffff',  visual: 'avatars' },
      { t: c.r3t, s: c.r3s, icon: '🏷', bg: BRAND.cream,     fg: BRAND.ink,  visual: 'list'    },
      { t: c.r4t, s: c.r4s, icon: '📚', bg: BRAND.accent,    fg: BRAND.ink,  visual: 'cards'   },
      { t: c.r5t, s: c.r5s, icon: '✨', bg: BRAND.primary,   fg: '#ffffff',  visual: 'mark'    },
    ];
    const r = reasons[n - 1];
    const fg = r.fg;

    // Bug-fix: '#fff' + 'aa' = '#fffaa' (ungültig) → rgba verwenden
    const fgMuted = fgWithOpacity(fg, 0.55);
    const fgSub   = fgWithOpacity(fg, 0.80);

    // Auf 9:16 nutzen wir das Hochformat: Visual größer, Padding angepasst
    const visualW    = isPortrait ? w * 0.65 : w * 0.52;
    const topPad     = isPortrait ? w * 0.20 : w * 0.16;
    const contentJustify = isPortrait ? 'flex-start' : 'center';

    return (
      <Slide w={w} h={h} bg={r.bg}>
        <div style={{ position: 'absolute', top: w * 0.06, left: w * 0.06, fontFamily: FONTS.mono, fontSize: big * 0.04, fontWeight: 700, color: fgMuted }}>Nr. 0{n}</div>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: fgMuted }}>0{n + 1} / 07</div>

        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          justifyContent: contentJustify,
          padding: w * 0.08,
          paddingTop: topPad,
        }}>
          <div style={{ fontSize: big * (isPortrait ? 0.11 : 0.13), lineHeight: 1, marginBottom: w * 0.03 }}>{r.icon}</div>
          <div style={{ fontSize: big * (isPortrait ? 0.092 : 0.1), fontWeight: 800, color: fg, lineHeight: 0.95, letterSpacing: -1.2, textWrap: 'balance' }}>{r.t}</div>
          <div style={{ marginTop: w * 0.025, fontSize: big * (isPortrait ? 0.042 : 0.048), color: fgSub, lineHeight: 1.4, textWrap: 'balance' }}>{r.s}</div>

          {/* Visual — auf 9:16 flex-grow damit es den Restplatz füllt */}
          <div style={{
            marginTop: w * 0.055,
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            flex: isPortrait ? '1 1 auto' : '0 0 auto',
          }}>
            {r.visual === 'import' && (
              <PhoneFrame width={visualW}>
                <AppImportScreen width={visualW} lang={lang} />
              </PhoneFrame>
            )}

            {r.visual === 'avatars' && (
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {['👩', '👨', '👧', '👴', '🧑'].map((a, i) => (
                  <div key={i} style={{
                    width: w * 0.12, height: w * 0.12, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.15)',
                    border: '2.5px solid rgba(255,255,255,0.7)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: w * 0.058,
                    marginLeft: i === 0 ? 0 : -w * 0.03,
                    boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
                    zIndex: 5 - i,
                  }}>{a}</div>
                ))}
              </div>
            )}

            {r.visual === 'list' && (
              <PhoneFrame width={visualW}>
                <AppListScreen width={visualW} lang={lang} />
              </PhoneFrame>
            )}

            {r.visual === 'cards' && (
              <div style={{ display: 'flex', gap: w * 0.025, flexWrap: 'wrap', justifyContent: 'center', maxWidth: w * 0.86 }}>
                {['Pasta Carbonara', 'Caprese', 'Ratatouille', 'Tiramisu', 'Lasagne'].map((rec) => (
                  <div key={rec} style={{
                    padding: `${w * 0.022}px ${w * 0.033}px`,
                    background: '#fff',
                    borderRadius: w * 0.022,
                    fontSize: big * 0.04, fontWeight: 600,
                    boxShadow: '0 3px 10px rgba(0,0,0,0.1)',
                    color: BRAND.ink,
                  }}>{rec}</div>
                ))}
              </div>
            )}

            {/* Bug-fix: BrandMark brauchte onDark auf orangem Hintergrund */}
            {r.visual === 'mark' && (
              <div style={{
                background: 'rgba(255,255,255,0.15)',
                border: '1.5px solid rgba(255,255,255,0.35)',
                borderRadius: w * 0.04,
                padding: `${w * 0.055}px ${w * 0.075}px`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: w * 0.03,
              }}>
                <BrandMark size={w * 0.1} onDark />
                <div style={{ fontFamily: FONTS.mono, fontSize: big * 0.03, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.5 }}>
                  App Store &amp; Google Play
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Progress-Balken: zeigt Position in der Slideshow */}
        <div style={{
          position: 'absolute', bottom: w * 0.05, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: w * 0.012,
        }}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} style={{
              width: i === n ? w * 0.05 : w * 0.015,
              height: w * 0.015,
              borderRadius: w * 0.008,
              background: i === n
                ? (fg === '#ffffff' ? '#fff' : BRAND.primary)
                : fgWithOpacity(fg, 0.2),
              transition: 'width 0.3s',
            }} />
          ))}
        </div>
      </Slide>
    );
  },

  cta: ({ w, h, lang }) => {
    const c = S5_COPY(lang);
    const big = Math.min(w, h);
    return (
      <Slide w={w} h={h} bg={BRAND.paper}>
        <div style={{ position: 'absolute', top: w * 0.06, right: w * 0.06, fontFamily: FONTS.mono, fontSize: w * 0.03, color: BRAND.ink3 }}>07 / 07</div>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: w * 0.08, textAlign: 'center',
        }}>
          <BrandMark size={w * 0.1} />
          {/* Bug-fix: whiteSpace: 'pre-line' damit \n als Zeilenumbruch gerendert wird */}
          <div style={{
            marginTop: w * 0.06,
            fontSize: big * 0.1,
            fontFamily: FONTS.serif, fontStyle: 'italic', lineHeight: 1.15,
            whiteSpace: 'pre-line', color: BRAND.ink,
          }}>
            {lang === 'de' ? '5 Gründe.\nEine App.' : '5 reasons.\nOne app.'}
          </div>
          <div style={{ marginTop: w * 0.03, fontSize: big * 0.042, color: BRAND.ink3, lineHeight: 1.4 }}>
            {lang === 'de' ? 'Kostenlos laden. Sofort starten.' : 'Free to download. Start now.'}
          </div>
          <div style={{ marginTop: w * 0.07 }}>
            <StoreBadges scale={w / 260} />
          </div>
          <div style={{ marginTop: w * 0.05, fontSize: big * 0.032, fontFamily: FONTS.mono, color: BRAND.primary, fontWeight: 600, letterSpacing: 1 }}>
            {c.cta.toUpperCase()}
          </div>
        </div>
      </Slide>
    );
  },
};

function S5Slide({ n, w, h, lang }) {
  const map = [
    S5Slides.hook,
    S5Slides.reason(1), S5Slides.reason(2), S5Slides.reason(3),
    S5Slides.reason(4), S5Slides.reason(5),
    S5Slides.cta,
  ];
  return map[n - 1]({ w, h, lang });
}

window.S5Slide = S5Slide;
