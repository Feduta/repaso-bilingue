# Setup status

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

The local migration lockfile resolves cross-spawn to 7.1.2 and minimatch to 11.0.13 on its 11.x dependency line. No direct dependency versions changed.

## Local release verification

Repository and asset validation, 11 script tests, lint, type checking, 58 unit tests, the GitHub Pages production build and npm audit passed. The full Chromium suite completed with 122 passed, zero failed and two contact delivery cases skipped in the unconfigured build. The two skipped delivery cases subsequently passed on desktop and mobile against a mocked Formspree endpoint using a test-only form ID. npm audit reports zero vulnerabilities. Three Science workbook rows (37–39) now assign only the implemented Picture Drop game; the Pages build regenerated the curriculum without those warnings. The owner accepted the Contact Us page with delivery unavailable for this migration; no Formspree form ID is required before publication. Asset-register entries marked for rights review still require owner confirmation before public use.

## Asset review carried forward

The inherited asset register includes source and licence links for Wikimedia, OpenClipart, OpenMoji and Piper/Cori media. Its artwork approval rule supersedes older “owner visual review pending” labels for artwork already on the source main branch. This does not resolve third-party rights questions. The owner confirmed that the four Shop illustrations (apple, water, leaf bed and glow plant) were created with ChatGPT; their source is now recorded. Other owner-provided images, references, animations and AI-derived character/scene artwork retain unresolved provenance or rights notes. Keep those notes attached to the migrated files until the owner can confirm their sources and permission for public use.

## Publication verification, 2026-12-15

Before the authorized migration push, repository and asset validation, 11 script tests, lint, type checking, 58 unit tests, GitHub Pages build and npm audit passed. The full Pages Chromium run passed 119 cases, failed none and skipped the two live-contact delivery cases because delivery remains intentionally unconfigured.

The first GitHub Actions application job exposed a six-pixel vertical overflow at 768 × 700 on Linux Chromium; Pages deployment was skipped. The compact tablet homepage layout now uses smaller grid gaps and top spacing. Verify the corrected GitHub run before treating Pages as deployed.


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
