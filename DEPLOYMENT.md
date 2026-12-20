# NGWAO — Cloudflare Pages deployment

## Before publishing
- Set real business email, display phone and WhatsApp number (international digits only) in config.js. These are public contact details, not secrets. Verify prices, stock, photo publishing permission and product provenance. Confirm privacy, returns, delivery and terms disclosures before taking orders. No domain or business information has been assumed.
- Enable MFA/passkeys on GitHub and Cloudflare; use a private repository if desired. Review repository access and branch protection availability. Never commit secrets. Upload this project, excluding dist/ (generated), to the repository.
- Run `python3 scripts/build.py` and preview using `python3 -m http.server 8092 --directory dist`. Python's development server does not apply Cloudflare _headers; use staging to validate actual headers.

## Cloudflare Pages
- Create Pages project using Git integration; select the repository and production branch (usually main). Framework preset: None. Build command: `python3 scripts/build.py`. Output directory: `dist`. Root directory: repository root. No secrets/environment variables needed. Confirm successful build and check the pages.dev preview. Alternatively direct upload the contents of dist/ to a direct-upload Pages project (choose the deployment mode deliberately).
- Add your confirmed custom domain under Custom domains and follow DNS validation. Enable HTTPS redirect, minimum TLS 1.2, DNSSEC after confirming DNS settings, and enable applicable Free managed WAF rules and bot controls in the domain zone. Verify the pages.dev and preview endpoints separately: custom-domain rules do not necessarily cover them. Restrict previews with Cloudflare Access if available. Consider redirecting the public pages.dev hostname to the custom domain after it is live. Enable HSTS only after validating HTTPS and subdomain implications.
- Test headers with `curl -I https://YOUR-DOMAIN/`. Check CSP in browser console, catalogue, details, favourites, basket quantities and WhatsApp links on desktop/mobile. Run an authorized OWASP ZAP baseline scan and review results. Add uptime alerts. Configure separate security scanning (e.g. Gitleaks/Semgrep) if desired; included workflow is basic validation, not comprehensive vulnerability scanning. Confirm all settings in Cloudflare before launch.
- Rollback: use Pages deployment rollback or revert the Git commit. Keep a separate copy of original photos and project. Verify WAF and account settings periodically.

## Security model
No backend or payment secrets. Only explicitly referenced site files go to dist. Strict CSP permits same-origin scripts/styles/images; no inline scripts or external code. HTTPS upgrade directive is browser enforcement, not a substitute for HTTPS redirect. HSTS and DNSSEC require live domain configuration. Client-side basket values are not authoritative. All payments and stock must be confirmed outside the site.
