# Itek Itek — website

Static Next.js site. No database, no CMS: content lives in two files.

## Edit content
- `content/site.ts` — name, phone, WhatsApp, address, opening hours, social links
- `content/menu.ts` — every menu item and price (RM)
- Photos: replace the `<Placeholder label="..." />` components with `<Image src="/photos/xxx.jpg" ... />` and drop files into `public/photos/`

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Deploy (Vercel, free)
1. Push this folder to a GitHub repo.
2. vercel.com → Add New Project → import the repo → Deploy. Zero config needed.
3. Project → Settings → Domains → add the domain, then point the domain's DNS to Vercel as instructed.

Or from the terminal: `npx vercel` (first time) then `npx vercel --prod`.

Every `git push` redeploys automatically.
