# AlgoPlayground

AlgoPlayground is a web app for learning data structures and algorithms the way I always wished they were taught — visually, one step at a time, with an AI tutor sitting next to you if you get stuck.

Instead of just reading pseudocode off a slide, you watch the algorithm run: values swap, pointers move, nodes light up as they're visited. Pair that with Sense, the built-in AI tutor, and you can ask "wait, why did that happen?" right when the confusion hits instead of losing your train of thought digging through a textbook.

## What it does

- Step-by-step, animated visualizations for sorting, searching, graph algorithms, and more
- Sense AI Tutor — ask it anything about the algorithm you're looking at, or paste in code and ask it to explain the complexity
- A dashboard that keeps track of what you've studied, your streak, and the algorithms you've favorited
- Sign up and log in that just works, no email confirmation step slowing you down
- Dark mode, because obviously

## Built with

- TanStack Start (React, file-based routing, SSR) as the framework
- TanStack Router + TanStack Query for navigation and data fetching 
- Tailwind CSS with shadcn/ui components on top of Radix
- Framer Motion for the animations
- Google Gemini powering the AI tutor, called from a server function so the key never touches the browser
- Vite + Nitro for dev/build tooling

## Running it locally

You'll need Node 18+ and npm.

```sh
npm install
```

Grab a free Gemini API key from aistudio.google.com/apikey and drop it into `.env`:

```
GEMINI_API_KEY="your-key-here"
```

Then:

```sh
npm run dev
```

It'll come up on `http://localhost:8080` (or whatever port your terminal prints).

A few other scripts you'll probably use:

```sh
npm run build     # production build
npm run preview   # preview that build locally
npm run lint       # lint everything
```

## How auth works

I built the login system to be self-contained on purpose — no external auth provider to wire up, no waiting on a database, no email verification step standing between you and actually using the app. Passwords are salted and hashed with SHA-256 before they're ever stored (see `src/lib/local-auth.ts` if you're curious how it's put together). It's a deliberately lightweight approach that gets you signed in and exploring the app in seconds, and the code is structured so it wouldn't take much to plug in a hosted provider like Supabase or Firebase down the line if this ever needed to scale to a real multi-device product.

## The AI tutor

`src/lib/ai-gateway.server.ts` is where the Gemini calls happen. It's all server-side — your API key stays on the server and never gets shipped to the browser.

## Project layout

```
src/
  components/     # shared UI, including shadcn/ui primitives in components/ui
  hooks/          # React hooks, useAuth being the main one
  lib/            # auth, local data storage, the AI gateway, misc utilities
  routes/         # file-based routes
  integrations/   # third-party integrations
```

## Deploying

It's a standard TanStack Start app, so it runs on pretty much any Node-friendly host — Vercel, Netlify, Render, your own VPS, whatever you prefer. Nitro figures out the right build target automatically. Just make sure `GEMINI_API_KEY` is set as an environment variable wherever you deploy it.

## License

Personal project — feel free to poke around, fork it, or use it as a reference for your own.
