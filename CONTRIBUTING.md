# Contributing to LIVRE

Thanks for wanting to help! LIVRE is a real shop's platform, built in Lebanon, and the goal is to make it a solid open base any small shop can run. Contributions in English or Arabic are welcome.

## Run it in 2 minutes

```bash
git clone https://github.com/Moemenakari/livrelb.git
cd livrelb
npm install
npm run dev
```

Open http://localhost:3000. Without a `.env.local` the store runs on the built-in sample catalog, so you don't need a Supabase account to work on the storefront. For the database, admin and hosting, see [`docs/database.md`](docs/database.md) and [`docs/hosting.md`](docs/hosting.md).

## Before you open a pull request

```bash
npm run check   # lint + typecheck + translations + unit tests
npm run build   # production build; fails if a store page stops being static
```

CI runs the same steps on every pull request.

## Codebase rules

- **No hardcoded text.** Every UI string lives in `messages/en.json` (ESLint blocks text in JSX).
- **RTL-ready.** Use logical Tailwind classes (`ms-*`, `pe-*`, `start-*`, `text-start`), never left/right.
- **Money in cents, phones in E.164.** See `src/lib/phone.ts` and `docs/database.md`.
- **Never trust the browser.** Prices, stock and discounts are always recomputed on the server.
- **Store pages stay static.** `npm run build` fails otherwise.
- **Mobile first.** Check every screen at 375px.
- **Tests for logic.** Pure helpers in `src/lib/` get a test in `tests/` (Vitest).
- **Database changes** go in a new file in `supabase/migrations/`, with Row Level Security in mind.

## Commits and pull requests

- Small, focused pull requests are easiest to review.
- Use clear commit messages, e.g. `fix(checkout): keep the coupon after a reload`.
- Explain what changed and why, and add screenshots (375px and desktop) for UI changes.

## Good places to start

Look for issues labeled [`good first issue`](https://github.com/Moemenakari/livrelb/labels/good%20first%20issue) or [`help wanted`](https://github.com/Moemenakari/livrelb/labels/help%20wanted). Adding the Arabic translation (a new `messages/ar.json`, the code is already RTL-ready) is a great first contribution.

## Security

Please don't open public issues for security problems. See [SECURITY.md](SECURITY.md).

By contributing you agree that your work is released under the [MIT License](LICENSE) and that you follow the [Code of Conduct](CODE_OF_CONDUCT.md).
