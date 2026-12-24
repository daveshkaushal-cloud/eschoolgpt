# E-School Bareilly — Website

The official website project for **E-School**, an established technology training
institute and software development organisation in Bareilly, Uttar Pradesh — and the
home of the new **E-School AI Academy** dedicated AI education division.

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion ·
Lucide icons**.

---

## 1. Run the website locally

You need [Node.js](https://nodejs.org) 18.18+ (LTS 20+ recommended) installed.

```bash
npm install        # once, after cloning/downloading the project
npm run dev        # start at http://localhost:3000
```

Other commands:

```bash
npm run build      # production build (also verifies everything compiles)
npm start          # serve the production build on port 3000
npx tsc --noEmit   # type-check the whole codebase
```

The first `npm run dev` start takes a few seconds while everything compiles.

---

## 2. Folder structure

```
eschool/
├─ public/                      # all images served by the site
│  ├─ images/                   #   home/ about/ academics/ ai-academy/ software-development/
│  │                            #   internships/ placements/ projects/ faculty/ alumni/ contact/
│  ├─ screenshots/              #   coding/ applications/ ai-tools/
│  ├─ icons/  logos/
├─ src/
│  ├─ app/                      # ROUTES (one folder per page)
│  │  ├─ page.tsx               #   /                Home
│  │  ├─ about/                 #   /about
│  │  ├─ academics/             #   /academics  + [slug]/ = each course page
│  │  ├─ ai-academy/            #   /ai-academy + [slug]/ = each AI programme page
│  │  ├─ software-development/  #   /software-development
│  │  ├─ summer-training/       #   /summer-training
│  │  ├─ internship/            #   /internship
│  │  ├─ placement-assistance/  #   /placement-assistance
│  │  ├─ alumni/                #   /alumni
│  │  ├─ projects/              #   /projects   + [slug]/ = each project page
│  │  ├─ contact/               #   /contact (form + info)
│  │  ├─ api/enquiry/route.ts    #   form backend — stores enquiries in data/enquiries.json
│  │  ├─ sitemap.ts, robots.ts   #   SEO, generated automatically
│  │  └─ layout.tsx, globals.css #   fonts, colours, header/footer
│  ├─ components/
│  │  ├─ layout/                # Header (nav + mobile menu), Footer
│  │  ├─ ui/                    # Button, Section, Figure, InfoNote, PageHero, CTASection…
│  │  ├─ home/                  # Homepage sections
│  │  └─ contact/               # Enquiry form
│  ├─ data/                     # ★ ALL EDITABLE CONTENT LIVES HERE (see below)
│  └─ lib/                      # helpers (cn, seo metadata builder)
└─ data/enquiries.json          # runtime store of form submissions (git-ignored)
```

---

## 3. Editing content (non-technical guide)

Almost everything you'll want to change is in **`src/data/`** — no layout code needs
touching. Each file is plain, labelled data.

| What you want to change              | File                          |
| ------------------------------------ | ----------------------------- |
| Phone, email, address, office hours | `src/data/site.ts`            |
| Menu items / dropdown links          | `src/data/navigation.ts`      |
| Technical courses (Java, Python…)    | `src/data/courses.ts`         |
| AI Academy programmes                | `src/data/ai-courses.ts`      |
| Timeline milestones + years          | `src/data/timeline.ts`        |
| Faculty slots                        | `src/data/faculty.ts`         |
| Student/alumni stories               | `src/data/testimonials.ts`    |
| Software services & tech stack       | `src/data/software.ts`       |
| Projects showcase entries            | `src/data/projects.ts`        |

**Replacing placeholder images:** every placeholder is a normal file in
`public/images/…` with a meaningful name (e.g. `faculty-01.svg`,
`project-web-app.svg`, `map-placeholder.svg`). Replace the file with the real
photograph **under the same name** (jpg/png) and update the matching reference in
the code, or simply overwrite the SVG with a same-named `.jpg`/`.png` and change
the extension in the page/data file that references it. Placeholder SVGs
self-identify on the page, so nothing fake is ever shown as real.

**Reading enquiries:** form submissions are appended to `data/enquiries.json`
(check it periodically, or connect an email service later — see section 6).

---

## 4. Placeholders awaiting E-School management confirmation

These appear on the site as clearly-labelled, editable placeholders by design —
nothing was invented:

- Contact details: street address, phone, email, office hours, WhatsApp number
  → fill `contact: { … }` in `src/data/site.ts`
- Timeline milestone years → `src/data/timeline.ts`
- Faculty names, photos, credentials → `src/data/faculty.ts` + `public/images/faculty/`
- Verified student/alumni testimonials (with permissions) → `src/data/testimonials.ts`
- Real student & client projects → `src/data/projects.ts` + `public/images/projects/`
- Course fees / durations / batch schedules — intentionally never published; they
  are communicated at enquiry
- The production domain → set `NEXT_PUBLIC_SITE_URL` (see section 6) so the
  sitemap, canonical URLs and social cards use the final domain

---

## 5. Connecting to GitHub

```bash
cd eschool
git init
git add .
git commit -m "E-School Bareilly website — initial release"
git branch -M main
git remote add origin https://github.com/<your-username>/eschool-bareilly.git
git push -u origin main
```

(Create the empty repository on GitHub first — without a README — then replace
`<your-username>` above.)

`data/enquiries.json` (form submissions) is git-ignored on purpose; nothing else
is excluded except `node_modules` and build output.

---

## 6. Going live

The simplest production setup is [Vercel](https://vercel.com) (free tier is fine):

1. Push the repository to GitHub (section 5).
2. On vercel.com → **Add New Project** → import the repo. Framework is
   auto-detected as Next.js; no settings needed.
3. In *Settings → Environment Variables* add:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com` (used by the sitemap,
     canonical URLs and Open Graph tags)
4. Deploy. Attach your domain in *Settings → Domains*.

**Email notifications for the enquiry form** are not configured yet (the form
stores submissions locally, which is stated honestly on the site). To add email
delivery later: create a free account at a form/email service (e.g. Resend,
SendGrid, Brevo), then edit `src/app/api/enquiry/route.ts` to forward the record —
the storage code is already isolated in one place.

---

## 7. Quality features already implemented

- 11 main routes + 26 dynamic pages (14 courses, 6 AI programmes, 6 projects),
  all statically pre-rendered for speed
- Per-page titles, descriptions, Open Graph/Twitter cards, canonical URLs,
  `sitemap.xml`, `robots.txt`, favicon
- Fully responsive (desktop / tablet / mobile slide-over menu), semantic HTML,
  skip-link, focus states, ARIA labels, keyboard-friendly menus
- Real, validated enquiry form (client + server validation, honeypot spam trap,
  honest success/error states) backed by a working API route
- Restrained motion (scroll reveals, hover states) with `prefers-reduced-motion`
  support
- No fabricated testimonials, statistics, partner logos or guarantees anywhere;
  all pending information is visibly and honestly labelled
