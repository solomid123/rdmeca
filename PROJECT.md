# R&D MECA public application

React/Vinext public company website with Cloudflare D1 persistence. French and English pages cover the company, six engineering/maintenance services, five industries, method, portfolio, journal, videos, press, contact and privacy. Published content provides five journal articles, seven technical case studies, two announcements and two illustrative industrial videos in each language. The previous reliability study and six application examples are archived. The complete sitemap contains 76 public page URLs once content is populated.

No private dashboard or customer workspace is part of the site. Public content reads are separate from private enquiries. The contact form saves validated enquiries to D1 and returns a unique reference; repeated submissions with the same submission key are idempotent. It does not send automatic email notifications. Email, phone and WhatsApp links use the owner's supplied contact details.

## Development and checks

The root layout shows the supplied transparent GIF on a full-screen white overlay on each initial document load. The centered animation is capped at 360 CSS pixels and scales down on smaller viewports to avoid enlarging its raster frames. `app/site-preloader.tsx` waits for a full 4,870 ms cycle after image load, page load and web-font readiness before revealing the site. Client-side navigation keeps the root layout and does not replay the loader. Missing images and stalled page resources have a fallback; JavaScript-disabled visitors can access the site through the `noscript` styles.

Use the Sites dependency/build helpers, preserving `sites()` and the Cloudflare Worker entry point. `npm run dev -- --port 4173 --hostname 127.0.0.1` serves the local application. `npm run db:generate` generates schema migrations. Apply each pending migration once locally with Wrangler and `.wrangler/state` as documented in the starter.

`node scripts/seed-content.mjs http://127.0.0.1:4173` populates local editorial content after migrations. `node scripts/check-application.mjs` checks representative routes, public records, protected endpoints, video/download assets and metadata routes. `node scripts/check-enquiry.mjs` checks persistence and retries using only the local database. `node node_modules/typescript/bin/tsc --noEmit` checks TypeScript.

## Runtime configuration

`CMS_WRITE_TOKEN` is a secret used only by protected content-update and enquiry-reading endpoints. Store it in Sites runtime settings; local `.dev.vars` is ignored. Never put the value in source or client code. `/api/cms/seed` accepts validated content updates; `/api/cms/enquiries` allows authorized server-side retrieval. Both fail closed without the secret. There is no public list of enquiries.

Editorial seed content is in `editorial-seed.mjs` and `professional-case-studies.mjs`, separate from schema migrations. The full local seed includes both content sets. Production migrations run during deployment; editorial content is populated afterward through the protected content endpoint. The host-seeding script reads its credential from stdin. Contact data is not part of seeds or deployment archives. Use the targeted project publisher when adding only the professional studies to an existing live site.

## Search content

`app/search-copy.ts` defines French and English search titles and descriptions for the main pages, six services and five sectors. Service pages explain project inputs and deliverables through `app/service-guide.tsx`, with nationwide Morocco coverage and related-service links defined in `app/service-guides.ts`. `lib/search-schema.ts` describes the real company, bilingual website, current page and service without inventing offices, ratings or completed client projects. Static-page sitemap dates use the explicit content update date in `search-copy.ts`; update it when those pages materially change. `node --experimental-strip-types scripts/check-live-search-pages.mjs` checks published search metadata, structured data and visible guidance; `scripts/check-live-indexing.mjs` checks all sitemap URLs and language links.

## Portfolio case studies

The owner supplied material for the technical studies. `professional-case-studies.mjs` contains the bilingual adaptations; `app/project-sources.mjs` maps images and related services. `publishedProjectIds` selects CAD, FEA, fibre-optic monitoring, torque sensing, resin, fatigue modelling and vibration analysis. The reliability study and earlier application examples remain archived. Keep the case studies focused on requirements, methods and reported technical outcomes. The owner requested removal of personal names, career history, employers, locations and durations from public cards, pages, content records and metadata. Source provenance is retained only in private workspace research notes. Removing those credits does not establish company client relationships or permit invented project claims, testimonials or performance promises.

Six owner-created 2000×2000 transparent collages are stored losslessly in `public/assets/project-*-collage.webp`, preserving the complete artwork. The existing `project-sigma.webp` vibration image is unchanged. Square portfolio cards and project covers display the whole image. Portfolio suggestions have been removed from both homepages. Service pages link to relevant published studies, and project pages link to the related services. CreativeWork data identifies the selected image and company publisher without personal author or employment credits.

After deploying the page code and images, `node scripts/publish-professional-projects.mjs --publish` updates the 16 study records, publishing 14 and keeping the reliability translations archived, using the ignored local content-update credential. It does not reseed other content or modify enquiries. Full editorial seeds also keep the earlier application examples unpublished. `node scripts/check-live-professional-projects.mjs` checks the seven-project selection in both languages, selected images, fourteen removed URLs, absence of personal/career references and absence of homepage project suggestions. The existing successful sitemap automatically reflects published content; this does not confirm that Google has indexed it.

## Brand and media

The current design uses the owner's November 2026 indigo/navy logo and silver variant. The colour logo appears in the header and downloads; the silver logo appears on the dark footer. `app/home-intro.tsx` defines the new homepage composition and `app/brand.css` defines the shared brand surfaces and responsive typography. Ordinary body text is 16–17px, supporting text is generally 13–15px, and headline sizes are restrained. Glass effects are limited to navigation and selected panels. The brand kit includes both new transparent logo variants.

Neue Einstellung is self-hosted using the unmodified WOFF2 files supplied by the owner in `neue-einstellung.zip`. `app/fonts.css` maps Regular, Medium, SemiBold, Bold and ExtraBold to weights 400, 500, 600, 700 and 800 under one font family. Both language versions use this family for headings, body text, navigation, forms and supporting text. The Regular and ExtraBold faces are preloaded, and the existing text-size scale is preserved. The files include the French accented characters used by the site.

Logo: supplied R&D MECA PNG with transparent margins cropped. Photos: aluminum Zheng ji and Jelifer Maniago / Unsplash. Videos: Daniel Smyth / Pexels. General brand media is illustrative and is never presented as R&D MECA facilities or completed client projects. Professional-study illustrations come from the credited project sources. Confirmed real company client projects can be published through the content API. A downloadable bilingual brand kit is included.

## Domain and business information

The production brand domain is https://rdmeca.com. `PUBLIC_SITE_URL` and the `content.mjs` fallback both use that origin; `getSiteOrigin()` supplies canonical URLs, language links, social metadata, robots and the sitemap. Public page routes use trailing slashes consistently. The Worker hostname and www domain redirect to the corresponding primary-domain pages. Google Search Console ownership verification and sitemap submission are separate account steps. Add the confirmed registered legal entity, address and any applicable local business disclosures. Current public contacts are contact@rdmeca.com and +33 7 45 76 80 10.
