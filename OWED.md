# Owed outside the code

## Before galileocap.me is live

### First deploy
Done 2026-12-10: Pages source set to Actions, run 2 of the Deploy workflow passed.

### Custom domain on GitHub
Settings → Pages → Custom domain: `galileocap.me`, then Enforce HTTPS once the certificate is issued. Verify the domain under the account's Settings → Pages so no other repository can claim it.

### DNS at the registrar
Done 2026-12-10: apex A and AAAA records point at GitHub Pages and `www` is a CNAME to `galileocap.github.io`, all at Opalstack's nameservers.

### Mail alias
Done 2026-12-10: `hi@galileocap.me` forwards to the owner's inbox through Opalstack, and the owner's test mail arrived.
