# FintechGeorgia — Master prompt & roadmap

This file keeps the v1 product intent and the next builds. Use the growth prompts below once v1 is live.

## v1 (shipped)

Single long scrolling page with shared components and content objects (`content/ka.ts`, `content/en.ts`). No CMS, no database.

Sections: Header · Hero · What is fintech · Why it matters · Government support · About · Contact · Footer.

## Growth path (future prompts)

1. **"Add a /news section with Georgian MDX articles"** → deepen the news portal beyond curated external links
2. **"Add a /regulation page expanding the timeline"** → the regulation hub
3. **"Add an English version of the site"** → i18n can be introduced then
4. **"Connect a newsletter form to [provider]"**

## Site map (as prompts land)

| Path | Purpose |
|------|---------|
| `/` | Landing (v1) |
| `/news` | Press review — curated external articles (shipped) |
| `/regulation` | Regulation hub — expanded timeline |
| `/en` (and mirrored routes) | English / i18n layer |
| Newsletter | Form connected to [provider] |

## Prompt notes

### News portal
Georgian MDX articles under `/news` (list + article pages). English can follow with the i18n prompt.

### Regulation hub
Expand the landing government-support timeline into `/regulation`. Verify draft milestones; keep NBG source links.

### English / i18n
Introduce a fuller i18n approach for the site (and later `/en/news`, `/en/regulation` as needed).

### Newsletter
Connect a signup form to `[provider]` (e.g. Resend, Buttondown). Replace the “coming soon” note in Contact. Prefer double opt-in; store no PII in the repo.

## Design invariants (do not drift)

- Palette: ink `#0B1428`, banknote `#142450` (brand navy), mint `#8FA3C8` (sparing cool highlight), paper `#F4F6FA`, sand `#A8B0C0`
- Type: Noto Serif Georgian + Noto Sans Georgian
- Signature: lari `₾` in hero + timeline markers
- No purple, no gradients, no cream-and-terracotta SaaS look
