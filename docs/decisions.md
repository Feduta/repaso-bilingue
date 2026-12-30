# Project decisions

- Reuse reviewed vocabulary replacements across sections and subjects for the same word and meaning. Preserve separate meanings, including hot weather. This extends the earlier selected-row-only scope; see the [replacement procedure](admin-review.md#replacement-requests).

- Add owner-requested `Replace` selection and `Create Image` request export to the local admin review. Preserve per-entry context and shared original artwork; generation and workbook mapping are performed from the exported request in the owner's chat. See the [replacement procedure](admin-review.md#replacement-requests).

- Keep image provenance review metadata in `Image Source` and `AI Tool` beside `ImagePath` on the three vocabulary tabs. Use the short admin label `AI-generated image`, record the owner's ChatGPT confirmation for the sheet-derived images, and omit old-project hyperlinks. See the [metadata procedure](curriculum-import.md#vocabulary-image-sources).

- Add an owner-requested vocabulary image review page at `/admin/`, with subject, section and subsection dropdowns and recorded image rights. Keep access configuration outside Git. The owner subsequently authorised testing and publication of the implementation; the access code and verifier remain local and the published gate is disabled without deployment configuration. See [review scope and access limitations](admin-review.md).

- Migrate the latest committed source snapshot into the existing repository structure.
- Exclude the legacy worksheets feature, archived plans and unpublished work from the migration. The new worksheet creator is a separate, owner-requested feature.
- Keep the original application route paths where they support existing features.
- Keep Excel as the curriculum source and use British English media.
- Preserve the Chispitas dragon character name and internal storage keys.
- Apply compatible lockfile updates for the two inherited development dependency advisories. Keep the existing direct dependencies.
- Limit Science workbook rows 37–39 to Picture Drop until additional games have an implementation for those units. Verify contact delivery behavior with a mocked endpoint; enable live delivery only after the owner supplies a Formspree form ID. Preserve the inherited asset register and its unresolved review flags.
- Carry the Contact Us page into the migration with message delivery unavailable. A live Formspree integration is deferred; the owner does not require it for this publication.
- Record the owner’s confirmation that the Shop apple, water, leaf bed and glow plant images were created with ChatGPT.

- Use Chispitas as the public site name with the Spanish primary-school subtitle and subject description. Keep Spanish navigation labels. Restore the original bilingual account forms as an inactive interface without enabling accounts or transmitting credentials.
- Point both homepage Star Shop links to `/starshop` and open its Food category initially. Retain the legacy `/shop` page and its direct-navigation coverage; removing the homepage link does not remove that route.

- Add a worksheet creator at `/createworksheet` for English vocabulary, Science and Social Science. Select vocabulary first, then two or three spelling activities. Custom words remain in the current page session.
