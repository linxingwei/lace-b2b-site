# VELORACE LACE — Catalog Admin V1 preview
This branch is for preview only. It does not change the existing production pages, canonical URLs, GSC, GA4 or production sitemap. The dashboard is available at /catalog-admin/index.html; generated pages are under /catalog-preview/*.html and are explicitly noindex. Do not promote this branch as a production release.

## What works
- Brand-specific catalog editor and IndexedDB draft persistence (per browser and origin).
- CSV/Excel (.xlsx first worksheet) and link-list import. SKU and source deduplication. Source descriptions are internal notes, never automatically republished.
- Public HTTPS page HTML and candidate image acquisition via a server endpoint; authenticated requests only, pinned public IPv4, no private IP or redirects to private destinations, bounded files and timeouts. A saved HTML file may be imported when a source requires login or JavaScript. No login bypass.
- Authorized product image uploads/remote image import, WebP conversion (browser canvas), file size checks, Alt editing.
- Rule-based SEO drafts; optional Claude generation via FableAI uses reviewable source facts; no invented material, measurement, claims or search volumes.
- Reviewed data and authorized images can be published in batches of at most 10 product pages, 3MB total payload. The server creates a Git tree + commit, fast-forwards only preview/catalog-admin-v1, and updates the preview index and manifest. Stable SKU/slug collisions reject the whole batch. No supplier URL or private source notes are in published output.
- The published preview templates have noindex, simple brand styling and current contact link. They are not production-ready product pages.

## Preview configuration required
In Vercel Project → Settings → Environment Variables, scope the following secrets **only to Preview** (prefer branch-specific scope). Never add them to source or browser storage.
- CATALOG_ADMIN_TOKEN: your own random administrator password (8+ characters, no leading or trailing whitespace). A random longer password is strongly recommended for real operations. Enter it temporarily in the dashboard connection settings; the UI verifies it with the server before use.
- GITHUB_CATALOG_TOKEN: fine-grained GitHub repository Contents read/write token for ONLY this repository. Use a least-privilege GitHub App instead for production. The server is hardcoded to preview/catalog-admin-v1. Do not enter token in UI.
- CLAUDE_API_KEY: optional FableAI relay API key. Paste it ONLY into Vercel Preview environment variables; do not send it in chat, source code, or the admin UI. Requests go exclusively to https://api.fableaiapi.com/v1/messages using the Anthropic-compatible format. Usage may incur fees. Only approved product facts and keyword notes are sent; do not include confidential or personal information.
- CLAUDE_MODEL: optional Claude model ID available in your FableAI account; defaults to claude-sonnet-5-6 (documented FableAI example). No OpenAI fallback, legacy OPENAI_API_KEY/CATALOG_AI_MODEL are ignored.
- Check GET /api/catalog-admin for readiness (no secrets); POST check_auth confirms administrator password without spending API credits. Readiness does not verify the relay key; run one reviewed Claude copy generation after adding your key.
After setting, redeploy Preview. For publishing, VERCEL_ENV must be preview; no main branch writes. The Vercel Preview deployment should stay protected. The API only exposes service readiness without credentials.
Semrush search volume integration is not active; input verified keyword results manually. Direct acquisition is not guaranteed for 1688 or protected/dynamic pages. The dashboard does not operate a crawler against whole stores.

## Before production
Confirm deployed API and protected admin access; migrate local drafts to per-site authenticated database/object storage, use durable queue for large batches, add update/withdraw/version recovery, integrate each site's native template, product listing, internal links, approved sitemap, canonical, analytics and live deployment gates. Test verified source images and copy on Preview (20 real products each proposed). Never publish source images, descriptions, or undocumented claims without rights/verification. Do not deploy these preview paths to search.

## 店小宝导入及图片审核 (V1.2)
- Import downloaded ZIP archives with one or more XLSX exports; also accepts the original XLSX directly. Chinese headers, canonical 1688 offer IDs, candidate image URLs and private supplier fields are mapped to local unapproved drafts. No URLs are fetched automatically. Supplier purchase prices/SKU prices remain local and are not sent to Claude or published. Categories are suggestions; confirm them before publishing.
- Every final image must be individually confirmed free of unauthorized seller marks and Chinese text. Replace with correctly licensed, edited/English assets as needed. Automated logo removal/OCR is not implemented. Both the UI and publish API require image review. Missing detail text or specifications must be supplied/verified, never fabricated.
