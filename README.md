# Võ Hoài Buýt — AI Engineer Portfolio

Personal portfolio website for **Võ Hoài Buýt**, an AI Engineer based in Nha Trang, Vietnam, showcasing research, featured projects in LLMs / RAG / Vector Databases / Machine Learning, technical skills, education, and community activities.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **UI & Icons:** Lucide React
- **Typography:** Plus Jakarta Sans Variable & JetBrains Mono Variable (via Fontsource)
- **Features:** Bilingual (`VI` / `EN`) toggle and Dark / Light theme toggle with `localStorage` persistence and anti-FOUC initialization

## Local Development

Requires **Node.js >= 20.9.0**.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run TypeScript type checking
npm run typecheck

# Build for production
npm run build

# Start the production server locally
npm run start
```

## Deploying to Vercel

### Option 1: Import from GitHub (Recommended)

1. Push this repository to GitHub (`VoHoaiBuyt/Profile_web`).
2. Go to [Vercel](https://vercel.com/new) and import `VoHoaiBuyt/Profile_web`.
3. Vercel automatically detects Next.js via `vercel.json` (no custom build overrides needed).
4. *(Optional)* Set `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** to your custom domain (e.g. `https://yourdomain.com`). If omitted, `src/lib/site.ts` falls back to `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL` for canonical URLs, `robots.txt`, and `sitemap.xml`.
5. Click **Deploy**.

### Option 2: Vercel CLI

```bash
npx vercel --prod
```

## Public Contact

- **Email:** hoaibuyt05@gmail.com
- **GitHub:** [github.com/hoaibuyt-ai](https://github.com/hoaibuyt-ai)
- **Facebook:** [facebook.com/buyt.vo](https://facebook.com/buyt.vo)
