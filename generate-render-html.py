#!/usr/bin/env python3
"""Generate render-single.html by inlining all JSX files and the app icon."""

import base64
import os

PROJECT_DIR = os.path.join(os.path.dirname(__file__), 'project')
OUTPUT_PATH = os.path.join(PROJECT_DIR, 'render-single.html')

# Read app icon as base64 data URL
icon_path = os.path.join(PROJECT_DIR, 'app-icon.png')
with open(icon_path, 'rb') as f:
    icon_b64 = base64.b64encode(f.read()).decode('utf-8')
icon_data_url = f'data:image/png;base64,{icon_b64}'

# Read all JSX files
def read_jsx(filename):
    path = os.path.join(PROJECT_DIR, filename)
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

brand_jsx = read_jsx('brand.jsx')
slideshows = [read_jsx(f'slideshow-{i}.jsx') for i in range(1, 11)]

# Patch brand.jsx: replace the relative ./app-icon.png reference with the data URL
brand_jsx_patched = brand_jsx.replace(
    'src="./app-icon.png"',
    f'src="{icon_data_url}"'
)

# Build the render logic (verbatim from spec)
render_logic = """
const params = new URLSearchParams(location.search);
const ss   = params.get('ss') || '5';
const n    = parseInt(params.get('n') || '1');
const w    = parseInt(params.get('w') || '1080');
const h    = parseInt(params.get('h') || '1920');
const lang = params.get('lang') || 'de';

const SLIDE_MAP = {
  '1':  (n, w, h, lang) => <S1Slide n={n} w={w} h={h} lang={lang} />,
  '2':  (n, w, h, lang) => <S2Slide n={n} w={w} h={h} lang={lang} />,
  '3':  (n, w, h, lang) => <S3Slide n={n} w={w} h={h} lang={lang} />,
  '4':  (n, w, h, lang) => <S4Slide n={n} w={w} h={h} lang={lang} />,
  '5':  (n, w, h, lang) => <S5Slide n={n} w={w} h={h} lang={lang} />,
  '6':  (n, w, h, lang) => <S6Slide n={n} w={w} h={h} lang={lang} />,
  '7':  (n, w, h, lang) => <S7Slide n={n} w={w} h={h} lang={lang} />,
  '8':  (n, w, h, lang) => <S8Slide n={n} w={w} h={h} lang={lang} />,
  '9':  (n, w, h, lang) => <S9Slide n={n} w={w} h={h} lang={lang} />,
  '10': (n, w, h, lang) => <S10Slide n={n} w={w} h={h} lang={lang} />,
};

// Set exact dimensions on body
document.documentElement.style.cssText = `margin:0;padding:0;width:${w}px;height:${h}px;overflow:hidden`;
document.body.style.cssText = `margin:0;padding:0;width:${w}px;height:${h}px;overflow:hidden;background:#fff`;

const start = () => {
  const allLoaded = window.S1Slide && window.S2Slide && window.S3Slide && window.S4Slide &&
    window.S5Slide && window.S6Slide && window.S7Slide && window.S8Slide &&
    window.S9Slide && window.S10Slide;
  if (!allLoaded) return setTimeout(start, 30);

  const root = document.getElementById('root');
  root.style.cssText = `width:${w}px;height:${h}px;overflow:hidden;position:relative`;

  const render = SLIDE_MAP[ss];
  if (!render) { document.title = 'error'; return; }

  ReactDOM.createRoot(root).render(render(n, w, h, lang));
  // Signal ready after fonts have a chance to load
  setTimeout(() => {
    window.__ready = true;
    document.title = 'ready';
  }, 1500);
};
start();
"""

# Assemble the HTML
html = f"""<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Einkaufsheld Slide Renderer</title>
  <style>
    * {{ box-sizing: border-box; }}
    html, body {{
      margin: 0;
      padding: 0;
      overflow: hidden;
    }}
    #root {{
      display: block;
      overflow: hidden;
    }}
  </style>
  <!-- React + Babel (CDN, loaded before any JSX) -->
  <script src="https://unpkg.com/react@18/umd/react.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body>
  <div id="root"></div>

  <!-- brand.jsx (inlined, icon embedded as base64) -->
  <script type="text/babel">
{brand_jsx_patched}
  </script>

  <!-- slideshow-1.jsx -->
  <script type="text/babel">
{slideshows[0]}
  </script>

  <!-- slideshow-2.jsx -->
  <script type="text/babel">
{slideshows[1]}
  </script>

  <!-- slideshow-3.jsx -->
  <script type="text/babel">
{slideshows[2]}
  </script>

  <!-- slideshow-4.jsx -->
  <script type="text/babel">
{slideshows[3]}
  </script>

  <!-- slideshow-5.jsx -->
  <script type="text/babel">
{slideshows[4]}
  </script>

  <!-- slideshow-6.jsx -->
  <script type="text/babel">
{slideshows[5]}
  </script>

  <!-- slideshow-7.jsx -->
  <script type="text/babel">
{slideshows[6]}
  </script>

  <!-- slideshow-8.jsx -->
  <script type="text/babel">
{slideshows[7]}
  </script>

  <!-- slideshow-9.jsx -->
  <script type="text/babel">
{slideshows[8]}
  </script>

  <!-- slideshow-10.jsx -->
  <script type="text/babel">
{slideshows[9]}
  </script>

  <!-- Main render logic -->
  <script type="text/babel">
{render_logic}
  </script>
</body>
</html>"""

with open(OUTPUT_PATH, 'w', encoding='utf-8') as f:
    f.write(html)

print(f"Generated: {OUTPUT_PATH}")
print(f"File size: {os.path.getsize(OUTPUT_PATH):,} bytes ({os.path.getsize(OUTPUT_PATH) // 1024} KB)")
print("Icon data URL length:", len(icon_data_url), "chars")
print("All 10 slideshows inlined successfully.")
