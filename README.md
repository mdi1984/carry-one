<p align="center">
  <a href="https://carry-one.mdietrich.at"><img src="docs/coin.svg" width="64" alt=""></a>
</p>
<h1 align="center">Carry One</h1>
<p align="center">
  <strong>Make ten. Leave one.</strong><br>
  A quiet number puzzle for the space beside your video.
</p>
<p align="center">
  <a href="https://carry-one.mdietrich.at"><strong>Play at carry-one.mdietrich.at ↗</strong></a>
</p>

<p align="center">
  <a href="https://carry-one.mdietrich.at"><img src="docs/gameplay.gif" width="296" alt="A player solves the first puzzle by tracing four paths that each add up to ten. The last tile turns into a gold medal."></a>
</p>

## The trick is where you stop

Tap or drag across neighboring numbers to make **10**. You can turn corners, but you can't move diagonally or visit a tile twice in one path. The path disappears and a **1** lands on its last square.

Trace **6 → 4** and the 1 lands on the right. Trace **4 → 6** across those same tiles and it lands on the left. That one square can make the difference between connecting the remaining numbers and cutting them off.

Finish with a single tile. If there's a ★, finish there.

## Pick a puzzle

- **Classic** offers 48 boards from 3 × 3 to 5 × 5, including star finishes. The game warns you when you reach a dead end and tells you how far to undo.
- **Daily** gives everyone the same board at midnight in Vienna. Weekdays are 4 × 4 and weekends are 5 × 5. Start with 100 points, spend 10 for a hint or 5 to undo a merge, and take as long as you like.

Progress stays in your browser. Sharing a daily score is optional. The leaderboard groups entries by score and gives ties the same rank. No sign-up required.

Prefer to play offline? Download [the standalone game](https://raw.githubusercontent.com/mdi1984/carry-one/main/carry-one.html) and open it in your browser. Both modes work offline. Shared rankings need the hosted game.

<details>
<summary><strong>Keyboard controls</strong></summary>

| Key | Action |
| --- | --- |
| Arrow keys | Move between tiles |
| Enter or Space | Select a tile |
| Esc | Clear the current path |
| Z | Undo |
| H | Hint |

</details>

## Development

The game lives in a single HTML file. A Cloudflare Worker and a SQLite-backed Durable Object handle the daily leaderboard. To run both locally with Node.js 24, use the commands below.

```sh
npm ci
npm test
npx wrangler dev
```

The [GitHub Actions workflow](https://github.com/mdi1984/carry-one/actions/workflows/deploy.yml) checks all 48 original boards, 60 daily boards, the home page and the score API. Pushes to `main` deploy after the checks pass. See [deployment and privacy notes](DEPLOY.md).
