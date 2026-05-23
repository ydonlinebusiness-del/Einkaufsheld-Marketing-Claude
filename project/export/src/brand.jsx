// Einkaufsheld brand system + phone mock + slide primitives
// Shared by all 5 slideshow files.

const BRAND = {
  primary: '#E85D3B',
  primaryDark: '#C74A2A',
  primaryLight: '#FF7A5C',
  secondary: '#2D6A4F',
  secondaryLight: '#40916C',
  accent: '#F4A261',
  cream: '#F5F0EB',
  creamDeep: '#EBE3D7',
  ink: '#1A1A1A',
  ink2: '#4A4A4A',
  ink3: '#6B6B6B',
  paper: '#FAFAFA',
  white: '#FFFFFF',
  border: '#E8E8E8',
  success: '#40916C',
  gold: '#F4A261',
};

// ─ Fonts ──────────────────────────────────────────────
if (typeof document !== 'undefined' && !document.getElementById('ekh-fonts')) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.id = 'ekh-fonts';
  link.href = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap';
  document.head.appendChild(link);
}

const FONTS = {
  sans: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  serif: '"Instrument Serif", Georgia, serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

// ─ i18n strings (DE / EN) ─────────────────────────────
const T = {
  de: {
    // Common
    appName: 'Einkaufsheld',
    download: 'Jetzt laden',
    swipe: 'Wisch',
    tapToSee: 'Tipp auf App Store / Play Store',
    // App UI labels
    tab_list: 'Liste',
    tab_recipes: 'Rezepte',
    tab_import: 'Import',
    tab_archive: 'Archiv',
    remaining: 'offen',
    completed: 'erledigt',
    familyList: 'Familie Müller',
    wocheinkauf: 'Wocheneinkauf',
    // Slideshow 1: Problem/Lösung
    s1: {
      hook: 'Kennst du das?',
      pain1: 'Du stehst im Laden…',
      pain2: '…und hast den Zettel vergessen.',
      pain3: 'Drei WhatsApp-Nachrichten an deinen Partner.',
      pain4: 'Trotzdem fehlt was.',
      solution: 'Nie wieder.',
      solutionSub: 'Einkaufsheld.',
      cta: 'Gratis laden',
    },
    // Slideshow 2: Screenshot-Feature
    s2: {
      hook: 'Rezept auf Insta gesehen?',
      sub: 'Screenshot → fertige Einkaufsliste.',
      step1: '1. Rezept entdecken',
      step1sub: 'Reel, TikTok, Kochbuch – egal wo.',
      step2: '2. Screenshot machen',
      step2sub: 'Oder direkt abfotografieren.',
      step3: '3. In Einkaufsheld importieren',
      step3sub: 'Die KI erkennt jede Zutat.',
      step4: '4. Speichern & wiederverwenden',
      step4sub: 'Einmal importiert – für immer da.',
      magic: 'Keine Tippen.',
      magicSub: 'Keine Fehler. Kein Stress.',
      cta: 'Probier\'s aus',
    },
    // Slideshow 3: Family
    s3: {
      hook: 'Einkaufen zu zweit?',
      sub: 'Ohne sich 17 Mal abzustimmen.',
      feature1: 'Eine Liste für alle',
      feature1sub: 'Partner, Mitbewohner, Familie.',
      feature2: 'Live-Synchronisation',
      feature2sub: 'Was er hinzufügt, siehst du sofort.',
      feature3: 'Kategorien automatisch sortiert',
      feature3sub: 'Keine Chaos-Listen mehr.',
      quote: '„Wir streiten nicht mehr über Milch."',
      quoteAttr: '– jedes Paar mit Einkaufsheld',
      cta: 'Gemeinsam einkaufen',
    },
    // Slideshow 4: Before/After
    s4: {
      before: 'Vorher',
      after: 'Nachher',
      b1: 'Zettel auf dem Kühlschrank',
      b2: 'Schrift unleserlich',
      b3: 'Oma hat noch Mehl dazugeschrieben',
      b4: 'Im Laden: wo war der Zettel?',
      a1: 'Alles in der Tasche',
      a2: 'Nach Kategorien sortiert',
      a3: 'Alle dürfen mitschreiben',
      a4: 'Immer dabei. Immer aktuell.',
      verdict: 'Zettelwirtschaft war gestern.',
      cta: 'Upgrade deinen Einkauf',
    },
    // Slideshow 5: 5 Gründe
    s5: {
      hook: '5 Gründe,',
      hookSub: 'warum Einkaufsheld',
      r1t: 'KI-Rezept-Import',
      r1s: 'Foto → Zutatenliste in Sekunden',
      r2t: 'Gemeinsame Listen',
      r2s: 'Sync mit Partner & Familie',
      r3t: 'Smart sortiert',
      r3s: 'Nach Supermarkt-Kategorien',
      r4t: 'Rezept-Bibliothek',
      r4s: 'Alle Lieblingsrezepte an einem Ort',
      r5t: 'Einfach schön',
      r5s: 'Klar, warm, übersichtlich.',
      cta: 'Jetzt laden – kostenlos',
    },
    s6: {
      hook: 'iPhone trifft Android.',
      sub: 'Endlich auf einer Liste.',
      problem: 'Sie: iPhone.\nEr: Android.',
      problemSub: 'Eure Einkaufsliste? Bisher: 3 verschiedene Chats.',
      reveal: 'Jetzt: EINE Liste.\nBeide Welten.',
      step1: 'Liste teilen',
      step1sub: 'Per Link oder QR-Code',
      step2: 'Sofort drin',
      step2sub: 'Egal ob iOS oder Android',
      step3: 'Live-Sync',
      step3sub: 'Beide sehen alles in Echtzeit',
      claim: 'Cross-Platform.\nKein Kompromiss.',
      cta: 'Liste teilen – egal welches Handy',
    },
    s7: {
      hook: 'Ein Tag mit Einkaufsheld.',
      sub: 'Vom Bett bis zum Kochtopf.',
      t1: '07:42',
      l1: 'Insta scrollen. Caprese-Reel.',
      l1sub: 'Screenshot.',
      t2: '10:15',
      l2: 'Im Büro. Partner schreibt:\n„Wir brauchen Milch."',
      l2sub: 'Eine Sekunde, fertig.',
      t3: '14:30',
      l3: 'Mittagspause. Liste checken.',
      l3sub: 'Tomaten, Mozzarella, Basilikum, Milch.',
      t4: '17:48',
      l4: 'Supermarkt. Reihe für Reihe.',
      l4sub: 'Sortiert wie der Laden.',
      t5: '19:30',
      l5: 'Daheim. Kochen. Lachen.',
      l5sub: 'Niemand vergisst Milch.',
      verdict: 'Kein Stress.\nKein Zettel.\nKein „Was war noch?"',
      cta: 'So wird dein Tag entspannt',
    },
    s8: {
      hook: '5 Features,',
      hookSub: 'die du noch nicht kennst.',
      t1: 'Mengen versteht sie',
      s1: '„2 Kilo Tomaten" → 2 kg, automatisch.',
      t2: 'iOS ↔ Android sync',
      s2: 'Eine Liste. Beide Welten. Live.',
      t3: 'Supermarkt-Routen',
      s3: 'Liste sortiert nach Reihen deines Ladens.',
      t4: 'Archiv & Wiederholung',
      s4: 'Letzte Woche schon eingekauft? Ein Tipp.',
      t5: 'Sprachnotiz → Zutaten',
      s5: 'Diktier deine Liste. Sie sortiert.',
      cta: 'Mehr entdecken – in der App',
    },
    s9: {
      hook: 'Du machst Einkaufen falsch.',
      sub: 'Hartes Wort. Aber ehrlich.',
      mistake1: 'Du schreibst Listen\nauf einen Zettel.',
      mistake2: 'Du vergisst ihn\nzu Hause.',
      mistake3: 'Du kaufst Sachen\nzum dritten Mal.',
      mistake4: 'Du sms\'t deinem Partner\nim Laden.',
      fix: 'Eine App\nlöst alle vier.',
      cta: 'Mach\'s besser – ab heute',
    },
    s10: {
      hook: 'Für wen ist\nEinkaufsheld?',
      sub: 'Spoiler: für dich.',
      p1n: 'Familie Schmidt',
      p1d: 'Mama, Papa, zwei Kinder, eine Liste, kein Streit.',
      p2n: 'WG am Prenzlauer Berg',
      p2d: 'Sechs Köpfe, drei Lieferdienste, eine Wahrheit.',
      p3n: 'Lisa & Tom',
      p3d: 'Pärchen, beide arbeiten, kochen abwechselnd.',
      p4n: 'Marc (Meal-Prep)',
      p4d: 'Sonntags Liste, montags shoppen, ganze Woche essen.',
      p5n: 'Oma Anne',
      p5d: 'Großes Display, klare Liste. Funktioniert einfach.',
      cta: 'Welcher bist du?',
    },
  },
  en: {
    appName: 'Einkaufsheld',
    download: 'Download now',
    swipe: 'Swipe',
    tapToSee: 'Tap App Store / Play Store',
    tab_list: 'List',
    tab_recipes: 'Recipes',
    tab_import: 'Import',
    tab_archive: 'Archive',
    remaining: 'open',
    completed: 'done',
    familyList: 'Müller Family',
    wocheinkauf: 'Weekly shop',
    s1: {
      hook: 'Sound familiar?',
      pain1: 'You\'re at the store…',
      pain2: '…and forgot your list.',
      pain3: 'Three texts to your partner.',
      pain4: 'Still missing something.',
      solution: 'Never again.',
      solutionSub: 'Einkaufsheld.',
      cta: 'Get it free',
    },
    s2: {
      hook: 'Saw a recipe on Insta?',
      sub: 'Screenshot → ready-made list.',
      step1: '1. Spot a recipe',
      step1sub: 'Reel, TikTok, cookbook – anywhere.',
      step2: '2. Take a screenshot',
      step2sub: 'Or snap a photo of it.',
      step3: '3. Import to Einkaufsheld',
      step3sub: 'Our AI reads every ingredient.',
      step4: '4. Save & reuse',
      step4sub: 'Import once – there forever.',
      magic: 'No typing.',
      magicSub: 'No mistakes. No stress.',
      cta: 'Try it now',
    },
    s3: {
      hook: 'Shopping as a duo?',
      sub: 'Without texting 17 times.',
      feature1: 'One list for everyone',
      feature1sub: 'Partner, roommates, family.',
      feature2: 'Live sync',
      feature2sub: 'Their adds appear instantly.',
      feature3: 'Auto-sorted categories',
      feature3sub: 'No more chaos lists.',
      quote: '"We don\'t fight over milk anymore."',
      quoteAttr: '– every couple with Einkaufsheld',
      cta: 'Shop together',
    },
    s4: {
      before: 'Before',
      after: 'After',
      b1: 'Paper note on the fridge',
      b2: 'Handwriting unreadable',
      b3: 'Grandma added flour on the side',
      b4: 'At the store: where\'s the note?',
      a1: 'It\'s all in your pocket',
      a2: 'Sorted by category',
      a3: 'Everyone can contribute',
      a4: 'Always with you. Always up-to-date.',
      verdict: 'Paper lists are over.',
      cta: 'Upgrade your shopping',
    },
    s5: {
      hook: '5 reasons',
      hookSub: 'to try Einkaufsheld',
      r1t: 'AI recipe import',
      r1s: 'Photo → ingredients in seconds',
      r2t: 'Shared lists',
      r2s: 'Sync with partner & family',
      r3t: 'Smart sorting',
      r3s: 'Grouped by supermarket aisle',
      r4t: 'Recipe library',
      r4s: 'All favorites in one place',
      r5t: 'Just beautiful',
      r5s: 'Clear, warm, German-made.',
      cta: 'Download free',
    },
    s6: {
      hook: 'iPhone meets Android.',
      sub: 'Finally on one list.',
      problem: 'Her: iPhone.\nHim: Android.',
      problemSub: 'Your shopping list? Three chats so far.',
      reveal: 'Now: ONE list.\nBoth worlds.',
      step1: 'Share the list',
      step1sub: 'Via link or QR code',
      step2: 'Instantly in',
      step2sub: 'iOS or Android — no matter',
      step3: 'Live sync',
      step3sub: 'Both see every change in real time',
      claim: 'Cross-platform.\nNo compromise.',
      cta: 'Share your list – any phone',
    },
    s7: {
      hook: 'A day with Einkaufsheld.',
      sub: 'From bed to dinner.',
      t1: '07:42',
      l1: 'Scrolling Insta. Caprese reel.',
      l1sub: 'Screenshot.',
      t2: '10:15',
      l2: 'At work. Partner texts:\n"We need milk."',
      l2sub: 'One second, done.',
      t3: '14:30',
      l3: 'Lunch break. Check the list.',
      l3sub: 'Tomatoes, mozzarella, basil, milk.',
      t4: '17:48',
      l4: 'Supermarket. Aisle by aisle.',
      l4sub: 'Sorted just like the store.',
      t5: '19:30',
      l5: 'Home. Cooking. Laughing.',
      l5sub: 'Nobody forgot the milk.',
      verdict: 'No stress.\nNo paper.\nNo "what else?".',
      cta: 'This is your calmer day',
    },
    s8: {
      hook: '5 features',
      hookSub: 'you don\'t know yet.',
      t1: 'It speaks quantities',
      s1: '"2 kilos of tomatoes" → 2 kg, automatic.',
      t2: 'iOS ↔ Android sync',
      s2: 'One list. Both worlds. Live.',
      t3: 'Supermarket routes',
      s3: 'List sorted by your store\'s aisles.',
      t4: 'Archive & repeat',
      s4: 'Bought last week? One tap, redo.',
      t5: 'Voice → ingredients',
      s5: 'Dictate your list. We sort it.',
      cta: 'Discover more – in the app',
    },
    s9: {
      hook: 'You shop wrong.',
      sub: 'Harsh. But honest.',
      mistake1: 'You write lists\non paper.',
      mistake2: 'You forget them\nat home.',
      mistake3: 'You buy things\nfor the third time.',
      mistake4: 'You text your partner\nfrom the aisle.',
      fix: 'One app\nfixes all four.',
      cta: 'Do better – starting today',
    },
    s10: {
      hook: 'Who is\nEinkaufsheld for?',
      sub: 'Spoiler: you.',
      p1n: 'The Schmidt family',
      p1d: 'Mom, dad, two kids, one list, zero arguments.',
      p2n: 'Berlin flat-share',
      p2d: 'Six heads, three delivery apps, one truth.',
      p3n: 'Lisa & Tom',
      p3d: 'Couple, both working, cook in turns.',
      p4n: 'Marc (meal-prep)',
      p4d: 'Sunday: list. Monday: shop. All week: eat.',
      p5n: 'Grandma Anne',
      p5d: 'Big text. Clear list. Just works.',
      cta: 'Which one are you?',
    },
  },
};

// ─ (tweak state now owned by tweaks-panel.jsx's useTweaks hook) ─

// ─ App Store / Play Store pills ───────────────────────
function StoreBadges({ scale = 1, dark = false }) {
  const fg = dark ? BRAND.white : BRAND.ink;
  const bg = dark ? BRAND.ink : BRAND.white;
  const border = dark ? '#333' : BRAND.border;
  const s = (n) => n * scale;
  const pill = {
    display: 'flex', alignItems: 'center', gap: s(8),
    padding: `${s(8)}px ${s(14)}px`,
    background: bg, color: fg,
    border: `1px solid ${border}`,
    borderRadius: s(10),
    fontFamily: FONTS.sans,
  };
  return (
    <div style={{ display: 'flex', gap: s(8) }}>
      <div style={pill}>
        <svg width={s(18)} height={s(22)} viewBox="0 0 18 22" fill={fg}>
          <path d="M14.7 11.7c0-2.7 2.2-4 2.3-4-1.2-1.8-3.2-2-3.8-2.1-1.6-.2-3.2.9-4 .9-.8 0-2.1-.9-3.5-.9-1.8 0-3.4 1-4.3 2.6-1.9 3.2-.5 8 1.3 10.6.9 1.3 2 2.8 3.4 2.7 1.4-.1 1.9-.9 3.5-.9 1.7 0 2.1.9 3.5.9 1.5 0 2.4-1.3 3.3-2.6 1-1.5 1.5-3 1.5-3-.1 0-2.9-1.1-2.9-4.2zM12.3 3.7c.8-.9 1.3-2.2 1.1-3.5-1.1 0-2.4.7-3.2 1.6-.7.8-1.3 2.1-1.1 3.3 1.2.1 2.4-.6 3.2-1.4z" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ fontSize: s(9), opacity: 0.7 }}>Download on the</span>
          <span style={{ fontSize: s(14), fontWeight: 700, marginTop: s(2) }}>App Store</span>
        </div>
      </div>
      <div style={pill}>
        <svg width={s(18)} height={s(22)} viewBox="0 0 18 20">
          <path d="M0 1v18l9.5-9L0 1z" fill="#00D7FE"/>
          <path d="M0 1l9.5 9 3-3L2 .4C1.3 0 .5.2 0 1z" fill="#00F076"/>
          <path d="M0 19l9.5-9 3 3L2 19.6c-.7.4-1.5.2-2-.6z" fill="#FF3A44"/>
          <path d="M15.5 8l-3 2L15.5 12l2.5-1.4c.7-.4.7-1.2 0-1.6L15.5 8z" fill="#FFCE00"/>
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ fontSize: s(9), opacity: 0.7 }}>GET IT ON</span>
          <span style={{ fontSize: s(14), fontWeight: 700, marginTop: s(2) }}>Google Play</span>
        </div>
      </div>
    </div>
  );
}

