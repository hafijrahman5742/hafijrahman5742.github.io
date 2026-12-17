# Security Policy

Rushd Academy handles children's information; privacy and security are the top priority.

- Never commit secrets (API keys with write power, passwords, service accounts, tokens) or student/parent data, exports or backups to this repository.
- The Firebase web apiKey in the panel is a public identifier, not a secret. Data protection is enforced by Firestore Security Rules (production rules, login-only, family-scoped) and Firebase Authentication.
- Report a vulnerability privately to the academy owner via WhatsApp +880 1818-787900 or rushdnetwork@gmail.com. Please do not open a public issue with student data or exploit details.
