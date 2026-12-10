# Village Market — landing page

Static site for GitHub Pages. No build step.

## Before going live
Edit the CONFIG block at the bottom of `index.html`:
- `WHATSAPP_URL` — your WhatsApp Business short link (Business app → Tools → Short link)
- `VIDEO_URL` — YouTube embed URL or `video/brand.mp4` (empty = "coming soon" placeholder)

## Deploy
    gh repo create village-market --public --source=. --push
    gh api -X POST repos/{owner}/village-market/pages -f "source[branch]=main" -f "source[path]=/"
Site: https://<user>.github.io/village-market/