// ─ Phone frame with Einkaufsheld UI ───────────────────
function PhoneFrame({ width = 260, children, rotate = 0, shadow = true }) {
  const height = Math.round(width * 2.06);
  return (
    <div style={{
      width, height,
      background: '#0a0a0a',
      borderRadius: width * 0.13,
      padding: width * 0.03,
      transform: `rotate(${rotate}deg)`,
      boxShadow: shadow ? '0 30px 60px -15px rgba(0,0,0,0.3), 0 15px 30px -10px rgba(0,0,0,0.2)' : 'none',
      position: 'relative',
      flexShrink: 0,
    }}>
      <div style={{
        width: '100%', height: '100%',
        background: BRAND.paper,
        borderRadius: width * 0.1,
        overflow: 'hidden',
        position: 'relative',
      }}>
        {/* Dynamic Island */}
        <div style={{
          position: 'absolute', top: width * 0.04, left: '50%', transform: 'translateX(-50%)',
          width: width * 0.32, height: width * 0.08,
          background: '#0a0a0a', borderRadius: width * 0.04, zIndex: 10,
        }} />
        {children}
      </div>
    </div>
  );
}

// ─ Android phone frame (Pixel-style hole-punch camera) ─
function AndroidFrame({ width = 260, children, rotate = 0, shadow = true }) {
  const height = Math.round(width * 2.06);
  return (
    <div style={{
      width, height,
      background: '#1a1a1a',
      borderRadius: width * 0.08,
      padding: width * 0.025,
      transform: `rotate(${rotate}deg)`,
      boxShadow: shadow ? '0 30px 60px -15px rgba(0,0,0,0.3), 0 15px 30px -10px rgba(0,0,0,0.2)' : 'none',
      position: 'relative',
      flexShrink: 0,
    }}>
      <div style={{
        width: '100%', height: '100%',
        background: BRAND.paper,
        borderRadius: width * 0.06,
        overflow: 'hidden',
        position: 'relative',
      }}>
        {/* Hole-punch camera */}
        <div style={{
          position: 'absolute', top: width * 0.04, left: '50%', transform: 'translateX(-50%)',
          width: width * 0.06, height: width * 0.06,
          background: '#0a0a0a', borderRadius: '50%', zIndex: 10,
        }} />
        {children}
      </div>
    </div>
  );
}

