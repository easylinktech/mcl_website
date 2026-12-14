# Metal Crowns Limited website

A public B2B website for beverage crown caps and plastic closures. Built with Next.js 15 App Router, TypeScript, Tailwind CSS v4's PostCSS integration, custom CSS, pnpm, and Node.js 20 or later.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages and navigation

- `/` — Home
- `/about` — Company history, published operating locations and group relationship
- `/company` — Redirects to `/about`
- `/products` — Crown caps and plastic closures; retains `#crowns`, `#closures`, and `#formats`
- `/guala-closures` — Metal Crowns' relationship to Guala Closures
- `/quality` — Manufacturing processes and quality systems; `#manufacturing` and `#standards`
- `/sustainability` — Current activities, material work, and plans
- `/contact` — Email, telephone, Nairobi map, address, and an enquiry entry point

The navigation groups product, quality, and company links in keyboard-accessible disclosures. All quote and enquiry buttons open a two-view drawer on every route. Its compact form posts to `/api/enquiry`; direct email and telephone links remain available in the contact view.

## Enquiry email configuration

Fill the gitignored `.env.local` file: set `SMTP_USER` to the authenticated Zoho Mail address and `SMTP_APP_PASSWORD` to its application-specific password. `.env.example` documents the same variable names. The server uses that account in the message's `From` field and the visitor's validated email in `Reply-To`. `ENQUIRY_TO_EMAIL` is the receiving mailbox; it defaults to the public contact address. The site uses `smtp.zoho.com` on port `465` by default. Confirm the exact SMTP hostname in the Zoho account's Server Configuration Details if delivery fails, as Zoho server names can vary by account and data center. Keep credentials server-side and never prefix them with `NEXT_PUBLIC_`.

The API validates fields, has a honeypot and a basic per-process send limit, and returns a temporary-unavailable state when SMTP is not configured. A production deployment with multiple instances needs shared rate limiting or a bot challenge. A live delivery test remains pending until credentials are provided.

## Content and assets

Shared company and format facts live in `lib/site.ts`. Core company details and product formats follow the existing Metal Crowns public site. The Guala acquisition date follows Guala Closures' official history page. Verify current site operations, certificate validity and scope, tooling, and product compatibility directly before adding claims.

The Dukam facility is intentionally not listed as operating: prior project copy conflicted about its status. Historical sales-mix chart images are not published because their exact figures are not accessible as source data.

Company and product photographs in `public/images` came from the supplied company profile. `hero-crown-caps-illustrative.jpg` and `hero-closures-illustrative.jpg` are generated, unbranded illustrative product imagery; they do not depict exact Metal Crowns products. Their alternative text identifies them as illustrative. `crowns-showcase.jpg` was supplied by the project owner through a public image URL. The homepage customer names were supplied by the project owner and should be reconfirmed before external publication. Customer logo PNGs in `public/images/customers` were sourced from Wikimedia Commons file pages, except Castel, which came from Castel Afrique's website; verify logo usage approval before public release.

Set `NEXT_PUBLIC_SITE_URL` to the intended production origin when it differs from `https://www.metalcrowns.co.ke`; this controls metadata, canonical URLs, robots and sitemap URLs. Confirm the production domain before deployment. Image optimization remains disabled in `next.config.ts` until hosting support is confirmed.

## Production build

```bash
pnpm build
pnpm start
```

## Verification

Run `pnpm lint`, `pnpm exec tsc --noEmit --incremental false`, and `pnpm build` before release. Preview the pages and navigation at desktop, tablet, and mobile widths.

Development output uses `.next-dev/` while production builds use `.next/`, so a running `pnpm dev` server stays independent of `pnpm build`.
