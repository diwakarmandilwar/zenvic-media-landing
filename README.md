# Zenvic Media — Landing Page (Next.js + Tailwind)

**What this repo is:** A minimal, Vercel-ready Next.js landing page scaffold for *Zenvic Media* — a salon marketing agency. It includes:
- Hero-first email capture (Name + Email)
- `/api/subscribe` serverless stub wired to Brevo API (needs your API key)
- Testimonials (7 slots) with image placeholders
- Public placeholders for images and PDFs
- README with deploy steps

## Quick setup (local)
1. Extract the ZIP to any folder you prefer. Examples:
   - Windows: `C:\Users\<you>\Documents\zenvic-media-landing`
   - Mac/Linux: `/home/<you>/projects/zenvic-media-landing`
2. `cd zenvic-media-landing`
3. `npm install`
4. Create a `.env.local` file with:
```
BREVO_API_KEY=your_brevo_api_key_here
MAIN_PDF_URL=https://yourcdn.com/pdfs/main.pdf
```
5. `npm run dev` and open `http://localhost:3000`

## Vercel deploy
1. Push this folder to GitHub.
2. Import the repository on Vercel.
3. In Vercel Project Settings -> Environment Variables, add `BREVO_API_KEY` (and optionally `MAIN_PDF_URL`).
4. Deploy. Vercel provides a domain; you may connect a custom domain later.

## Brevo automation
- The API sends an immediate transactional email with a main PDF link.
- Create a Brevo Automation triggered by **contact creation** (or a custom attribute) to send the 5 bonus PDFs (schedule them as you prefer).
- You can instead add subscribers to a list (listIds in the API) and trigger automation on list join.

## Replace assets
- Put your logo at `/public/images/logo.svg`
- Put testimonial images at `/public/images/testimonials/`
- Put PDFs at `/public/pdfs/` and update `MAIN_PDF_URL` in env or in `/api/subscribe.js`

## Notes
- This is a starter scaffold. Test email sending and automation in Brevo sandbox before going live.
- Need me to modify copy, change colors, or produce email templates? I can add them into the repo.

