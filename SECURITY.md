# Security policy

LIVRE runs a live shop that stores customers' names, phone numbers and addresses, so security reports are taken seriously.

## Reporting a vulnerability

**Please do not open a public issue.** Use GitHub's private reporting instead:
[Report a vulnerability](https://github.com/Moemenakari/livrelb/security/advisories/new).

Include what you found, the steps to reproduce it and the impact you expect. You'll get a reply within 3 days, and a fix or a plan within 14 days for confirmed issues. Credit is given in the release notes unless you'd rather stay anonymous.

## Scope

In scope: this repository's code, database migrations and Row Level Security policies, and the live shop at https://shop.livrelb.workers.dev.

Out of scope: denial of service, spam, social engineering, and issues in third-party services (Supabase, Cloudflare) that aren't caused by this code. Please don't access other people's data or place real orders while testing.

## How the project protects data

- Row Level Security on every table; the server's secret key never reaches the browser.
- Prices and totals are always recomputed on the server.
- Signed httpOnly cookies, rate limits on sensitive routes.
- Secrets live only in environment variables, never in the repository.
- Daily database backups are encrypted before they're stored.
