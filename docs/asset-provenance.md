# Image provenance audit

## Sources and file identity

The audit uses the public `AE22589/educational-gaming-platform` repository at immutable commit `b2312fc36cb1bb3db32d732c87e8dad405f43cbc`, its recursive Git tree, asset register, OpenMoji mapping, and relevant documentation commits. Only textual records and Git metadata were retrieved; no external media were downloaded or imported.

The current index contains 656 tracked WebP files. Of these, 654 have identical Git blob IDs in the old repository, allowing moved and reused images to be traced without guessing from filenames or appearance. All 498 distinct image paths currently referenced by vocabulary match the old repository. The two newer homepage creator illustrations have creation records in this project's register. The separately preserved contact-dragon artwork has no established public legacy match. Before release it was moved outside the repository into the local archive, with file identity verified, and is excluded from publication.

The per-file findings and legacy source references are recorded in [the asset register](assets.md#image-provenance-audit--2026-12-29). That table is the authority for the admin page's origin classification. It preserves all earlier credit, licence and permission notes. Hash identity establishes a matching file, not ownership or permission. At the owner's request, old-project hyperlinks are omitted; legacy paths, snapshot identifiers and source-record locations remain as plain text.

## Findings

At audit time, the 657 reviewed image files included the local contact artwork, which is now archived outside the repository and excluded from publication:

| Recorded origin | Files |
| --- | ---: |
| AI-generated | 371 |
| AI-edited from existing artwork | 9 |
| External source documented | 216 |
| Original project drawing, AI involvement unconfirmed | 8 |
| Generated artwork, tool unrecorded | 24 |
| Owner-supplied, AI involvement unconfirmed | 0 |
| Unknown | 29 |

Of the 498 distinct images currently used by vocabulary, 315 have recorded AI generation: the initial 13 evidence-backed entries, 117 confirmed sheet-derived images and 185 subsequently confirmed owner-supplied images. The initial 13 are ten English animal-feature illustrations, the shared Social Science bridge, and reused apple and water artwork covered by the owner's existing exact-asset ChatGPT confirmation. There are also 168 with an external source, six project drawings, five generated-without-a-recorded-tool entries and four unknown entries. These counts describe file paths, so identical reused artwork can have more than one entry.

The ten English illustrations are eyes, fennec fox, jump, leaves, legs, proboscis monkey, pygmy elephant, raccoon, shoebill stork and wing. The introducing commit explicitly describes that batch as AI-generated but does not name ChatGPT or another provider. The bridge's exact entry also states AI generation without naming a provider. The register separately identifies ImageGen for several homepage, shop, cave and edited companion assets.

## Interpretation and limits

- Classifications rely on explicit exact-file records or tightly scoped batch statements. “Generated artwork” alone does not establish a particular AI tool. “Owner-supplied” describes delivery, not creation.
- The old register's general statement that most artwork used AI, and the owner's earlier general confirmation, cannot identify individual supplied files. The subsequent explicit sheet-batch and remaining-owner-supplied confirmations below identify those groups; other origin categories retain their existing evidence.
- AI-generated and AI-edited entries do not imply legal clearance, an exclusive copyright, a CC0 dedication or ownership of any reference image. Existing reference and rights caveats remain in force.
- External source means the register names a source such as Wikimedia, OpenClipart or OpenMoji. It is not proof that the original creator never used AI. External source pages and current licence compliance were not independently reverified in this provenance audit.
- The OpenMoji licence statement applies explicitly to the 46-row batch and is attached to those exact audited file records. Other licences are retained from their original exact-file credits.
- Original drawings remain classified as project drawings without assuming a human-only creation process.
- The local access code and verifier remain outside tracked files. Nothing was committed, pushed or published during the audit.

## Owner confirmation — 2026-12-29

The owner explicitly confirmed that all images recorded as “Owner-supplied sheet” were created with AI. This applies to the 126 distinct file paths carrying that exact source description in the original register, across the supplied vocabulary batch 2 and supplied Science batch 3 tables. Their 127 original credit rows are preserved, including a valid repeated row. Each entry now records AI generation, the owner's confirmation and the fact that its individual illustration was cropped from the uploaded sheet. The original source and legacy source references remain attached.

Of those 126 files, 117 are currently referenced by vocabulary; the other nine remain registered alternatives. No additional byte-identical image paths were found outside this group. At that stage, no other owner-supplied or externally sourced files were reclassified. The owner subsequently identified ChatGPT as the AI tool for these confirmed sheet-derived images. This confirmation changes provenance only; it does not assign a licence, change rights-review status or verify rights in any reference material.

## Remaining owner-supplied images confirmed

The owner subsequently confirmed that the images labelled `Aportada por la propietaria · uso de IA sin confirmar` were also generated with ChatGPT. All 198 remaining `Owner-supplied` records now use `AI-generated` and `ChatGPT`, retaining their original delivery, cropping, reference and file-identity notes. This group includes 185 distinct images currently used by vocabulary and corresponds to 307 workbook vocabulary rows. External-source, project-drawing, generated-with-an-unrecorded-tool, AI-edited and unknown records were not reclassified. The admin page automatically applies its existing AI tool-terms wording; no legal-clearance claim or licence is added.
