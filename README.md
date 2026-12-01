# Paradise Pools

Website source owned by Dan's GitHub account. The Astro version preserves his supplied design. It remains a review preview, not an approved launch on the business domain.

## Local preview

Use Node.js **22.23.4 or newer** (the version in `.nvmrc` is tested), then run:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4173/. Astro serves the pages and refreshes the preview when files change. VS Code's plain HTML Live Server does not build this Astro version.

If using nvm, run `nvm install` and `nvm use` first. If your existing Node version is too old and you don't want to change it globally, you can use a temporary runtime:

```sh
npm exec --yes --package=node@22.23.4 -- npm ci
npm exec --yes --package=node@22.23.4 -- npm run dev
```

To check the generated static website:

```sh
npm run build
npm run check:site
npm test
npm run preview
```

Stop the development process with Ctrl+C. Astro 7's preview server can run in the background; use `npx astro preview stop` to stop that server.

## Forms on Cloudflare Pages

The approved architecture is a static Astro site on **Cloudflare Pages**, with **Pages Functions** for `/api/contact` and `/api/feedback`, plus a homepage function for confirmed legacy WordPress shortcuts. These functions use the Workers runtime within the Pages project. A separate Workers-hosted website is not needed. Resend sends the form notification emails; it does not host the business mailboxes.

Astro's preview on port 4173 serves the website only. To include the local Pages Functions runtime:

```sh
npm run build
npm run preview:functions
```

Open http://127.0.0.1:4174/. Stop this local runtime with Ctrl+C. Rebuild after changing Astro content or browser scripts; Wrangler watches the built files and function source.

Configuration, when approved accounts are ready:

1. Copy `.env.example` to `.env`. Set `PUBLIC_TURNSTILE_SITE_KEY` to the public Turnstile site key and rebuild. Keep `PUBLIC_SITE_INDEXABLE=false` for previews.
2. Copy `.dev.vars.example` to `.dev.vars` for local function settings. Keep this file out of Git. Set the Resend API key, Turnstile secret key, and verified sender address. Neither secret belongs in a `PUBLIC_` variable.
3. Set `CONTACT_TO_EMAIL` and `FEEDBACK_TO_EMAIL`. The agreed destination for both is `service@thinkparadisepools.com`; forwarding remains the mailbox provider's responsibility.
4. Set `FORM_ALLOWED_ORIGINS` to explicit approved origins, including the port when testing locally. Use only a controlled test inbox for the first real delivery checks. Register the appropriate hostnames in Turnstile.
5. For the eventual Pages deployment, configure the public site key as a build variable and private function settings as runtime secrets/variables. Separate preview and production settings; previews must not silently send real customer inquiries.

Without the public site key, the page disables submission and offers phone/email contact. Without valid server settings, the endpoint returns an unavailable response. Tests mock Turnstile and Resend: passing tests do **not** establish real inbox delivery. Public dummy Turnstile secrets are refused outside loopback hosts, and real verification always checks the hostname and form action. Configure real keys and test both inbox delivery and Reply before launch.

The handlers validate fields and request size, verify Turnstile on the server, check the origin and honeypot, keep recipients server-controlled, and use Resend idempotency keys for retries. No form contents or credentials are logged by the handler. Error messages preserve the visitor's input. Additional hosting security and operational monitoring remain part of the launch review.

### Form activation after DNS access

