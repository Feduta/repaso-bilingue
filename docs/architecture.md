# Architecture

Next.js exports static pages from src/app. Shared games live in src/games and application features live in src/features. The workbook importer generates data in src/content/generated. The profile service owns rewards and browser storage. Artwork and pronunciation recordings are served from public/images and public/audio.

The worksheet creator at `src/app/createworksheet` keeps its selection in component state and reads workbook vocabulary through the curriculum catalogue. Pure worksheet helpers live in `src/features/worksheets`. It generates printable HTML and uses the browser print dialog for PDF export. It does not award rewards, write browser storage or change curriculum records. The game creator at `src/app/exampreparation` retains its existing selection provider and adds workbook section and subsection filtering.
