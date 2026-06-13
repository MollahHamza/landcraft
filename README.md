# Land Craft

End-to-End Land Solutions — a verified, fraud-free property platform for Bangladesh.
Verify land, buy / sell / rent property, build & design homes, hire experts, and shop
construction materials — all in one place.

This is a **full-stack Next.js 14 app**: the frontend pages and the backend API live in
the same project, so you deploy **both for free with a single deploy**.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **lucide-react** for icons
- **API routes** (`/src/app/api/*`) act as the backend
- **No external database required** — seed data is bundled (`src/lib/data.ts`) and form
  submissions are kept in an in-memory store (`src/lib/store.ts`). Perfect for a demo /
  "for show" deployment. (On serverless, submitted inquiries reset on cold start — see
  "Adding real persistence" below if you ever want them to survive.)

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Pages

| Route            | What it does                                              |
| ---------------- | -------------------------------------------------------- |
| `/`              | Landing page (matches the design)                        |
| `/buy` `/rent`   | Property listings with live search & filters             |
| `/property/[id]` | Property detail + inquiry form                           |
| `/verify-land`   | Land verification request form                           |
| `/sell`          | Sell / list a property form                              |
| `/build`         | Build & design consultation form                         |
| `/inspection`    | Inspection booking form                                  |
| `/experts`       | Experts panel (filter by category)                       |
| `/marketplace`   | BuildMart materials marketplace                          |
| `/dashboard`     | Live stats + all submitted requests                      |
| `/about`         | About, problem/solution, team                            |
| `/contact`       | Contact form                                             |

## Backend API

| Endpoint                 | Method | Purpose                                        |
| ------------------------ | ------ | ---------------------------------------------- |
| `/api/properties`        | GET    | List/search (`listing`,`type`,`q`,`minPrice`,`maxPrice`,`verified`) |
| `/api/properties/[id]`   | GET    | Single property                                |
| `/api/experts`           | GET    | List experts (`category`)                      |
| `/api/marketplace`       | GET    | List items (`category`)                        |
| `/api/inquiries`         | POST   | Submit a request; GET returns all (dashboard)  |
| `/api/stats`             | GET    | Platform counts for the dashboard              |

## Deploy for FREE on Vercel (recommended)

Vercel's free Hobby tier hosts the **frontend and the backend API together** at no cost.

1. Push this folder to a GitHub repo.
2. Go to <https://vercel.com>, sign in with GitHub, click **Add New → Project**.
3. Import the repo. Vercel auto-detects Next.js — no settings needed.
4. Click **Deploy**. You get a live URL like `https://landcraft.vercel.app`.

That's it. Every `git push` redeploys automatically.

> No env vars, no database setup. The API routes run as Vercel serverless functions.

### Other free options

- **Netlify** — free tier, supports Next.js via its adapter (similar flow to Vercel).
- **Render** — free web service; deploy as a Node app running `npm run build && npm start`.
- **Cloudflare Pages** — free, supports Next.js.

Vercel is the smoothest because it's made by the Next.js team.

## Adding real persistence (optional, still free)

If you later want submitted inquiries to survive restarts, swap the in-memory store in
`src/lib/store.ts` for a free hosted database:

- **Vercel Postgres** or **Neon** (free Postgres), or
- **Supabase** (free Postgres + auth), or
- **Upstash Redis** (free tier) for a simple key-value store.

The rest of the app doesn't change — only `store.ts`.
