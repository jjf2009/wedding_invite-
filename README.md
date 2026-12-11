# Cinematic wedding invitation

A reusable, static Next.js wedding invitation template designed for one Vercel deployment per couple.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Customize a wedding

Edit `src/config/wedding.ts` to change:

- Couple and family names
- Wedding date and countdown target
- Event schedule, dress codes, descriptions, and map links
- Theme colors
- Hero and closing artwork
- Optional music file

Place new media in `public/wedding/`. To enable music, add a licensed audio file such as `public/wedding/music.mp3` and set `musicSrc` in the config to `/wedding/music.mp3`.

## Deploy to Vercel

Connect the repository to Vercel or run:

```bash
npx vercel
```

The project is configured for a static export with trailing-slash URLs and unoptimized local images, so it can be deployed without a database or environment variables.

For accurate social preview URLs on a custom domain, optionally add `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings → Environment Variables using the value from `.env.example`.
# wedding_invite-
