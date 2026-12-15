# arcade_project_cs6510

CS6510 Project 2 — SvelteKit arcade UI (2048, puzzle, about, contact).

## Setup

```sh
npm install
```

## Develop

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The 2048 game is at `/2048`.

```sh
npm run dev -- --open
```

## Build & preview

```sh
npm run build
npm run preview
```

## Deployed site (GitHub Pages)

**Play the site here (static web page hosted by GitHub Pages, not the repo file browser):**  
https://pages.github.khoury.northeastern.edu/irensuzy/arcade_project_2_cs6510/

The **`docs/`** folder holds the **built** HTML, CSS, and JavaScript for that link. GitHub Pages serves those files; it does not run `npm run build` for you. Edit the app in **`src/`** as usual; when you update the live site, run `npm run build:pages` and commit the updated **`docs/`** on the **`deploy`** branch.

## Dependencies

2048 game logic comes from the published package [`@irensuzy/arcade-core`](https://www.npmjs.com/package/@irensuzy/arcade-core).

## Realtime (WebSocket)

Liar's Dice rooms (`/games/liars-dice/[roomId]`) update live over a WebSocket. The browser connects **directly** to the API at `PUBLIC_WS_URL`. SvelteKit is only involved in getting a ticket first. The full message protocol, room rules, heartbeat and reconnect behaviour are documented in the API README under "Realtime (WebSocket)".

**Environment variables** (declared in `src/env.ts`)

| Variable | Local value | Production value | Notes |
|----------|-------------|------------------|-------|
| `API_BASE_URL` | `http://localhost:3000` | the API's Render URL | Server only |
| `PUBLIC_WS_URL` | `ws://localhost:3000/ws` | `wss://<api-host>/ws` | Marked `public: true`, because the browser code needs it |

**Files**

| File | Runs in | Job |
|------|---------|-----|
| `src/routes/socket-ticket/+server.js` | SvelteKit server | `GET /socket-ticket`: reads the httpOnly `arcade_session` cookie, calls the API's `POST /api/tickets` with the session, and returns `{ ticket }` with `cache-control: no-store`. Returns `401` when not logged in. |
| `src/lib/socket.js` | Browser | `connectToRoom(roomId, onMessage)`: fetches a ticket, opens the socket, sends `auth` then `join`, passes every server message to `onMessage`, and reconnects whenever the socket closes. `send(type, payload = {})` sends `{ type, payload }`. |
| `src/routes/games/liars-dice/[roomId]/+page.server.js` | SvelteKit server | Loads the room over HTTP before the socket opens. Shows a 404 for an unknown room and a 409 when the game has already started or is full. |
| `src/routes/games/liars-dice/[roomId]/+page.svelte` | Browser | Shows presence, your own dice, the current bid and reveals, and sends `start`, `bid` and `challenge` |

**Connection flow**

1. The room page calls `connectToRoom(roomId, …)`.
2. The browser calls `GET /socket-ticket`. The SvelteKit server calls `POST /api/tickets` with the user's session and gets a ticket that expires after 30 seconds.
3. The browser opens `new WebSocket(PUBLIC_WS_URL)` and sends `{ type: 'auth', payload: { ticket } }`, then `{ type: 'join', payload: { roomId } }`.
4. From then on, the page receives `presence`, `state`, `reveal`, `gameover` and `error` messages, and sends moves.
5. If the socket closes, `socket.js` repeats steps 2 and 3 with a new ticket. The server puts the player back in the same seat and sends their current private state.

**Known limitations:** reconnects happen immediately, with no backoff. The client also reconnects after close code `4000` ("replaced by a newer connection"), so opening the same room with the same account in two tabs makes the tabs keep replacing each other. Use one tab per account.