// ─ Einkaufsheld list screen (inside phone) ────────────
function AppListScreen({ width = 260, highlight = null, lang = 'de' }) {
  const t = T[lang];
  const s = (n) => n * (width / 260);
  const items = lang === 'de' ? [
    { cat: 'Obst & Gemüse', items: [
      { name: 'Tomaten', qty: '500g', check: false },
      { name: 'Basilikum', qty: '1 Bund', check: false },
      { name: 'Knoblauch', qty: '2 Zehen', check: false },
    ]},
    { cat: 'Milchprodukte', items: [
      { name: 'Mozzarella', qty: '200g', check: false },
      { name: 'Parmesan', qty: '100g', check: true },
    ]},
    { cat: 'Backwaren', items: [
      { name: 'Ciabatta', qty: '1', check: false },
    ]},
  ] : [
    { cat: 'Produce', items: [
      { name: 'Tomatoes', qty: '500g', check: false },
      { name: 'Basil', qty: '1 bunch', check: false },
      { name: 'Garlic', qty: '2 cloves', check: false },
    ]},
    { cat: 'Dairy', items: [
      { name: 'Mozzarella', qty: '200g', check: false },
      { name: 'Parmesan', qty: '100g', check: true },
    ]},
    { cat: 'Bakery', items: [
      { name: 'Ciabatta', qty: '1', check: false },
    ]},
  ];
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', fontFamily: FONTS.sans, paddingTop: s(52) }}>
      {/* Header */}
      <div style={{ padding: `0 ${s(16)}px ${s(8)}px` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `${s(10)}px ${s(14)}px`, background: BRAND.white, borderRadius: s(10), marginBottom: s(10), boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <span style={{ fontWeight: 600, fontSize: s(15), color: BRAND.ink }}>{t.wocheinkauf}</span>
          <span style={{ color: BRAND.ink, fontSize: s(14) }}>⌄</span>
        </div>
        <div style={{ display: 'flex', padding: s(14), background: BRAND.white, borderRadius: s(12), justifyContent: 'space-around', boxShadow: '0 2px 4px rgba(0,0,0,0.04)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: s(20), fontWeight: 700, color: BRAND.ink }}>6</div>
            <div style={{ fontSize: s(10), color: BRAND.ink3 }}>{t.remaining}</div>
          </div>
          <div style={{ width: 1, background: BRAND.border }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: s(20), fontWeight: 700, color: BRAND.ink }}>1</div>
            <div style={{ fontSize: s(10), color: BRAND.ink3 }}>{t.completed}</div>
          </div>
        </div>
      </div>
      {/* Items */}
      <div style={{ flex: 1, overflow: 'hidden', padding: `${s(8)}px ${s(16)}px` }}>
        {items.map((cat, i) => (
          <div key={i} style={{ marginTop: s(14) }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: s(6), marginBottom: s(8), paddingLeft: s(4) }}>
              <span style={{ fontSize: s(10), fontWeight: 700, color: BRAND.secondary, letterSpacing: 0.5, textTransform: 'uppercase' }}>{cat.cat}</span>
              <span style={{ background: BRAND.secondary, color: '#fff', fontSize: s(9), fontWeight: 700, padding: `${s(1)}px ${s(6)}px`, borderRadius: s(8) }}>{cat.items.length}</span>
            </div>
            {cat.items.map((item, j) => {
              const isHigh = highlight && item.name === highlight;
              return (
                <div key={j} style={{
                  display: 'flex', alignItems: 'center', gap: s(10),
                  padding: `${s(10)}px ${s(12)}px`, background: BRAND.white, borderRadius: s(10),
                  marginBottom: s(6),
                  border: isHigh ? `2px solid ${BRAND.primary}` : 'none',
                  boxShadow: isHigh ? `0 0 0 4px ${BRAND.primary}22` : '0 1px 2px rgba(0,0,0,0.04)',
                }}>
                  <div style={{
                    width: s(18), height: s(18), borderRadius: s(9),
                    border: `1.5px solid ${item.check ? BRAND.secondary : BRAND.border}`,
                    background: item.check ? BRAND.secondary : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {item.check && <span style={{ color: '#fff', fontSize: s(10) }}>✓</span>}
                  </div>
                  <span style={{ flex: 1, fontSize: s(13), color: item.check ? BRAND.ink3 : BRAND.ink, textDecoration: item.check ? 'line-through' : 'none', fontWeight: 500 }}>{item.name}</span>
                  <span style={{ fontSize: s(11), color: BRAND.ink3 }}>{item.qty}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {/* FAB */}
      <div style={{ position: 'absolute', right: s(16), bottom: s(72), width: s(46), height: s(46), borderRadius: s(23), background: BRAND.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 16px ${BRAND.primary}55`, color: '#fff', fontSize: s(22), fontWeight: 300 }}>+</div>
      {/* Tab bar */}
      <div style={{ display: 'flex', justifyContent: 'space-around', padding: `${s(8)}px 0 ${s(14)}px`, background: BRAND.white, borderTop: `1px solid ${BRAND.borderLight || '#f0f0f0'}` }}>
        {[
          { label: t.tab_list, icon: '🛒', active: true },
          { label: t.tab_recipes, icon: '📖' },
          { label: t.tab_import, icon: '⬇', active: false, highlight: highlight === 'import' },
          { label: t.tab_archive, icon: '🗂' },
        ].map((tab, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: s(2) }}>
            <div style={{
              width: s(22), height: s(22), borderRadius: s(6),
              background: tab.highlight ? BRAND.primary : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: tab.active ? BRAND.primary : (tab.highlight ? '#fff' : BRAND.ink3),
              fontSize: s(13),
            }}>{tab.icon}</div>
            <span style={{ fontSize: s(9), fontWeight: 600, color: tab.active ? BRAND.primary : BRAND.ink3 }}>{tab.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─ Einkaufsheld import screen (screenshot→list) ──────
function AppImportScreen({ width = 260, lang = 'de' }) {
  const t = T[lang];
  const s = (n) => n * (width / 260);
  const detected = lang === 'de' ? [
    { name: 'Tomaten', qty: '500g', cat: 'Obst & Gemüse' },
    { name: 'Mozzarella', qty: '200g', cat: 'Milch' },
    { name: 'Basilikum', qty: '1 Bund', cat: 'Kräuter' },
    { name: 'Olivenöl', qty: '3 EL', cat: 'Öl & Essig' },
    { name: 'Ciabatta', qty: '1', cat: 'Backwaren' },
    { name: 'Knoblauch', qty: '2 Zehen', cat: 'Obst & Gemüse' },
  ] : [
    { name: 'Tomatoes', qty: '500g', cat: 'Produce' },
    { name: 'Mozzarella', qty: '200g', cat: 'Dairy' },
    { name: 'Basil', qty: '1 bunch', cat: 'Herbs' },
    { name: 'Olive oil', qty: '3 tbsp', cat: 'Oil & Vinegar' },
    { name: 'Ciabatta', qty: '1', cat: 'Bakery' },
    { name: 'Garlic', qty: '2 cloves', cat: 'Produce' },
  ];
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', fontFamily: FONTS.sans, paddingTop: s(52), background: BRAND.paper }}>
      <div style={{ padding: `0 ${s(16)}px ${s(8)}px` }}>
        <div style={{ fontSize: s(22), fontWeight: 700, color: BRAND.ink, marginBottom: s(4) }}>{lang === 'de' ? 'Rezept importieren' : 'Import recipe'}</div>
        <div style={{ fontSize: s(12), color: BRAND.ink3 }}>{lang === 'de' ? '6 Zutaten erkannt' : '6 ingredients detected'}</div>
      </div>
      {/* Source preview */}
      <div style={{ margin: `${s(12)}px ${s(16)}px`, background: BRAND.white, borderRadius: s(12), padding: s(12), display: 'flex', gap: s(12), alignItems: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
        <div style={{
          width: s(54), height: s(54), borderRadius: s(10),
          background: `repeating-linear-gradient(45deg, ${BRAND.creamDeep}, ${BRAND.creamDeep} 4px, ${BRAND.cream} 4px, ${BRAND.cream} 8px)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: BRAND.ink3, fontSize: s(8), fontFamily: FONTS.mono, textAlign: 'center',
        }}>{lang === 'de' ? 'Foto' : 'photo'}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: s(13), fontWeight: 600, color: BRAND.ink }}>{lang === 'de' ? 'Tomaten-Mozzarella-Ciabatta' : 'Tomato Mozzarella Ciabatta'}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: s(4), marginTop: s(4) }}>
            <span style={{ display: 'inline-block', width: s(6), height: s(6), borderRadius: s(3), background: BRAND.success }}/>
            <span style={{ fontSize: s(10), color: BRAND.success, fontWeight: 600 }}>{lang === 'de' ? 'KI-Analyse abgeschlossen' : 'AI analysis complete'}</span>
          </div>
        </div>
      </div>
      {/* Detected list */}
      <div style={{ flex: 1, overflow: 'hidden', padding: `0 ${s(16)}px` }}>
        {detected.map((item, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: s(10),
            padding: `${s(10)}px ${s(12)}px`, background: BRAND.white, borderRadius: s(10),
            marginBottom: s(6),
            animation: `ekhPulse 2s ease-in-out ${i * 0.15}s infinite`,
            boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
          }}>
            <div style={{ width: s(18), height: s(18), borderRadius: s(9), border: `1.5px solid ${BRAND.primary}`, background: BRAND.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: s(10), fontWeight: 700 }}>✓</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: s(13), color: BRAND.ink, fontWeight: 500 }}>{item.name}</div>
              <div style={{ fontSize: s(10), color: BRAND.ink3 }}>{item.cat}</div>
            </div>
            <span style={{ fontSize: s(11), color: BRAND.ink2, fontWeight: 500 }}>{item.qty}</span>
          </div>
        ))}
      </div>
      {/* Add to list button */}
      <div style={{ padding: s(16) }}>
        <div style={{
          background: BRAND.primary, color: '#fff',
          padding: `${s(12)}px`, borderRadius: s(12),
          textAlign: 'center', fontWeight: 700, fontSize: s(14),
          boxShadow: `0 6px 12px ${BRAND.primary}44`,
        }}>{lang === 'de' ? 'Zur Liste hinzufügen' : 'Add to list'}</div>
      </div>
    </div>
  );
}

// ─ Slide scaffold: fixed-size stage that scales via design canvas ─
function Slide({ w, h, bg = BRAND.cream, children, style = {} }) {
  return (
    <div style={{
      width: w, height: h,
      background: bg,
      fontFamily: FONTS.sans,
      color: BRAND.ink,
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }}>{children}</div>
  );
}

// ─ Reusable decorative bits ───────────────────────────
// iOS-style rounded app-icon tile (22.5% corner radius matches iOS superellipse-ish look)
function AppIconTile({ size = 56, background = '#fff' }) {
  return (
    <div style={{
      width: size, height: size,
      borderRadius: size * 0.225,
      background,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
      boxShadow: '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(255,255,255,0.4)',
      flexShrink: 0,
    }}>
      <img src={window.__resources.appIcon} alt="Einkaufsheld"
           width={size * 0.82} height={size * 0.82}
           style={{ display: 'block', objectFit: 'contain' }} />
    </div>
  );
}

function BrandMark({ size = 28, onDark = false, logoOnly = false }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.32 }}>
      <AppIconTile size={size * 1.25} />
      {!logoOnly && (
        <span style={{ fontFamily: FONTS.sans, fontWeight: 700, fontSize: size * 0.6, color: onDark ? '#fff' : BRAND.ink, letterSpacing: -0.3 }}>Einkaufsheld</span>
      )}
    </div>
  );
}

function PageDots({ current, total, size = 6, color = BRAND.ink }) {
  return (
    <div style={{ display: 'flex', gap: size * 1.3 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i === current ? size * 2.5 : size,
          height: size,
          borderRadius: size,
          background: i === current ? color : `${color}44`,
          transition: 'all 0.3s',
        }} />
      ))}
    </div>
  );
}

// Pulse keyframes for animated "detecting" state
if (typeof document !== 'undefined' && !document.getElementById('ekh-keyframes')) {
  const st = document.createElement('style');
  st.id = 'ekh-keyframes';
  st.textContent = `
    @keyframes ekhPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
    @keyframes ekhFadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  `;
  document.head.appendChild(st);
}

Object.assign(window, {
  BRAND, FONTS, T,
  StoreBadges, PhoneFrame, AndroidFrame, AppListScreen, AppImportScreen,
  Slide, BrandMark, AppIconTile, PageDots,
});
