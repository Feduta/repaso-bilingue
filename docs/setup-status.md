# Setup status

## Science technology, recycling, plants and animals illustrations

Twelve selected meanings now have separate transparent lossless WebP illustrations. The workbook was checked for the requested words, Spanish translations, sections, subsections and prior paths before mapping. Seventeen matching workbook rows now use the reviewed paths, including shared `recycle / reciclar` entries in Science and Social Science. Existing horse and two-wings artwork is reused unchanged. The original plant bean file remains preserved, and the previous water-cave drink artwork is preserved under `aquafrienddrinking.webp`. Exact mapping references, files and provenance are in the [asset register](assets.md#technology-recycling-plants-and-animals-vocabulary).

## Science and Social Science vocabulary image review

Removed 52 locally deleted Science/Social Science image files and renamed three reviewed files to canonical names without `-review`. The workbook marks the deleted `gluteus`, `peg` and `shower` images as `No image`; all other mapped paths in these two subject sheets resolve. Regenerated the curriculum from `curriculum/SectionList.xlsx`. See the [asset register](assets.md#science-and-social-science-vocabulary-image-review) for the removed files and rename mappings.

## English vocabulary image cleanup

Removed nine superseded English image files from the working tree and updated workbook mappings to the reviewed files that remain. The sunny illustration is now `sunny.webp`; the workbook uses the renamed path. The English train row is marked `No image` because no train replacement is present. Updated shared hot and baby references across English and Social Science, then regenerated the curriculum successfully. Regeneration also aligns the generated catalogue with the uploaded workbook's current row order and values. The exact file changes and associations are listed in the [asset register](assets.md#english-vocabulary-file-cleanup).

## Places, actions and family vocabulary illustrations

An existing-asset review preceded generation for the owner's twelve selected meanings. The existing grandma portrait and comic-reading child are reused unchanged; ten other meanings have new transparent lossless WebP illustrations. The active workbook updates twelve selected references and five additional matching-meaning associations, including palace, eat, night and grandmother across English and Social Science. Exact paths, reuse decisions and provenance are in the [asset register](assets.md#places-actions-and-family-vocabulary). Original artwork and all other meanings remain preserved.

Workbook verification confirms exactly 17 image-path and 32 provenance-cell changes, preserving all other values and native worksheet features. Curriculum regeneration completed successfully and changed only those 17 generated image fields. Documentation, asset validation, maintenance scripts, lint, type checking, 67 unit tests, the production build and both full local and GitHub Pages browser suites passed. Each browser suite passed 145 tests and skipped the two contact-delivery tests because delivery is not configured. The new illustrations loaded in Picture Match and Picture Drop, and the Pages suite verified the `/repaso-bilingue/` base path. The unrelated `tsconfig.json` edit and ignored workbook draft are preserved.

## Number vocabulary illustrations

The active workbook maps 27 previously missing number images, from `two` to `one hundred`, to individual transparent lossless WebP illustrations matching the existing glossy numeral 1. The [asset register](assets.md#number-vocabulary-illustrations) records all mapping references, files, generation instructions and provenance. All three vocabulary tabs were checked for same-word occurrences; none needs an additional mapping. The existing 1 and every original file remain unchanged.

Saved-workbook verification confirms exactly 27 image-path and 54 provenance-cell changes, with all unrelated cell values, worksheet structures and ZIP members preserved. Regeneration changes exactly 27 image fields; all 1,786 vocabulary records, IDs, ordering, translations, audio and game assignments remain unchanged. Every converted image preserves the generated dimensions, alpha and visible RGB pixels. The unrelated `tsconfig.json` edit and ignored earlier workbook draft are preserved and excluded from the release.

Browser coverage verifies all 28 number-card paths, successful image loading and `AI-generated image` / `ChatGPT` provenance. A complete custom-game run selects all 27 new numbers and finishes both Picture Match and Picture Drop with their exact new image URLs. The mixed-list test includes the existing `one`, newly illustrated `two` and still-unillustrated `Monday`, preserving illustrated-subset coverage. Existing workbook game assignments are unchanged; the number game checks use the exam-preparation custom-game flow.

Clean `npm ci`, the dependency audit (zero vulnerabilities), documentation/asset and documentation-impact checks, all 14 maintenance-script tests, lint, type checking, all 67 unit tests, both production builds and Chromium setup passed. The full local and fresh-session GitHub Pages browser suites each passed 144 tests with zero failures; only the same two unconfigured contact-delivery tests were skipped. All eight admin checks ran with synthetic test-only configuration in both suites, without changing private access configuration. Direct browser review confirmed all 28 number images load, with representative previews checked at 390, 768 and 1280 pixels without horizontal overflow. The normal local admin preview is restored. The owner authorised committing and pushing these number assets and mappings after checks; GitHub Actions remains the deployment gate, and publication/live verification is reported separately.

## Repeated vocabulary illustration reuse

The active workbook now reuses the reviewed image paths for ten additional matching-meaning rows across English, Science and Social Science: three `bird`, two `foggy`, and one each of `baby`, `cloudy`, `sleepy`, `snowy` and `sunny`. The owner explicitly retained both `hot` / `caluroso` weather rows. `one` and `icy` have no additional occurrences. The exact associations are recorded in [the asset register](assets.md#additional-same-meaning-associations), and the [replacement procedure](admin-review.md#replacement-requests) now covers meaning-aware reuse for future images. Both the copied ChatGPT prompt and downloaded request instructions carry the same reuse rule while preserving other meanings; the browser request list still contains only the selected seed entries.

The workbook changes only ten `ImagePath` cells and the two previously missing baby provenance cells. All 1,786 vocabulary records, stable IDs, ordering, translations, audio and game assignments remain intact. Unchanged workbook ZIP members, including styles, relationships and native view metadata, are preserved; the three affected worksheet structures are unchanged outside the edited cells. The generated diff contains exactly ten image paths. No artwork or dependencies changed, and the unrelated `tsconfig.json` edit and earlier ignored workbook draft are preserved. Clean `npm ci`, documentation/asset checks, all 14 maintenance-script tests, lint, type checking, all 67 unit tests, both production builds and Chromium setup passed. The full local and Pages browser suites each passed 143 tests with zero failures and the same two unconfigured contact-delivery tests skipped. All eight admin checks ran with a synthetic test-only code in both suites, including the new clipboard and request-export reuse assertions; private access configuration stayed outside Git.

Direct browser checks verified all ten additional image associations and both preserved weather meanings. Representative English, Science and Social Science previews were inspected at 390, 768 and 1280 pixels without horizontal overflow. The normal local admin preview uses the owner's unchanged private configuration. GitHub Actions remains the deployment gate; the authorised push, deployment and live checks are reported separately.

## Initial selected English vocabulary replacements

The initial image release activated the verified draft as `curriculum/SectionList.xlsx`. At that checkpoint, exactly the ten references in [the asset register](assets.md#english-vocabulary-replacements) use the new transparent, lossless WebP illustrations, with `AI-generated image` / `ChatGPT` recorded for each selected row. Regeneration changes exactly ten image paths; other learning content, shared-image associations and original media remain unchanged. Resolved workbook cell comparisons confirm only the selected image/provenance cells changed; all other workbook ZIP members are unchanged.

The earlier workbook and Git metadata access failures were resolved by running the authorised operations outside the agent sandbox, without changing file permissions. The unrelated `tsconfig.json` edit and ignored workbook draft are preserved and excluded from this release. The mixed-list picture-game browser test now includes the newly illustrated `one` and retains `two` as a word without an image, preserving coverage of both eligibility cases.

Clean `npm ci` with pinned Node 24.21.0 / npm 11.19.0, documentation/asset validation, all 14 maintenance-script tests, lint, type checking, all 67 unit tests, both production builds and Chromium installation passed. The full local browser suite passed 136 tests, with seven configured-admin tests skipped because the owner's test code was unavailable and two contact-delivery tests skipped because delivery is unconfigured. The full Pages suite used a synthetic, test-only admin override and passed 143 tests, including all eight admin checks; only the same two contact cases were skipped. The private local configuration was unchanged and the test override stayed outside Git.

All ten files were verified as transparent 256 × 256 lossless WebP. Browser checks confirmed each exact mapping at 390, 768 and 1280 pixels in both normal and `/repaso-bilingue/` exports, including route refresh; the illustrations and responsive previews were visually inspected. File-specific asset records identify `AI-generated image` / `ChatGPT` without asserting a third-party licence. GitHub Actions remains the deployment gate; the authorised push, deployment and live verification are reported separately.

## Local vocabulary image review

### Release verification

The owner authorised committing and pushing the admin review, replacement-request table, image-provenance register and workbook source columns. This supersedes the earlier local-only publication restriction. The access code, verifier and local environment file remain outside Git; GitHub Pages builds without that configuration show a disabled gate. The configured review remains available locally. Unrelated TypeScript configuration edits are excluded. The unused, untracked contact-dragon original was preserved outside the repository with its SHA-256 verified and is excluded from publication.

Full release verification passed using the pinned Node/npm versions and a clean `npm ci`: documentation and asset validation, all 14 maintenance-script tests, lint, type checking, all 67 unit tests, the production build and Chromium setup. Both the local and GitHub Pages builds passed 143 browser tests, with the same two contact-delivery tests skipped because delivery is unconfigured. The Pages run used the actual `/repaso-bilingue/` base path, including all eight configured admin checks. All 1,786 workbook vocabulary rows remain present, generated learning content and the lockfile are unchanged, and the staged asset register matches the tracked public files. Credentials and private artwork are excluded from the staged release. GitHub Actions remains the deployment gate for the committed source.

### Feature review history

Selected image requests now open a table with the subject beside each word (`English`, `Science` or `Socialscience`), translation, section/subsection, action, notes and mapping reference. `Copiar tabla para ChatGPT` copies a generation prompt and Markdown table; denied or unavailable clipboard access exposes the same selectable text for manual copying. See the [replacement procedure](admin-review.md#replacement-requests).

For this table update, lint, documentation/asset checks, the production build including type checking and all eight focused admin browser tests passed. Clipboard output, mixed-subject selections, escaped note separators/newlines and manual-copy fallback were verified; the table was inspected at 390, 768 and 1280 pixels. An initial strict TypeScript array-access error was corrected before the successful build. Wider unit, application browser and Pages suites were not repeated. The workbook, artwork and generated curriculum are unchanged; nothing was committed, pushed or published.

The admin now supports `Replace`, selection of words without images, optional picture instructions and a browser-local queue across filters. `Create Image` exports the selected associations for generation and workbook mapping in the owner's chat. It does not generate images or write the workbook itself. Other vocabulary entries sharing the same file remain outside the request unless separately selected. See the [replacement procedure](admin-review.md#replacement-requests).

Lint, documentation/asset validation, 67 unit tests, the production build including type checking and seven focused admin browser tests passed. The browser checks cover request download contents, independent shared-image associations, saved notes and selection recovery, removing and clearing selections, missing-image selection, existing provenance and layouts at 390, 768 and 1280 pixels. Those layouts were inspected from browser screenshots. The initial sandboxed build failed with a generated-directory permission error; the unsandboxed local build succeeded. Full application and Pages browser suites were not repeated. The workbook, artwork and generated curriculum are unchanged by this feature; no commit, push or publication occurred.

The owner has now confirmed ChatGPT generation for all 198 remaining owner-supplied images, including 185 currently used by vocabulary. Their source records and the 307 matching workbook rows now read `AI-generated image` and `ChatGPT`. The admin automatically uses the AI tool-terms status. No owner-supplied records remain unconfirmed; other source categories retain their recorded status. The vocabulary AI-origin total is now 315 of 498 distinct image paths. See the [confirmation scope](asset-provenance.md#remaining-owner-supplied-images-confirmed).

For this confirmation, the saved workbook was reopened and verified to preserve all other cell values, formulas, 15,445 original cell styles, conditional formatting, filters and frozen panes across all six tabs. The importer produces exactly the same learning content and audio paths. Documentation/asset checks, lint, five focused provenance unit tests, the local production build including type checking and all six admin browser checks passed. The newly confirmed badminton image and the existing responsive admin views were inspected; the three affected workbook ranges were also rendered. Wider application and Pages browser suites were not repeated. Nothing was committed, pushed or published.

### Earlier review milestones

Documented AI-generated images now use the status `Uso sujeto a los términos de la herramienta de IA` instead of the generic pending-rights label. This is a display-only wording change, with no change to the workbook, asset records or legal-clearance status. See the [review wording](admin-review.md).

For this wording update, documentation/asset checks, lint, the local production build including type checking and all six admin browser checks passed. The revised badge was inspected at 390, 768 and 1280 pixels. Generated learning content is unchanged. Wider application and Pages browser suites were not repeated; nothing was committed, pushed or published.

The admin page now uses `AI-generated image` and a separate named AI-tool line for AI entries. Verbose AI creation notes remain in the register, and old-project links have been removed. The confirmed sheet-derived images record `ChatGPT` as their AI tool. The three vocabulary workbook tabs now contain `Image Source` and `AI Tool` next to `ImagePath`. Their original audio column follows those fields. See the [metadata procedure](curriculum-import.md#vocabulary-image-sources). The importer reads fields by header and reproduces the original generated curriculum exactly after the column insertion.

The saved workbook was reopened and compared against the preserved original: all six tabs, original cell values, duplicate rows, 11,867 original cell styles, conditional formatting, active filters and frozen panes were verified. The three vocabulary tabs contain 1,786 source records, including explicit `No image` markers, and 207 rows record the confirmed ChatGPT tool. Source cells for external artwork link to the original provider; old-project hyperlinks are absent. Documentation/asset checks, 14 maintenance-script tests, lint, type checking, 67 unit tests, the local production build and 30 focused browser tests passed. Browser coverage included admin labels and source links, all subject curricula, pronunciation, exam selection and worksheet creation. Updated admin cards were inspected at 390, 768 and 1280 pixels, and all three changed workbook ranges were rendered and inspected. Generated learning content and the lockfile are unchanged. The wider application and Pages browser suites were not repeated; no commit, push or publication occurred.

The image list now includes recorded origin separately from rights status and pinned legacy file/evidence links. The [provenance audit](asset-provenance.md) matched all 498 currently referenced vocabulary image paths to the old project. Following the owner's explicit sheet-batch confirmation, all 126 files labelled “Owner-supplied sheet” now record AI generation while retaining cropping details and source links. Of these, 117 are used by vocabulary, bringing the currently referenced AI-origin image count from 13 to 130. Other owner-supplied images without creation evidence remain unconfirmed. No images, workbook data, access configuration or publication state changed. See the [confirmation and its limits](asset-provenance.md#owner-confirmation--2026-12-29).

For the sheet-confirmation update, all 126 records were verified to show AI generation without changing their rights status. Documentation/asset checks, lint, four focused provenance unit tests, the local production build including type checking and all six admin browser checks passed. The updated sheet-source cards were inspected at 390, 768 and 1280 pixels. The wider application and Pages suites were not repeated for this data-only correction; no commit, push or publication was authorised or performed.

The documentation validator now distinguishes external HTTP(S) Markdown source links from local document paths; local missing-file checks remain enforced and are covered separately.

For this source-audit update, all 657 image records were checked against present files and the 654 inherited blob identities were verified again from local bytes. Documentation/asset checks, 13 script tests, lint, type checking, 66 unit tests and the local production build passed. Six focused admin browser checks cover source labels, independent rights statuses, immutable evidence links, access and image loading; responsive screenshots were inspected at 390, 768 and 1280 pixels. The wider application and Pages browser suites were not repeated for this admin-only source display update. Publication remains unauthorised and nothing was pushed.

The `/admin/` page adds a four-digit access gate, cascading curriculum dropdowns, bilingual vocabulary, image previews, missing-image states and recorded rights/source links. Configuration is local and ignored by Git. The page is read-only and is not published. See [configuration and limitations](admin-review.md).

Clean installation, documentation/asset checks, 11 maintenance-script tests, lint, type checking, 64 unit tests and the local production build passed. Five focused admin browser tests passed, including images, cascading selections, locking and refresh. Screenshots were inspected at 390, 768 and 1280 pixels. The broad local browser run finished with 134 passed, two intentionally unconfigured contact cases skipped and three failures: an admin-test assumption about Social Science subsections and two homepage artifact-file conflicts caused by concurrent test runs sharing an output directory. The admin assumption was corrected; all five admin cases and all three isolated homepage sizing cases passed on rerun. A single clean full-suite rerun is not claimed. No Pages build, release or live-site verification is claimed for this local preview. The workbook output, assets and dependency lockfile are unchanged by this feature.

## Homepage navigation

The vocabulary game selection page at `/exampreparation` uses the matching title “Crea tus juegos” in its heading and browser tab.
Selecting a subject displays its available vocabulary immediately, with artwork where available. Section and subsection selectors and bilingual search narrow the list while selected words remain in Mi lista.

The three homepage support cards are ordered as Crea tus juegos, Crea tus fichas and Star Shop. Adventure Map is accessible from My Little Friend. Existing card colours and responsive layout are retained.

## Worksheet creator

The top step buttons allow returning to vocabulary and activities and opening the worksheet when its selections are ready. Activity cards include small visual examples. Spelling distractors vary between missing, swapped, duplicated and substituted letters.

`/createworksheet` provides a three-step vocabulary worksheet flow for English, Science and Social Science. Parents can browse sections and subsections, add custom words to the current session, select two or three spelling activities, and print the resulting A4 preview. Picture activities use selected words with available images. Letter scrambling uses all selected words without another vocabulary selection. The route is linked from the homepage and has no server storage.

The shared header uses Chispitas branding and Spanish navigation labels. The homepage welcome uses the same name.

The application was migrated from Chispitas main commit b2312fc and is published through GitHub Pages. The inherited asset register identifies sources and permissions where recorded; entries still marked for review require owner confirmation before public use. Contact delivery is intentionally unavailable for this migration; a Formspree form ID will be needed only if live delivery is enabled later.

## Dependency maintenance

The current lockfile refresh resolves minimatch to 11.0.31, parse5 to 8.1.1, semver to 6.3.2 and 7.8.6 on their existing major lines, and Vite to 8.4.6. Associated parser, glob and bundler dependencies, including platform-specific optional bindings, were refreshed within those dependency subtrees. Direct dependencies, package scripts, supported Node/npm versions and application code are unchanged. No force option, dependency override or audit suppression is used. Clean `npm ci` and both the full and production-only dependency audits report zero vulnerabilities. The existing ESLint peer-range and install-script notices remain visible; no checks or install policy were weakened.

Full local verification passed with the pinned Node 24.21.0 / npm 11.19.0: documentation and asset validation, all 14 maintenance-script tests, lint, type checking, all 67 unit tests, the production build and Chromium setup. Both the normal local and GitHub Pages builds passed 143 browser tests with zero failures and the same two contact-delivery cases skipped because delivery is unconfigured. Both runs exercised all eight admin checks using a synthetic test-only access configuration; the private local configuration is unchanged and excluded from publication. Pages used the actual `/repaso-bilingue/` base path.

The workbook, generated curriculum, production media, application code and storage contracts are unchanged, so their documentation requires no update. The unrelated `tsconfig.json` edit and ignored workbook draft are preserved and excluded. GitHub Actions remains the deployment gate; the authorised push, deployment and live checks are reported separately.

At migration, the lockfile resolved cross-spawn to 7.1.2 and minimatch to 11.0.13 on its 11.x dependency line; direct versions were unchanged. That baseline is historical and is superseded by the current refresh above.

## Local release verification

Repository and asset validation, 11 script tests, lint, type checking, 58 unit tests, the GitHub Pages production build and npm audit passed. The full Chromium suite completed with 122 passed, zero failed and two contact delivery cases skipped in the unconfigured build. The two skipped delivery cases subsequently passed on desktop and mobile against a mocked Formspree endpoint using a test-only form ID. npm audit reports zero vulnerabilities. Three Science workbook rows (37–39) now assign only the implemented Picture Drop game; the Pages build regenerated the curriculum without those warnings. The owner accepted the Contact Us page with delivery unavailable for this migration; no Formspree form ID is required before publication. Asset-register entries marked for rights review still require owner confirmation before public use.

## Asset review carried forward

The inherited asset register includes source and licence links for Wikimedia, OpenClipart, OpenMoji and Piper/Cori media. Its artwork approval rule supersedes older “owner visual review pending” labels for artwork already on the source main branch. This does not resolve third-party rights questions. The owner confirmed that the four Shop illustrations (apple, water, leaf bed and glow plant) were created with ChatGPT; their source is now recorded. Other owner-provided images, references, animations and AI-derived character/scene artwork retain unresolved provenance or rights notes. Keep those notes attached to the migrated files until the owner can confirm their sources and permission for public use.

## Publication verification, 2026-12-15

Before the authorized migration push, repository and asset validation, 11 script tests, lint, type checking, 58 unit tests, GitHub Pages build and npm audit passed. The full Pages Chromium run passed 119 cases, failed none and skipped the two live-contact delivery cases because delivery remains intentionally unconfigured.

The first GitHub Actions application job exposed a six-pixel vertical overflow at 768 × 700 on Linux Chromium; Pages deployment was skipped. The compact tablet homepage layout now uses smaller grid gaps and top spacing. Verify the corrected GitHub run before treating Pages as deployed.

The original `contact-dragon.webp` from the old local stash is preserved at `public/images/homepage/contact-dragon.webp` at the owner’s request. The current contact page continues to use `contact-dragon-envelope.webp`; the preserved original is not referenced by the site. Its original source and usage rights are not documented.

Spanish account navigation opens /login-register. The original source-project layout and bilingual sign-in and registration forms are restored, including course and school selectors and local validation feedback. Submission remains inactive and sends no account data. Progress remains in browser storage.

## GitHub rules reviewed, 2026-12-16

The active main-branch rules prohibit deletion and non-fast-forward updates. No pull-request or required-status rule is configured, and no open pull requests were found. The existing workflow gates Pages deployment on repository, application and quality checks. Pages uses https://feduta.github.io/repaso-bilingue/ with the /repaso-bilingue/ base path.

The previous main release (b0a8db5) completed GitHub Actions run 49672310785 successfully. This supersedes the earlier unverified deployment note. The 2026-12-16 npm audit reports one moderate semver range-parsing advisory (GHSA-rfgr-cjwv-66j6), including the production dependency tree. No dependency or lockfile changes are included in this UI release.

## Account and contact interface draft

The inactive account interface now asks for a username and password without an email address, school, or grade. It explicitly says accounts are unavailable; browser progress is still local and is not associated with those form inputs. A future parent-managed account service, profile separation, recovery, and privacy review are prerequisites for synced progress. The contact form accepts an optional reply email and identifies Feride Tastan as responsible for submitted data, with repasobilingue@gmail.com as the contact address. Delivery still requires a configured form provider and a complete privacy notice covering that provider before launch.

Draft legal pages now exist at /aviso-legal, /privacy, and /cookies. Their footer links appear on Home, Contact, About, and the legal pages; game, shop, and inactive account screens retain their existing footer layout. These drafts describe current local storage and inactive services, but require legal and provider review before publication. No analytics, account service, or contact delivery was enabled by these pages.

The earlier Windows `EPERM` export and read-only Git metadata failures were reproduced inside the agent sandbox. Running the authorized commands outside that sandbox allowed `git fetch`, clean `npm ci`, and the production exports to complete without changing build configuration or deleting output. Repository and asset validation, 11 script tests, lint, type checking, and 58 unit tests passed again. Both local and GitHub Pages builds passed with no curriculum changes; each full Chromium suite passed 126 tests and skipped the two intentionally unconfigured contact-delivery cases. The optional-email validation, inactive account forms, legal routes, refresh, and footer navigation are covered. Phone, tablet, and desktop previews were inspected, including Pages-prefixed legal links from About. The About page design is unchanged. The push URL was corrected to `https://github.com/Feduta/repaso-bilingue.git`; remote publication and deployment are verified separately after pushing.

The first legal-footer release commit (`bd41462`) passed repository and quality jobs, but Linux Chromium found seven pixels of homepage overflow at 1280 × 720 after selecting a course. Run 49881339094 correctly skipped deployment. On short desktop viewports, the legal navigation now shares the existing footer line to reserve space without hiding links or weakening the overflow check. After this correction, lint and both production builds passed again; the full Pages suite passed 126 tests, and the affected local homepage suite passed 35 tests, each with two intentional contact-delivery skips. Browser inspection confirmed the course-selected homepage and all legal links fit at 1280 × 720. No curriculum output changed.

## UI release verification, 2026-12-16

Clean npm ci, repository and asset checks, 11 script tests, lint, type checking and 58 unit tests passed. Both local and GitHub Pages builds regenerated curriculum without changes. Both full Chromium runs passed 121 cases with two contact-delivery cases intentionally skipped. Account forms, route refresh and inactive submission feedback are covered on desktop and mobile. The homepage-only description is excluded from internal header dimension comparisons; shared styling and internal-page consistency remain covered. Phone, tablet and desktop previews were inspected locally. Publication is checked separately after pushing.

The first UI release run (49765569359) found four pixels of phone cave overflow on Linux and correctly skipped deployment. The phone cave frame now reserves 12 additional CSS pixels for controls and font differences while preserving its square proportions.

Visual inspection of the cave also found two inherited consumable icon URLs still using the obsolete /shop/ asset directory. They now use the registered /images/star-shop/ assets, and cave browser tests verify both images load. No media files changed.

After the cave corrections, lint, the Pages build and all 121 applicable Pages browser tests passed again; the two unconfigured contact-delivery tests remain skipped.

## Star Shop navigation release, 2026-12-18

Both homepage Star Shop links open `/starshop`, whose initial category is Food. Room and its editor remain available through category navigation. The legacy `/shop` route is preserved and its purchase, persistence and animation tests remain covered through direct navigation. No assets, dependencies, curriculum data or reward rules changed.

Clean `npm ci`, repository and asset checks, 11 script tests, lint, type checking and 58 unit tests passed. Both local and GitHub Pages production builds passed without generated curriculum changes. The local browser run passed 127 cases, skipped two unconfigured contact-delivery cases and timed out in two cases with six workers; both cases passed when rerun with two workers. The full Pages browser suite passed 129 cases with zero failures and the same two intentional skips using two workers. Food entry, category switching and refresh passed at 390, 768 and 1280 pixels; screenshots were inspected at those sizes. Publication and live verification are checked separately after pushing.

The Crea tus juegos and Crea tus fichas homepage cards use purpose-made ImageGen illustrations of vocabulary cards and a worksheet clipboard. Both are served locally as lossless WebP, with original resolution and transparency preserved.

## Vocabulary creator release verification

Clean npm ci, repository and asset checks, 11 script tests, lint, type checking and 62 unit tests passed. The full local and GitHub Pages Chromium suites each passed 135 tests with two intentionally unconfigured contact-delivery cases skipped. The final print styles were also checked in the normal export with four focused browser tests. Worksheet creation, activity selection, image loading, PDF output and printed illustration credits passed at 390, 768 and 1280 pixels. The generated curriculum and dependency lockfile are unchanged. GitHub main rules were reviewed and remain active. Publication and live verification are checked separately after pushing.

## Science vocabulary illustration update

The selected Science rows now use reviewed image paths and `AI-generated image` / `ChatGPT` provenance. A new single-bone illustration replaces the skeleton image mapping for matching `bone / hueso` rows; the original skeleton file remains preserved. Other new images cover knee, a leg with visible tibia, a child-safe fall, seed, a drinking straw in a glass, water vapour and a timber plank. Matching `fall` and `water vapour` meanings reuse the same paths across workbook rows and subjects. The `anus` image assignment is cleared while its original image file is preserved. The workbook importer completed successfully; `docs/assets.md` records paths and provenance. Local generated PNG sources are retained outside the public asset tree.
