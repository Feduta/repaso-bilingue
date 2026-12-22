# Repaso Bilingüe — instructions for coding agents

## Quick start

1. Confirm the working directory, branch and remote with git status -sb and git remote -v. The destination is Feduta/repaso-bilingue. Stop before writing to an unexpected checkout.
2. Inspect staged, unstaged and untracked changes. Preserve existing edits, stashes, original files and history. Never silently reset, clean, stash or overwrite work.
3. When online, fetch origin and check git branch -r --no-merged origin/main. Check pull request status before calling a branch unfinished because squash merges can appear here. Report outstanding work before starting new development.
4. For routine work use one permanent checkout on main. Switch only when safe and pull with --ff-only. If histories diverge or switching risks edits, explain the conflict. Do not force a resolution.
5. Read the relevant code, tests, docs/decisions.md and docs/setup-status.md when present. Check applicable nested instructions. Verify current behavior rather than relying on chat history.
6. State the intended scope. Make the smallest complete change. Show a useful preview early for longer UI work.

## Authority and collaboration

- The owner works solo. No second developer, extra clone or independent reviewer is required. Avoid worktrees, numbered cache directories and duplicate installations. Use a temporary branch only when justified and agreed. Keep its status visible.
- Obtain explicit authorization before committing, pushing, merging, publishing or migrating content. An explicit deployment request covers the normal release sequence once checks pass. Never force-push, rewrite published history or delete work without separate authorization.
- Respect active GitHub rules. Never bypass checks or change permissions to make a release pass. Explain concrete blockers. A push to main may publish the site once deployment is configured.
- Keep technical documentation, code and commit messages in English. Use Spanish for interface and instructions, age-appropriate English for learning content and British English for spelling and pronunciation. Preserve accents and original textbook titles.

## Foundation implementation guidance

- This repository starts as a scaffold. Do not report proposed features, paths, tools or checks as operational before verifying them. Do not import legacy material without the owner's approval.
- At application setup, verify and pin the supported Node and npm versions in .nvmrc and package.json. The source project used Node 24.21.0 and npm 11.19.0. Use the committed package-lock.json and npm ci for a clean install. Document the Python and browser prerequisites. Review dependency and lockfile changes.
- Keep pages in src/app, shared UI in src/components, reusable games in src/games, feature logic in src/features, generated data in src/content/generated and shared schemas in src/types. Use docs/architecture.md for details.
- Use src/types/contracts.ts as the shared schema authority once implemented. Validate external data at runtime and derive types from schemas. Keep fixtures in tests/fixtures and out of production imports. Update contracts, fixtures and tests together.
- Preserve the profile service, browser storage adapter and provider responsibilities. Verify their actual names and wiring after migration. Keep storage access out of server rendering. Load and validate before autosaving, migrate older data and handle unavailable, corrupt or full storage without silently resetting progress.
- Adapt repository validation to the new structure. Replace obsolete plan-file requirements with checks for the current documentation, contracts and asset register. Do not copy obsolete plans just to satisfy a test.

## Curriculum and educational games

- Use curriculum/SectionList.xlsx as the initial source of truth when introduced. Route content through a shared curriculum service. Keep the importer, build commands, schema and documentation aligned with the actual workbook.
- Preserve stable IDs, ordering, distinct word meanings, valid duplicate rows and explicit missing-image markers. Never silently remove or merge records. Validate references, regenerate content through the importer and inspect the resulting diff. Never hand-edit generated output.
- Register each new game in the workbook catalogue (list_of_games in the source workbook), update the relevant GameTypes assignments and display order, and regenerate. Coordinate any schema change across importer, application, tests and guides.
- Reuse games across eligible subjects and exam preparation. Check image, audio and question requirements before offering a game. Handle short lists, empty selections and unavailable media gracefully.
- The owner approved the worksheet creator at /createworksheet using workbook vocabulary and custom words kept in the current page session. This supersedes the migration decision to exclude worksheets. Keep legacy worksheet archives and private source material outside the project. Audio currently belongs under public/audio/en-gb only. Do not add Spanish recordings, music or sound-effect directories without a new decision.
- For each game test instructions, correct and incorrect answers, feedback, completion, replay and navigation. Include keyboard and touch alternatives for dragging. Prevent overlapping audio and ensure playback failure cannot trap the learner.

## Rewards, inventory and persistence

- Games emit results. The profile service alone awards stars, manages inventory and persists progress. Keep mastery independent of rewards.
- Preserve stable session IDs and question order across resume. Deduplicate attempts and reward events. Award one star on the first correct answer per identifiable question in each run. Errors never deduct stars. Explicit replays earn full rewards without daily caps or discounts.
- Keep spendable and lifetime totals separate. Purchases must never reduce lifetime progress. Preserve the existing 100 lifetime stars per map level unless the owner changes the rule.
- Test duplicate submissions, refresh and resume, replay, insufficient balances, repeated purchases, care limits and consistency between My Friend and Star Shop. Document approved pricing, care and progression rules in docs/rewards.md before implementing them.