1. In Dan's Resend team, select an unused sending subdomain (for example `forms.thinkparadisepools.com`, subject to checking the current DNS). Add only the exact verification/sending records Resend supplies. Preserve the existing Rackspace records and leave Resend inbound receiving disabled. [Resend domain setup](https://resend.com/docs/dashboard/domains/introduction).
2. Once verified, create a sending-only API key scoped to that sending domain. Set `RESEND_API_KEY` as a Cloudflare Pages server secret. Use a sender on the verified subdomain for `FORM_FROM_EMAIL`; the visitor address is Reply-To, never the From address.
3. Create a real Turnstile widget in Dan's Cloudflare account, initially allowing only `paradise-pools-dan-preview.pages.dev`. Save its secret as `TURNSTILE_SECRET_KEY`; its public site key is a separate build setting.
4. In that Pages project's **production environment** (the `main` branch is still our preview), set `CONTACT_TO_EMAIL` and `FEEDBACK_TO_EMAIL` to `service@thinkparadisepools.com`, and `FORM_ALLOWED_ORIGINS` to `https://paradise-pools-dan-preview.pages.dev`. Keep API keys and widget secrets out of Git and browser code.
5. Replace the intentionally empty `PUBLIC_TURNSTILE_SITE_KEY` in the GitHub Actions preview build with the real public key, then rebuild/deploy when authorized. Setting it only in Cloudflare's build dashboard will not affect this GitHub Actions build. Keep `PUBLIC_SITE_INDEXABLE=false` and the custom domain disconnected.
6. Send clearly marked test inquiries and feedback with approval. Confirm arrival in the service inbox, forwarding to Gmail, correct Reply-To, failure/retry behavior and spam protection. Provider acceptance alone is not proof of inbox delivery. Local mock tests do not replace this step.
7. At the separately approved launch, add the final website hostname(s) to Turnstile and exact origins to the server allowlist, then repeat delivery tests from the live domain. DNS access for verification does not require launching the replacement website.

## Legacy URLs and local redirect checks

Keep the current page addresses whenever their content is retained. Redirects currently cover:

- Eight confirmed WordPress `/?p=...` shortcuts in `src/data/legacy-shortlinks.js`. `functions/index.js` redirects GET/HEAD requests to the retained page with status 301, removing only `p` and preserving other query values. Destinations stay on the current host, so local previews do not send visitors to production.
- `/sitemap_index.xml` and `/page-sitemap.xml` redirect to `/sitemap.xml` with 301 rules in `public/_redirects`. The sitemap still represents the prepared preview; the remaining legacy-page decisions must be resolved before launch.
- RGB's November 19 backup confirms two additional 301 mappings: `/pool-supplies-and-products` → `/pool-chemicals/` and `/gallery` → `/photo-gallery/`. Both slash variants are preserved; destinations stay on the current host. Local HTTP checks cover GET/HEAD, tracking queries and a real destination page.
- Backup-only section links `/pool-construction/#pool-designs-style` and `/service/#replacement-liners` are also retained on their matching sections. Old disabled announcement blocks are not copied as current promotions.
- Cloudflare Pages already normalizes directory paths such as `/photo-gallery` to `/photo-gallery/` with permanent 308 redirects. Do not add redundant rules or redirect retained canonical pages.

