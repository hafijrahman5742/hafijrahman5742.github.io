# Rushd Academy website & panel

- Site: https://academy.rushdnetwork.com (source in `rushd-academy/index.html`, single-page app, EN/বাংলা)
- Panel: https://academy.rushdnetwork.com/panel/ (`rushd-academy/panel/index.html`, Firebase Auth + Firestore)
- Hosting: GitHub Pages (this repo) behind Cloudflare (Worker `rushdacademy-live`, DNS on Cloudflare). Bot Fight Mode must stay OFF (it blocked the owner's network).
- Deploy: commit to `main`; GitHub Pages + Cloudflare cache may take a few minutes. Verify live after every deploy. Keep a backup/branch before risky changes.
- Content updates: edit `rushd-academy/index.html` (course data in the COURSES object, Bengali strings in I18N). Do not break the WhatsApp flow, language toggle, or consent-gated Facebook embed.
- Security: see SECURITY.md. Never commit secrets or student data.
