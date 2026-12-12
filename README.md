# Itek Itek — website

Static Next.js site. No database, no CMS: content lives in one file.

## Edit content
- `content/site.ts` — name, phone, WhatsApp, address, opening hours, social links
- `content/site.ts` also lists the dish photos, videos and reviews; dish names and descriptions are in `content/i18n.ts`
- Photos: drop files into `public/food/`

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Deploy (Vercel, free)
1. Push this folder to a GitHub repo.
2. vercel.com → Add New Project → import the repo → Deploy. Zero config needed.
3. Project → Settings → Domains → add the domain, then point the domain's DNS to Vercel as instructed.

Or from the terminal: `npx vercel` (first time) then `npx vercel --prod`.

Every `git push` redeploys automatically.

## Languages

English is at `/`, Malay at `/ms/` and Chinese at `/zh/`. All wording for the three languages is in `content/i18n.ts`, so edit them together. Page layouts are in `components/pages/`.