Cloudflare's static redirect file cannot match query parameters. `public/_routes.json` therefore invokes Functions for `/` and `/api/*` only. Ordinary homepage requests pass through to the built HTML but do count as Function requests; the other pages/assets remain static. Review the final account's request allowance, failure behavior and caching before launch. Do not apply a query-ignoring cache rule to the homepage. [Pages routing documentation](https://developers.cloudflare.com/pages/functions/routing/) and [redirect documentation](https://developers.cloudflare.com/pages/configuration/redirects/).

After building, start or restart the local Pages runtime (especially when first adding `_redirects` or changing routing configuration), then run in another terminal:

```sh
npm run check:redirects
# If the test runtime uses a different port:
npm run check:redirects -- --base=http://127.0.0.1:4175 --report=output/redirect-review/http-checks.json
```

Astro preview on port 4173 does not implement the Pages redirect/function rules. The check command only accepts loopback hosts, follows each redirect one hop, verifies the actual final page/canonical, and never submits forms. The test expects a noindex preview build.

WordPress IDs `6141`, `6745` and `6173` still need content decisions for program terms, chemical orders and image-use information. They are intentionally unmapped and currently fall through to the homepage; this is an explicit unfinished migration item, not a correct replacement or retirement. Unknown/ambiguous IDs also have no guessed redirect. Unresolved page paths and genuinely missing URLs remain 404. Domain-level HTTPS/www rules and additional URLs/media discovered in the existing host's export still need production/access review. Do not add a catch-all homepage redirect.

## Where to edit

- `src/layouts/SiteLayout.astro`: shared document structure, metadata, fonts, and structured business information.
- `src/components/Header.astro` and `Footer.astro`: shared navigation, logo, and footer.
- `src/content/pages.js`: existing page copy and HTML templates rendered at build time. This preserves the supplied design during the first migration pass; further component extraction can be incremental.
- `src/content/forms.js`: contact and owner feedback form markup.
- `src/content/images.js` and `src/data/images.json`: build-time mapping from the supplied image URLs to local responsive assets.
- `src/data/pools.js`: supplied pool catalog and its filter attributes.
- `src/data/routes.js`: public page addresses. Existing core paths are retained where they clearly match. Review the full legacy URL map before launch.
- `src/scripts/`: menu, tabs, pool comparison/filter behavior, and form submission states.
- `functions/api/` and `src/server/submissions.js`: Pages Functions entrypoints and shared validation/email handling.
- `tests/`: pool-filter, legacy-shortlink and form-handler regression tests with mocked email providers.
- `src/styles/site.css`: existing design styles and scoped responsive/accessibility fixes.
- `public/assets/`: supplied logo and optimized website images. Original source URLs remain in the content and image manifest for provenance.
- `legacy/`: original four files retained unchanged for reference. The original version is also preserved at commit `aacd93c`. These files are not deployed by Astro.

Astro currently generates 15 complete HTML pages: the nine supplied views plus retained store, gallery, seasonal-service, privacy and image-question pages. The image-question page retains its original noindex policy and is excluded from the 14-URL sitemap. Small browser scripts add interactions; they no longer assemble the entire website after loading.

## Updating images

Browser and Apple touch icons reuse the original palm artwork. Regenerate them with `node scripts/prepare-brand-icons.mjs` after an approved artwork update. The sharing image reuses the supplied Latham Corinthian photo; its absolute URL uses `PUBLIC_ASSET_ORIGIN`, set to the stable preview host by GitHub Actions. At production launch, set that origin to the approved business-domain host. Canonical URLs remain the intended business-domain URLs.

The existing 86 remote images have been checked and copied locally, with responsive versions up to 480, 960 and 1600 pixels (never upscaled). Most versions are WebP; an already smaller original is kept at its native size rather than increasing its download. The photographs, product art, colors and crop rules are unchanged. Image rights and manufacturer permissions still require the planned client review before publishing.

After changing an image URL in the content, run `npm run prepare:images`, then build and run `npm run check:site`. The preparation command downloads originals into ignored `tmp/image-originals/`, generates files under `public/assets/images/`, and updates `src/data/images.json`. Commit the generated assets and manifest together when sharing is authorized. Regular builds use those files and do not download remote images. To refresh an existing source URL, remove its matching file from the temporary cache before preparing images again; review any obsolete generated assets before removing them.

The build checks verify local image files, responsive sources, gallery alternatives and reserved dimensions. The private review record contains browser screenshots and measurements. These checks do not replace a real-device review or measure production Core Web Vitals.

## Preserving older images and downloads

`public/wp-content/uploads/` retains **506 image files and two PDF brochures** at their original paths, totaling 56,382,945 bytes. The November 24 backup comparison added 121 original images and the two Kafko liner PDFs to the earlier 385-file live capture. All 252 original WordPress attachment files are now represented, alongside the captured image variants. `src/data/legacy-media.json` records source URLs, image dimensions, byte counts, SHA-256 hashes and backup provenance. No originals are recompressed or renamed; old file links need no redirect. These retained files do not replace the optimized images used by the new design or load automatically with each page.

The November 19 RGB backup supplied files that the bounded live crawl did not find. Historical brochures and promotional artwork are preserved for old file URLs; they are not added to the current product presentation or treated as current offers. WordPress-generated variants beyond the captured URLs, attachment HTML pages and historical search landing URLs remain outside this bounded inventory. The private hosting archive/database/configuration are never copied into the public repository. Image rights and final content approval remain separate.

`npm run check:site` verifies that all recorded originals are copied unchanged into `dist`. To fully decode the images and check their actual responses in a running local Pages preview:

```sh
npm run check:media -- --base=http://127.0.0.1:4174
```

Omit `--base` for file integrity/decoding only. The command accepts loopback hosts only and never contacts production. It checks every recorded query variant, correct file types and bytes, and a genuine 404 for a missing image. Images are fully decoded; PDFs receive signature/end-marker and source-hash checks, not a full restoration or content review. Use `--report=output/media-preservation-review/local-verification.json` to save private results. Recheck any new files received from RGB before adding their manifest entries; do not redirect missing media wholesale to the homepage.

## Working together in GitHub and VS Code

1. Clone `https://github.com/ddeboer99/Paradise-Pools.git` into VS Code and edit that cloned folder. Keep any original local copy as a reference.
2. Pull the latest changes before starting. Save/commit unfinished changes before switching branches.
3. Use a branch such as `dan/update-content` or `bryan/navigation-fixes`.
4. Preview, review the diff, and commit with a short description.
5. When sharing is authorized, push the branch and open a pull request for review before merging into `main`.
6. After a merge, switch to `main` and pull. Resolve conflicts together; do not force-push or overwrite the other person's work.

Collaborator access alone does not enforce approval. Configure the review process separately. GitHub does not share unsaved edits. Pushing or merging into `main` publishes the preview automatically; a local save or commit by itself does not deploy.

## Automatic Cloudflare Pages preview deployments

The November 24 setup uses **GitHub Actions → Wrangler → Cloudflare Pages** in Dan's account. GitHub's Cloudflare app is not required for this route. Bryan and Dan can both edit in VS Code, commit and push to the same repository; the `main` push runs the deployment workflow. Other branches do not publish this preview.

**Preview:** [paradise-pools-dan-preview.pages.dev](https://paradise-pools-dan-preview.pages.dev/). Dan owns the Pages project, Bryan's administrator invitation is accepted, and the repository deployment secrets are configured. The business domain is not connected. Check the [deployment workflow](https://github.com/ddeboer99/Paradise-Pools/actions/workflows/deploy-preview.yml) for the result of each push.

Completed setup, retained here for maintenance:

1. Dan and Bryan both retain administrator access to Dan's verified Cloudflare account.
2. The **Pages Direct Upload** project `paradise-pools-dan-preview` uses production branch `main`. Do not connect a custom domain or change DNS without launch approval. The platform calls its default branch "production" even though this is a noindex review site.
3. Bryan's deployment token has only **Account → Cloudflare Pages → Edit**, restricted to Dan's account. It is stored as the **repository Actions secret** `CLOUDFLARE_API_TOKEN`, alongside `CLOUDFLARE_ACCOUNT_ID`. If the token is rotated or Bryan's access is removed, replace this secret with an authorized token of the same scope. Never commit the token or place it in a `PUBLIC_` variable.
4. The Astro source and workflow are on `main`. The workflow checks Dan's account ID before deployment, builds with `PUBLIC_SITE_INDEXABLE=false`, and deploys both `dist` and the root `functions/` handlers through Wrangler.
5. Read-only checks verify the uploaded deployment. Each request allows up to six attempts for temporary network/5xx failures and for a 404 on a resource that should exist while the new deployment propagates. The intentional missing-page check is not retried for 404. Incorrect content, redirects, missing noindex instructions, other client errors and persistent failures still fail verification.

For later changes: pull first, edit, preview/test, commit, and push to `main` (or merge a reviewed branch). Wait for the Actions result before saying the update is deployed. The **Run workflow** button can retry deployment from `main`; pushing another branch does not deploy. Dan can use VS Code's Source Control push/sync or Copilot to help with edits; the same GitHub workflow handles publishing.

The workflow runs existing tests, builds all pages, checks retained media and metadata, then checks the uploaded deployment's noindex headers/meta, canonical URLs, legacy redirects, 404 and both Functions. Form checks use GET only and never send email. Real Turnstile/Resend configuration and inbox testing remain separate launch tasks. The workflow deliberately leaves the public Turnstile key empty, so forms remain disabled during review.

Static `public/_headers` rules and `functions/_middleware.js` keep all `*.pages.dev` review hosts noindex even after a future approved custom-domain launch. These instructions discourage search indexing; they do not password-protect the public preview. The approved domain launch will require a deliberate build/workflow update and completed launch review. See [Cloudflare's GitHub Actions deployment guide](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/).

## Current stage and launch gates

The Astro work is authorized for sharing and for a noindex Pages preview in Dan's Cloudflare account, including automatic deployment from `main`. This is not approval to connect the business domain, change DNS, or launch the replacement live site.

- The nine-page Astro foundation, supplied logo, ordinary page/section navigation, and scroll-stable mobile menu are implemented locally.
- Catalog parsing, combined size/depth filters, feature matching, and depth sorting are corrected and regression-tested against the supplied data. This is not a manufacturer specification audit: feature tags remain collection-level, and collections without known depths are excluded when filtering by depth.
- Both forms use Pages Functions with server-side validation, Turnstile verification, and Resend handling. A November 24 local browser check exercised real form JavaScript and the handler with simulated providers: invalid input, expired verification, retained input after a send failure, retry with the same idempotency key, success reset and optional-email feedback. Dan's Resend account/access are arranged; real keys, sending-domain verification, and inbox delivery tests remain outstanding. Never put a Resend key in browser code. The actual preview build still disables submission.
- The original nine pages have local layout checks at 320, 390, 620, 768, 901, 1024, 1100 and 1440 pixels. Narrow-screen catalog controls, headings, navigation and About-page labels are corrected; forms use larger controls, and scrollable tables have keyboard access. Real iPhone/Android checks, a full accessibility audit, and content/metadata review remain open.
- The existing store, gallery, seasonal-service, privacy and image-use paths are retained, together with the core live routes and original construction/service section IDs. The image-use page now provides a contact route for image questions without asserting unverified licensing. Ten of the fourteen published WordPress page paths in RGB's backup are retained. Bryan requested leaving the chemical-order and BioGuard terms decisions pending on December 1; the other two are obsolete hidden/test pages marked noindex in WordPress. Nine WordPress shortcuts, two sitemap aliases and two backup page redirects are handled. All 508 recorded media/download files are preserved. Final page retirement/replacement decisions, media rights and human content approval remain open; the 14-URL sitemap is not a claim of complete historical search coverage.
- All builds default to `noindex, nofollow`. Only set `PUBLIC_SITE_INDEXABLE=true` for the approved production build after the launch checks pass. Leave it unset/false for previews; inspect the generated HTML and hosting headers before connecting the domain.
- Hosting/domain ownership, email handover, real form delivery, legacy redirects, backup/rollback, and post-launch Search Console checks remain open.
- The supplied images now load locally with responsive sizes, dimensions and lazy loading where appropriate. Their largest variants total about 26% fewer bytes than the downloaded originals; this is an asset-size comparison, not a measured page-speed score. Fonts still load from Google Fonts. Image rights, fonts, production caching and field performance remain part of launch review.

Private checklist, SEO evidence, proposals, and call notes live in the ignored `output/` folder. Keep credentials and client records outside this public repository. Use `.env.example` only for non-secret setup instructions.
