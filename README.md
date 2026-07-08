# FintechGeorgia

Independent informative site introducing fintech in Georgia — what it is, why it matters, and how government supports it. **v1** of a larger hub.

**Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS. Bilingual: Georgian (default `/`) and English (`/en`). No database, no CMS.

Live domain target: `https://fintechgeorgia.ge` (override with `NEXT_PUBLIC_SITE_URL`).

## Edit text (content)

All page copy lives in two files. Components do not hard-code marketing text.

| Locale | File |
|--------|------|
| Georgian (default) | [`content/ka.ts`](content/ka.ts) |
| English | [`content/en.ts`](content/en.ts) |

Shared shape: [`content/types.ts`](content/types.ts).

Constants (Facebook URL, email, site name, base URL): [`lib/site.ts`](lib/site.ts).

Government timeline entries are **draft placeholders**. Each milestone is marked with `// DRAFT: verify before publishing` — confirm dates and wording with the owner before treating them as public facts.

### Press review / news

Curated external articles live in [`content/news.ts`](content/news.ts).

**Editorial rule:** New stories are added by appending one object to `content/news.ts` — nothing else needs to change. Newest first is handled by date sorting, not array order. Use `date: null` when the date is not yet verified (the card will omit the date).

For images: add a JPG under `public/news/` (e.g. `public/news/my-story.jpg`) and set `image: "/news/my-story.jpg"` on the item.

Homepage shows the 6 newest items; `/news` lists all with category filters.

## Run locally

```bash
npm install
npm run dev
```

- Georgian: [http://localhost:3000](http://localhost:3000)
- English: [http://localhost:3000/en](http://localhost:3000/en)
- News: [http://localhost:3000/news](http://localhost:3000/news)

```bash
npm run build   # production build — must pass with zero TS errors
npm start       # serve the production build
```

## Deploy to Vercel (~5 minutes)

1. Push this folder to a GitHub repo named `fintechgeorgia`.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo → **Deploy** (Next.js is auto-detected).
3. Optional: set env `NEXT_PUBLIC_SITE_URL` to your production URL (e.g. `https://fintechgeorgia.ge`).
4. **Domains:** Vercel → Project → Settings → Domains → add your domain. At your registrar:
   - `A` record `@` → `76.76.21.21`
   - `CNAME` `www` → `cname.vercel-dns.com`
5. Add the live URL to the Facebook page’s website field.

Facebook page: [profile](https://www.facebook.com/profile.php?id=61591495903383)

## Project structure

```
app/                 # routes: /, /en, /news + metadata + sitemap
components/          # shared section UI
content/             # ka.ts, en.ts, news.ts, types.ts
lib/site.ts          # URLs and constants
MASTER_PROMPT.md     # roadmap for v2+
```

## Growth path

See [`MASTER_PROMPT.md`](MASTER_PROMPT.md). Next prompts:

1. **"Add a /news section with Georgian MDX articles"** → deepen the news portal beyond curated external links  
2. **"Add a /regulation page expanding the timeline"** → the regulation hub  
3. **"Add an English version of the site"** → i18n can be introduced then  
4. **"Connect a newsletter form to [provider]"**
