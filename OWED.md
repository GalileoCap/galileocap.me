# Owed outside the code

## Before galileocap.me is live

### First deploy
Push `main`. The workflow builds and deploys to GitHub Pages. It needs Settings → Pages → Source set to GitHub Actions.

### Custom domain on GitHub
Settings → Pages → Custom domain: `galileocap.me`, then Enforce HTTPS once the certificate is issued. Verify the domain under the account's Settings → Pages so no other repository can claim it.

### DNS at the registrar
- Apex `galileocap.me`, A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
- Apex `galileocap.me`, AAAA records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
- `www`: CNAME to `galileocap.github.io`. GitHub then redirects `www` to the apex.

### Mail alias
`hi@galileocap.me` forwarding to the owner's inbox, set at the registrar. Send a test mail once it is set.
