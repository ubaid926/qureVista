# Qure Vista technical SEO audit

**20 December 2026 · Local production build · No deployment**

The build currently has 16 public page routes, all marked noindex until the site has a production origin. A local launch simulation with an isolated origin produced 12 indexable URLs. The blog index and three legal drafts stay out of the sitemap. No required page is missing.

## Already present

- [x] Homepage, About Us, Services, Portfolio, Our Team, Blog, Contact Us, Privacy Policy, Terms & Conditions and Cookie Policy. The six service detail routes also exist.
- [x] Shared internal hero, H1s, visual breadcrumbs, contact banner, navbar, footer and Tools We Use strip. The strip contains Illustrator, Photoshop, InDesign and Figma.
- [x] Branded SVG icon, ICO favicon and social preview artwork. The preview artwork now lives at `public/qure-vista-share.png`.
- [x] Next Image, responsive sizes, explicit image geometry, preloaded homepage and internal hero images, self-hosted Next fonts and existing video preferences.
- [x] Existing Resend submission flow. No contact form, email receiver or provider configuration was changed. The isolated mail regression test passed.

## Implemented and tested

- [x] Central Next metadata in `src/app/seo.ts`. Unique British English titles and descriptions within 60 and 155 characters, respectively. Canonical, Open Graph and Twitter URLs use the configured origin. The branded preview is shared across general pages. Approved articles use their own artwork.
- [x] Homepage Organization and WebSite JSON-LD with public business details, GB coverage and the three configured profiles. Domain-specific IDs, URL and logo are omitted until configured. LocalBusiness requires a complete verified address. No ProfessionalService, fabricated review or unverified location was added.
- [x] BreadcrumbList for configured internal pages and Article markup for approved posts. Dynamic Next sitemap and robots routes, a custom 404 page, and noindex controls. Robots allows crawling so the noindex directive can be read. Staging sites containing private information should also require access control.
- [x] Tested a configured production build and an unconfigured build. The automated audit checks generated pages, metadata uniqueness and lengths, one H1, JSON-LD, internal links, fragment destinations and sitemap membership. Checked the H2/H3 structure and the six service links. No broken rendered internal navigation links were found.
- [x] Removed development sample reviews and the short article fallback. Changed unverified portfolio claims to descriptive copy. The Services dropdown links to individual pages. The private signature example moved from the public directory to `docs/signature-preview.html`. Existing signature assets remain available.
- [x] Replaced the dessert artwork’s $4 badge with £4 in both uses. Recompressed four featured portfolio images and the contact banner from about 6.87 MB to 1.45 MB combined, preserving pixel dimensions. These are source file totals, not transfer sizes. Converted article imagery to WebP and removed unsafe filename characters from served article images. The previous broken website/mobile illustration now loads.
- [x] Kept hero preloads, deferred below-the-fold imagery and removed the internal banner font dependency from the 404 boundary. No carousel code was changed.
- [x] Added independent optional analytics consent. With a temporary measurement ID and Google network access blocked, Chrome showed no tag before a choice or with video-only consent. Analytics consent initialised the tag. Withdrawal set the GA disable flag. Real collection has not been tested.

## Service copy

Body paragraph counts exclude headings, breadcrumbs, navigation, calls to action and footer text.

| Page | Words |
| --- | ---: |
| Logo & Branding | 306 |
| Business Cards & Stationery | 304 |
| Flyers, Posters & Print | 306 |
| Packaging & Label Design | 302 |
| Social Media Design | 309 |
| Website & UI/UX Design | 308 |

## Editorial queue

All six longer articles have descriptive image text, section headings, distinct metadata, short slugs and related article references. Each preview returned 200 with noindex, one H1 and a working main image in development. All six public URLs returned 404 in the production test. The six former summaries were only 93–103 words and lacked verified publication information. Their old URLs are reserved for permanent redirects once the corresponding replacement is published.

