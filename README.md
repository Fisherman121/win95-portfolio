# Windows 95 Portfolio (Viren)

My portfolio as a Windows 95 desktop: About, Resume, Projects, Mail, MSN chat, Minesweeper, Winamp, Paint and more.

Based on [wins95Portfolio](https://github.com/Yuteoctober/wins95Portfolio) by Yute, used under the MIT License (see `LICENSE`). Credit for the original design and code goes to him.

## Terminal credit

The Terminal window (`public/terminal/`) is based on [terminal](https://github.com/noel-friedrich/terminal) by Noel Friedrich, used under the MIT License (see `public/terminal/LICENSE`).

## Music credit

"Monkeys Spinning Monkeys" Kevin MacLeod (incompetech.com)
Licensed under Creative Commons: By Attribution 4.0 License
http://creativecommons.org/licenses/by/4.0/

## Run it

```bash
npm ci
npm run dev      # local dev server
npm run build    # production build in dist/
```

The site is built for GitHub Pages at `/win95-portfolio/` (see `base` in `vite.config.js`).

## What's changed from the original

- My details in About and the project pages (`public/projects/`).
- Project icons open my projects: App Store Review Insights, claude-oss-bot, Monaco-Biscuit and Smart Garbage Detection.
- The original author's analytics tag, email keys, chat and news servers are removed. Each backend is now optional and set by environment variables (below).
- The Winamp track is an original 8-bit tune instead of a commercial song.

## Optional backends

Copy `.env.example` to `.env.local` and fill in what you want to turn on. Without them the site still works: Mail shows a note, MSN shows chat as offline, and the clock pop-up shows weather only.

| Feature | Variables | What you need |
|---|---|---|
| Mail form | `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` | A free EmailJS account |
| MSN live chat | `VITE_CHAT_HTTP_URL`, `VITE_CHAT_WS_URL` | The server in `chat-server/`, hosted somewhere that allows WebSockets |
| News in clock pop-up | `VITE_NEWS_URL` | An endpoint that returns `{ news: [...] }` |

### Chat server

`chat-server/` is a small Node.js server (one dependency, `ws`) that speaks the same protocol as the MSN window: history over HTTP, live messages, online count and nudges over a WebSocket.

```bash
cd chat-server
npm install
npm test         # starts the server and checks it
npm start        # PORT=8080 by default
```

Messages are kept in memory (last 200). To keep them across restarts, set `DATABASE_URL` to a Postgres connection string (a free [Neon](https://neon.com) database works); the server creates its `chat_messages` table by itself. Set `ALLOWED_ORIGIN` to your site's address.

### Hosting the chat server on Render

`render.yaml` sets up the chat server as a free Render web service. In Render, choose New > Blueprint and pick this repo. When it's live, build the site with:

```
VITE_CHAT_HTTP_URL=https://<your-service>.onrender.com
VITE_CHAT_WS_URL=wss://<your-service>.onrender.com
```

A free Render service goes to sleep after 15 minutes without traffic and takes about a minute to wake, and it forgets messages when it restarts.
