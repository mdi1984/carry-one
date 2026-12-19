# Carry One

Open `carry-one.html` to play offline. The daily board also works offline. Shared rankings require the Worker.

## Automatic deployment

Push to `main` to run the puzzle and leaderboard tests, package the Worker and deploy it using GitHub Actions. Pull requests run tests and a dry run. The Actions tab also supports a manual run on `main`.

The production job reads the repository variable `CLOUDFLARE_ACCOUNT_ID` and encrypted secret `CLOUDFLARE_API_TOKEN`. Rotate the secret in the repository settings if necessary. Keep tokens out of source control. For local checks, use Node.js 24, `npm ci` and `npm test`.

Edit `carry-one.html` to change the game. Wrangler runs `prepare.mjs` to create the public entry point. The generated directory and local emulator data are ignored by Git.

## Manual deployment from Windows

1. Install Node.js LTS if needed. Extract the whole archive into a folder, then open PowerShell there.
2. Run `npx.cmd wrangler@4.160.0 login` and choose the Cloudflare account with your active domain.
3. Check that the Worker name `carry-one` is available in your account. If an unrelated Worker already uses it, change `name` in `wrangler.jsonc` before deployment.
4. Run `npx.cmd wrangler@4.160.0 deploy`. The build copies the game into `public/index.html`. The first deployment provisions a SQLite-backed Durable Object for score totals. Only the contents of `public` are published as static files.
5. In Cloudflare, open **Workers & Pages → your Worker → Settings → Domains & Routes → Add → Custom Domain**. Choose an unused subdomain such as `carry.example.com` and confirm. Cloudflare creates the DNS record and provisions HTTPS.
6. Visit your chosen address, open Daily, and check Daily leaderboard. Share a score only if you want to add an entry. Use that same address for future play. Saved puzzles reside in browser storage, separately for the local file, the workers.dev address and your custom domain.

For updates, edit the original HTML or Worker, then repeat the deploy command. Keep unrelated files out of `public`. To test the build without publishing, add `--dry-run` to the deploy command. To test the local API, install the tested Wrangler version with `npm.cmd install --no-save wrangler@4.160.0` and run `node test-worker.mjs`.

## Daily rules and data

Daily boards change at midnight in Europe/Vienna, including daylight saving changes. Everyone gets the same puzzle for that date. Weekdays use 4 × 4 and weekends 5 × 5. Each hint costs 10 points and each undone merge costs 5. Shortening an unfinished path costs nothing. Restarting counts the merges it reverses. The first finish locks the score in that browser.

Sharing is opt-in. The score endpoint accepts a date and a score from 0 to 100 in steps of 5. It stores a count for each score on the day. An alarm clears old totals at rollover. Ties share a place. This is a casual leaderboard based on submissions. The game prevents repeated sharing in the same saved game, but cannot verify that each score came from a different person or prevent fabricated scores.

The app uses local storage for game state. It has no analytics, accounts, advertising, tracking cookies or server-side player identifiers. Workers observability is disabled in this configuration. Cloudflare still processes connection data. Review your site’s privacy notice, Cloudflare account settings and applicable privacy obligations before public launch. No guarantee of GDPR compliance is implied.

## Cloudflare references

- [Static assets](https://developers.cloudflare.com/workers/static-assets/get-started/)
- [Durable Objects Free limits](https://developers.cloudflare.com/durable-objects/platform/pricing/)
- [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [Cloudflare privacy policy](https://www.cloudflare.com/privacypolicy/)