## Design, assets and privacy

- Use shared design tokens, components and responsive layouts. Verify readable text, contrast, keyboard focus, touch targets, accessible labels, reduced motion and feedback that does not depend on color or sound alone.
- For every UI change, inspect the result in a browser controlled by the agent. Check relevant phone, tablet and desktop layouts and interactions. Report any viewport or interaction not verified.
- Serve local production media. Use lossless WebP for images, including animation, and MP3 for British English recordings. Preserve resolution, proportions, transparency and animation. Use the verified conversion tool and obtain approval before resizing or recompressing existing artwork.
- Record added, changed and removed assets in docs/assets.md. Preserve credits, source, permission status and required notices. Verify rights before publication or child testing. Keep originals, private educational material and backups outside the public repository and build directories.
- Never put credentials or real children's data in files, prompts, fixtures, logs, screenshots or issues. Use synthetic data. Avoid accounts, backend services, advertising, tracking, external runtime media, microphone recording and runtime AI unless explicitly approved after privacy review.
- Keep confidential plans and personal information outside Git. Review public workbook contents, media and metadata before upload. Report vulnerabilities privately as described in SECURITY.md when available.

## Testing and release gates

Use these commands as the target verification contract once the application and scripts exist. Check package.json and CI first. During scaffolding, verify the files, paths, links and configuration actually changed. Report missing infrastructure as unavailable. Never claim an unavailable check passed.

- Documentation only — review accuracy, references, links and documentation impact. No application rebuild for prose alone.
- Small copy, style or asset changes — run lint, affected tests and asset checks as applicable. Inspect visible changes in a browser.
- Game or curriculum changes — validate and regenerate the workbook output, check eligibility and order, run focused unit and browser tests and check related subjects.
- New routes, shared logic, rewards, storage, dependencies, workflows, foundation changes or explicit full verification — run the full applicable suite below. Test migration and recovery before altering stored data.
- Before a UI or test release, run the Pages build and browser suite below. For a full application release run both local and Pages verification. Never disable, weaken or skip required CI checks.

### Full local verification

Run from the repository root in a clean environment. Install Chromium when missing. Stop on failure and resolve it before release.

~~~text
npm ci
npm run check:docs
npm run test:scripts
npm run lint
npm run typecheck
npm test
npm run build
npm run playwright -- install chromium
npm run test:e2e
~~~

The documentation check must validate repository structure and production assets. Keep separate tests for maintenance scripts and a documentation-impact check against the correct Git comparison range. Ensure the build regenerates curriculum data. Check for unexpected generated changes.

### GitHub Pages verification on Windows

Run in a fresh PowerShell session after normal local verification. Close this session afterwards so the setting stays local to the test.

~~~powershell
$env:GITHUB_ACTIONS = 'true'
npm run build
if ($LASTEXITCODE -ne 0) { throw 'Pages build failed' }
npm run test:e2e
if ($LASTEXITCODE -ne 0) { throw 'Pages browser tests failed' }
~~~

- Test the production export with the actual configured base path. For project Pages hosting use /repaso-bilingue/. Avoid hardcoded hostnames and root-relative assumptions in links, assets and tests. Verify direct navigation, refresh, images, audio and internal links.
- Retain coverage for the homepage, subject navigation, curriculum, vocabulary artwork, game interactions, pronunciation, exam practice, companion, map, shop and any retained contact forms. Review legacy tests individually against approved features. Remove obsolete expectations only with the corresponding feature decision.
- Run automated checks on pull requests and pushes to main. Gate deployment on successful repository, quality, production build and browser checks. Publish only the validated artifact for the intended source tree. Limit write permissions to jobs that need them.
- After an authorized release, check GitHub Actions and Pages, then verify the live routes and assets. Avoid frequent polling. Distinguish pushed, deployed and verified live. Report failed checks promptly and fix within scope.

## Documentation and maintenance

- Keep README.md short. Record accepted decisions and unresolved prerequisites in docs/decisions.md. Mark superseded entries and link their replacement. Keep proposals, implementation and verified outcomes distinct.
- Update docs/setup-status.md for behavior, configuration or verification changes, docs/architecture.md for structure, docs/contracts.md for interfaces and storage, docs/assets.md for media and relevant guides for changed procedures. Update affected documents in the same change. Explain when no documentation update is needed.
- Keep one authoritative description of each rule. Link to it instead of copying it across documents. Add guides when there is a real procedure to document.
- Do not store original material in generated folders. Never assume ignored files are disposable. Verify cleanup paths, linked folders, unique files and backups before any authorized cleanup. Do not create background servers or duplicate development caches unnecessarily.
- Finish with changed files, documentation, checks passed, failed or not run, remaining risks and exact publication status.