| Draft slug | Body words | Missing |
| --- | ---: | --- |
| packaging-design-tips | 624 | Verified author and date |
| social-media-graphics | 616 | Verified author and date |
| motion-graphics-planning | 615 | Verified author and date |
| brand-identity-beyond-logo | 633 | Verified author and date |
| brand-mockups | 608 | Verified author and date |
| design-studio-setup | 595 | Verified author and date |

- [ ] Confirm each byline, article artwork and actual publication date in `src/app/blog/news.ts`. Set the ISO date and author, then mark the entry published and rebuild. The catalogue rejects incomplete, out-of-range and future-dated posts. The homepage news carousel is hidden when there are no public articles. The blog listing becomes indexable when a post is published.
- [ ] Review all three legal drafts, including the email provider and optional analytics. Once approved, remove draft notices and update their indexing flags and sitemap inclusion together.
- [ ] Verify identities, roles, photographic permissions and likenesses for William Bennett, Charlotte Wilson, Emma Laurent, Richard Hayes, Victoria Collins and Isabelle Moreau. The six local portraits look like studio or stock portraits. The repository does not establish their provenance. Replace any stand-ins with authorised staff photographs. Three portfolio concept images still use Unsplash. Verify usage rights and replace with approved work where appropriate.
- [ ] Supply genuine testimonials and publication permissions. None are approved. Confirm portfolio attribution before claiming client relationships. Four case studies are disabled and currently open previews, with no links to missing detail pages.
- [ ] Supply the missing showreel URL, upload date and duration. The video button currently has no playable video. The newsletter still needs a subscription provider. These are separate from project enquiries.

## Domain and account checklist

Keep these optional values blank until confirmed. Supply them through deployment settings and rebuild after changes.

```dotenv
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
VERIFIED_STREET_ADDRESS=
VERIFIED_ADDRESS_LOCALITY=
VERIFIED_POSTCODE=
VERIFIED_OPENING_HOURS=
VERIFIED_BUSINESS_IMAGE=
```

- [ ] Purchase the domain, configure DNS and HTTPS, choose the preferred hostname and redirect the other hostname to it. Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin without a path. Do not set it to a local or temporary preview URL.
- [ ] Vercel and Netlify production contexts are recognised. On other staging hosts, set `SITE_ENV=preview` or leave the URL empty. For production use `SITE_ENV=production`. Build previews separately. A production artifact carries its build-time indexing settings.
- [ ] Confirm a physical address, business hours and representative business photograph. Use a root-relative path for the image and Schema.org opening hours syntax for the verified schedule. Keep the public contact details in sync. No address is currently known. Confirm the displayed weekday schedule before adding it to structured data.
- [ ] Create or verify the GA4 web stream and supply its measurement ID. Use Google Tag Assistant and GA4 DebugView to check opt-in, rejection, navigation and withdrawal on the actual site.
- [ ] Verify Google Search Console ownership, submit `/sitemap.xml`, inspect representative URLs, test structured data and review shared previews. Check canonical redirects, indexed pages and field Core Web Vitals after launch.

## Lighthouse

Lighthouse 13.9.1, Chrome headless, local homepage over loopback, simulated production origin, before optional consent. These are lab measurements. The public site has no field data yet.

| Profile | Performance | SEO | FCP | LCP | Total blocking time | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 96 | 100 | 1.9 s | 2.5 s | 70 ms | 0 |
| Desktop | 88 | 100 | 0.3 s | 0.7 s | 290 ms | 0.010 |

The earlier run scored 85 mobile and 86 desktop for performance. Scores vary with machine load and caching. Desktop main-thread work, critical CSS and responsive image sizing remain opportunities. Re-run on the live origin with cold caches, including a published article and a service page. A Lighthouse SEO score does not establish rankings or validate business information.

## Regression checks

Run `npm run lint`, `npm run build`, then `node tests/seo-build.test.mjs` for the unconfigured build. For a live simulation, set EXPECTED_SITE_URL to the same HTTPS origin as NEXT_PUBLIC_SITE_URL when running the test. Restore the intended environment and rebuild afterwards.
