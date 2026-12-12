# SNAKE ONLINE — Premium Edition

Telegram Mini App starter for a 3D multiplayer snake game. Includes a Three.js client,
Socket.IO game server, Telegram bot/payment scaffolding, season leaderboard, inventory,
and an idempotent season-reward worker.

## Stack
- Client: Vite, TypeScript, Three.js, Telegram Web Apps SDK
- Server: Node.js, Express, Socket.IO
- Storage: SQLite (better-sqlite3)
- Payments: Telegram Stars (`XTR`) invoice flow scaffold
- Deployment: Docker Compose

## Quick start
1. Install Docker + Docker Compose.
2. Copy `.env.example` to `.env` and fill in `BOT_TOKEN`, `WEBAPP_URL`, and `ADMIN_IDS`.
3. Run `docker compose up --build`.
4. Set the Telegram bot menu button to the deployed HTTPS `WEBAPP_URL`.

For local development without Docker:
- `cd server && npm install && npm run dev`
- `cd client && npm install && npm run dev`

## Important production checklist
- Use HTTPS and a real Telegram bot token.
- Configure Telegram Mini App `initData` validation (server middleware is included).
- Configure Stars payment webhook / `successful_payment` handling and test with Telegram.
- Set a strong `SESSION_SECRET`.
- Back up `server/data/`.
- Configure moderation, rate limits, monitoring, and privacy/terms pages.
- The included game server is a playable prototype foundation, not a cheat-proof esports service.
  Before public ranked seasons, add persistent match event validation, reconnect handling,
  abuse detection, and load testing.
- Player-to-player marketplace settlement is deliberately not enabled in this starter.
  Telegram Stars are not a general-purpose transferable cash balance. Do not promise cash-out
  or off-platform settlement. The current shop supports direct cosmetic purchases; marketplace
  listings are a non-payment UI/API foundation pending compliant settlement design.

## Project layout
- `client/` 3D web game, UI, custom SVG icon set
- `server/` API, realtime game room, SQLite schema, season reward worker
- `bot/` Telegram bot webhook and Stars invoice scaffolding
- `docker-compose.yml` deployment
