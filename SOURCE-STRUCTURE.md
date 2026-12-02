# Portfolio source

Open index.html in a browser. No build is required.

The page links to main.css, which imports the active stylesheets. Add or reorder CSS imports in main.css.

Active styles:
- assets/css/journey.css: side-by-side experience chapters and achievement cards, filters, responsive stat cards, and expandable role details.
- assets/css/credentials.css: searchable credential gallery and responsive PDF detail viewer.
- assets/css/motion-toolkit.css: theme reveal, animated navigation, and searchable skill workbench.
- assets/css/interface.css: combined technology layout and current visual theme, typography, start screen, searchable navigator, floating controls, and readability corrections. Its layout foundation precedes the final theme to preserve cascade order.
- assets/css/dialogs.css: shared resume, credential, and course window styling.
- assets/css/interface-motion.css: theme-aware native scrollbars, start-screen entrances, hover effects, and reduced-motion styles.
- assets/css/playground.css: data playground, sample records table, and debugging challenge layouts.
- assets/css/disclosures.css: shared expansion controls and credential invitation. Scrollbar styling belongs to interface-motion.css.
- assets/css/studio.css: design tokens, sticky header, introduction, work rows, About, experience, toolkit, education, activity, contact, responsive layouts, and light/dark themes.
- assets/css/modals.css: resume and certification dialog layouts.

Active JavaScript:
- credentials.js: certificate data, category/search filters, detail view, PDF links, and related learning tracks.
- motion-toolkit.js: navigation highlight and the toolkit filters, search, pinned skill mix.
- main.js: initializes sections, experience counters, filters, and active navigation.
- navigation-theme.js: mobile menu, theme selection, and project expansion.
- modals.js: dialog focus management, nested program details, Escape handling, and background scroll/inert state.
- interactions.js: shared scrolling and back-to-top behavior.
- activity.js: GitHub repositories and commits.
- tech-lab.js: sample hero chart, project category filters, and reaction challenge.
- interface.js: start-screen entry paths, searchable Ctrl/Cmd+K navigation, and scroll progress.
- interface-motion.js: one-time scroll reveals, saved motion toggle, and system reduced-motion handling.
- playground.js: fictional gaming datasets, player-weighted summaries, filters, record table, and three debugging puzzles. Pure data helpers are also exported for Node-based checks.

Scripts remain classic scripts to support existing inline handlers. Images and PDFs retain their original paths. Previous CSS files (including creative.css and creative-tech.css) and effects.js are retained as inactive source; main.css lists the active CSS imports and index.html lists the active scripts. Previous version folders are preserved.

The Interactive Lab and reaction challenge appear after GitHub Activity and before Contact. The header Lab link targets the data playground and debugging section at #playground; the reaction challenge keeps its #arcade anchor.
