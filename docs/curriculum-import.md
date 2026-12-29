# Curriculum import

Run npm run import:curriculum after editing the workbook. The importer validates stable IDs, media references and game assignments and writes src/content/generated/curriculum.generated.json. GameTypes controls assignment and order. The list_of_games tab lists supported games. Preserve meaning-specific vocabulary entries and use the explicit missing-image marker where appropriate.

## Vocabulary image sources

The `science_vocabulary_list`, `socialscience_vocabulary_list` and `english_vocabulary_list` tabs place `Image Source` and `AI Tool` immediately after `ImagePath`, followed by `AudioPath`. Source labels include `AI-generated image`, OpenClipart, Wikimedia Commons, OpenMoji, original project drawings and explicitly unconfirmed origins. Rows without an image use `No image`. `ChatGPT` is recorded for owner-confirmed ChatGPT images; an unspecified AI tool remains `Not recorded`. Original external sources can be opened through the source cell's hyperlink. Old-project links are omitted.

These columns are review metadata populated from the [asset register](assets.md); they do not assign a licence or change learning content. The importer resolves subject-sheet fields by header rather than column position, preserving audio when metadata columns are added. It does not publish these two review columns into the generated learning catalogue. Keep original IDs, vocabulary, translations, missing-image markers, duplicate rows and media paths unchanged when updating source metadata.
