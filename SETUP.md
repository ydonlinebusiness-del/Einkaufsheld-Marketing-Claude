# Einkaufsheld — Social Media Pipeline Setup

Complete guide for connecting the automated marketing pipeline to Instagram and TikTok.

---

## Overview

```
Create content in Claude Code (JSX)
        ↓
Run QA workflow (GitHub Actions)
        ↓  renders all slides as PNG, checks dimensions + file size
        ↓  uploads gallery artifact for visual review
        ↓
Review gallery in browser (download artifact → open index.html)
        ↓
Trigger Post workflow (select slideshow + platforms)
        ↓  renders → uploads to temp GitHub Release → posts → cleanup
        ↓
Live on Instagram and/or TikTok ✓
```

---

## Instagram Setup

### Prerequisites
- A **professional or creator Instagram account** (not personal — personal accounts cannot use the API)
- A **Facebook Page** linked to that Instagram account

### 1. Create a Meta Developer App

1. Go to [developers.facebook.com/apps](https://developers.facebook.com/apps) → **Create App**
2. App type: **Business**
3. Enter app name (e.g. "Einkaufsheld Poster") and email → **Create App**

### 2. Add Instagram Graph API Product

1. In your app dashboard → **Add Product** → find **Instagram Graph API** → **Set Up**
2. Under Instagram Graph API → **Settings**
3. Add your Instagram account under **Instagram Testers**
4. On Instagram: **Settings → Apps and Websites → Tester Invites** → Accept

### 3. Get an Access Token

**Short-lived (for testing):**

1. Go to [developers.facebook.com/tools/explorer](https://developers.facebook.com/tools/explorer)
2. Select your app → **Generate Access Token**
3. Grant permissions: `instagram_basic`, `instagram_content_publish`, `pages_read_engagement`

**Long-lived (~60 days, for production):**

```bash
curl -X GET \
  "https://graph.instagram.com/access_token?grant_type=ig_exchange_token\
&client_id=YOUR_APP_ID&client_secret=YOUR_APP_SECRET&access_token=YOUR_SHORT_TOKEN"
```

### 4. Find Your Instagram User ID

```bash
curl "https://graph.instagram.com/me?fields=id,username&access_token=YOUR_TOKEN"
```

The `id` field is your numeric Instagram User ID (e.g. `17841400000000000`).

### 5. Refresh Token (every 60 days)

```bash
curl -X GET \
  "https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=YOUR_CURRENT_TOKEN"
```

Set a calendar reminder 50 days after each token generation.

---

## TikTok Setup

### 1. Create a TikTok Developer Account

1. Go to [developers.tiktok.com](https://developers.tiktok.com) → **Manage Apps** → **Create App**
2. App name: "Einkaufsheld" — Platform: **Web**
3. Add products: **Content Posting API** → Request scopes:
   - `video.publish` (for photo posts / video posts)
   - `video.upload` (optional, for chunked upload)

### 2. Get an Access Token

TikTok uses OAuth 2.0. To get a token:

1. In your TikTok app settings, go to **Sandbox** → add your TikTok account as a tester
2. Use the OAuth flow to authorize and receive an access token
3. The access token has a fixed expiry (usually 24h in sandbox, 30 days in production)

**Quick token using TikTok CLI (dev):**
```bash
# Visit this URL in a browser, authorize, copy the code from the redirect:
https://www.tiktok.com/v2/auth/authorize?client_key=YOUR_CLIENT_KEY&scope=video.publish&response_type=code&redirect_uri=YOUR_REDIRECT&state=random

# Exchange code for token:
curl -X POST "https://open.tiktokapis.com/v2/oauth/token/" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_key=YOUR_CLIENT_KEY&client_secret=YOUR_CLIENT_SECRET&code=YOUR_CODE&grant_type=authorization_code&redirect_uri=YOUR_REDIRECT"
```

> **Note:** TikTok's Content Posting API supports photo slideshows (up to 35 images).
> The pipeline posts carousel slides as a TikTok photo post.

---

## GitHub Secrets

Go to **Settings → Secrets and variables → Actions → New repository secret** for each:

| Secret | Value | Required for |
|---|---|---|
| `INSTAGRAM_USER_ID` | Your numeric Instagram User ID | Instagram |
| `INSTAGRAM_ACCESS_TOKEN` | Long-lived Instagram access token | Instagram |
| `TIKTOK_ACCESS_TOKEN` | TikTok OAuth access token | TikTok |

> `GITHUB_TOKEN` is provided automatically by Actions — no need to add it.

---

## Workflows

### QA — Render & Review

**Trigger:** Manually, or automatically on push to `project/slideshow-*.jsx`

1. Go to **Actions → QA — Render & Review** → **Run workflow**
2. Choose: slideshow(s), format, language
3. Wait ~2–5 min for rendering
4. Download the **qa-gallery** artifact
5. Unzip and open `index.html` in your browser
6. Review every slide, check pass/fail badges

### Post to Social Media

**Trigger:** Manually

1. Go to **Actions → Post to Social Media** → **Run workflow**
2. Choose:
   - **Slideshow**: 1–10
   - **Format**: `carousel` (1080×1350) or `reel` (1080×1920)
   - **Platforms**: `instagram`, `tiktok`, or `instagram,tiktok`
   - **Language**: `de` or `en`
   - **Caption**: leave blank for default caption
3. Click **Run workflow**

The workflow renders → uploads to temp GitHub Release → posts → deletes the release.
On failure, rendered PNGs are saved as a debug artifact.

### Automated Scheduling

To post automatically, uncomment the `schedule` block in `.github/workflows/post.yml`:

```yaml
schedule:
  - cron: '0 9 * * 2'   # Every Tuesday at 09:00 UTC
```

Add a `env:` block with hardcoded values since `inputs` don't work on scheduled runs:

```yaml
env:
  SLIDESHOW: '5'
  FORMAT: carousel
  PLATFORMS: instagram,tiktok
  LANG: de
```

---

## Content Creation Workflow

1. **Write new slideshow JSX** in `project/slideshow-N.jsx` (copy an existing one as template)
2. **Register it** in `scripts/render.mjs` under `SLIDESHOWS` and `scripts/run.mjs` under `defaultCaption`
3. **Regenerate `render-single.html`** if the JSX renders something new:
   ```bash
   python3 generate-render-html.py
   ```
4. **Push to GitHub** → QA workflow runs automatically and uploads a gallery artifact
5. **Review the gallery** → if it looks good, trigger the Post workflow

---

## Troubleshooting

**"Missing INSTAGRAM_USER_ID or INSTAGRAM_ACCESS_TOKEN"**
→ Check secrets in GitHub Settings → Secrets.

**"Instagram API error: OAuthException"**
→ Token expired or missing permissions. Refresh it (see Instagram Setup Step 5).

**"TikTok API error [spam_risk_too_many_posts]"**
→ TikTok rate-limits posting. Wait a few hours and try again.

**Slides render blank**
→ Download the `render-output` artifact from the failed run to inspect the PNGs.
→ Check that `render-single.html` is up to date (run `python3 generate-render-html.py`).

**"CAROUSEL_CHILD_NOT_SAME_ASPECT_RATIO"**
→ All slides in a carousel must match dimensions. Each format (`carousel`/`reel`) produces consistent sizes.

**QA gallery shows wrong dimensions**
→ The render is using the wrong viewport. Check that `render-single.html` was regenerated after JSX changes.
