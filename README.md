# Carry One

[Play Carry One](https://carry-one.mdietrich.at)

Trace neighboring tiles to make ten. Each completed path leaves a one on its last square. Finish with one tile, landing on the star when there is one.

Open `carry-one.html` to play offline. The daily board changes at midnight in Vienna. The hosted game adds an optional leaderboard with aggregate scores.

## Development

Use Node.js 24 and run `npm ci`, then `npm test`. The tests verify all original boards, the next 60 daily puzzles, the static home page, and the leaderboard in a local Cloudflare runtime.

Run `npx wrangler dev` for local play with the leaderboard.

## Releases

GitHub Actions tests pull requests. A push to `main` also deploys the game and score API to Cloudflare after the checks pass. See [deployment and privacy notes](DEPLOY.md).
