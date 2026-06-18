# Chip Split

Split poker pots exactly — no rounding, no IOUs.

## Structure

- `mobile/` — React Native (Expo) app
- `server/` — Express.js API (route stubs only)

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the API

```bash
npm run server
```

The server runs at `http://localhost:3001`. Copy `server/.env.example` to `server/.env` if you need to change the port.

### 3. Start the mobile app

```bash
npm run mobile
```

Press `i` for iOS simulator or `a` for Android emulator.

On a physical device, set `extra.apiUrl` in `mobile/app.json` to your machine's LAN IP (e.g. `http://192.168.1.10:3001`).

## API routes (stubs)

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/health` | Health check |
| POST | `/api/games` | Create game |
| POST | `/api/games/join` | Join by code |
| GET | `/api/games/:id` | Get game state |
| POST | `/api/games/:id/buy-in` | Process buy-in |
| POST | `/api/games/:id/certify` | Certify chip value |
| POST | `/api/games/:id/settle` | Distribute payouts |

Until these are implemented, the mobile app falls back to local state so you can walk through the full flow.

## App flow

1. **Create or join** — Host sets buy-in and player count; others join with a 6-character code
2. **Buy-in** — Each player pays into the shared pool (Stripe stub)
3. **Play** — Game happens in person
4. **Certify** — Each player enters their final chip value; app validates the sum equals the pool
5. **Settle** — Payouts are calculated proportionally and distributed
