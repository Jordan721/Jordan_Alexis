# Jordan Alexis — Portfolio

A personal portfolio focused on software development, data analytics, and gaming. Built with HTML, CSS, and vanilla JavaScript, with an interactive start screen and hands-on experiments.

[View the portfolio](https://jordan721.github.io/Jordan_Alexis/)

## Current design and features

- **Technology-focused design:** Chakra Petch headings, Space Grotesk body text, IBM Plex Mono interface labels, and theme-aware lime, blue, and orange accents.
- **Start screen:** choose builds, data, or play; skip the introduction or reopen it from the floating controls. Direct section links bypass the start screen.
- **Responsive navigation:** sticky header, active-section tracking, a mobile menu, and a **Lab** link. A searchable navigator opens with **Ctrl/Cmd+K** or the floating Navigate button.
- **Light and dark themes:** animated sun/moon toggle, saved preference, and a circular reveal in browsers supporting View Transitions. Other browsers use a color transition; reduced-motion preferences are respected.
- **Selected projects:** four featured projects with live demos and source links, additional projects through an expand/collapse control, and Development, Data & analytics, and Gaming filters.
- **Hero analytics demo:** switch between Sessions and Retention to explore an illustrative chart.
- **Interactive toolkit:** search skills, filter by discipline, and pin up to five skills to a personal workbench. Includes clear/reset controls and keyboard-accessible buttons.
- **About and experience:** profile cards, side-by-side chapter cards for roles and milestones, expandable role details, year/type filters with reset and result counts, and animated experience counters.
- **Education and credentials:** education cards, a four-version resume chooser, and a searchable credential gallery with category filters, completed professional certificate highlights, PDF previews/downloads, provider badge links, program details, and certificate-specific top-skill highlights sourced from provider curricula. Resume, credential, and course dialogs share polished window styling and accessible close controls.
- **GitHub activity:** recent repositories, commits, profile statistics, and a contribution chart.
- **Interactive Lab:** located after GitHub Activity, with a data playground and debugging challenge, followed by the reaction game.
- **Readability:** theme-aware text and card surfaces, larger interface labels, visible keyboard focus, and contrast fixes for the About cards and Contact section.

## Interactive Lab

### Behind the build studio

The Lab navigation now opens a six-panel studio before the original interactive lab. Panels support arrow keys, Home/End, and standard Tab navigation.

- **Break it:** inject invalid sample records, simulate an unavailable API, or a blank submission; inspect accepted records and recovery explanations. No real API is disconnected.
- **Play the story:** a three-chapter PipelineTrack design exercise with feedback, retries, replay, and a link to the actual project.
- **Time machine:** a visible timeline selects ten real archived versions (including 4.1). Scroll, swipe, or use the keyboard inside either side; a reveal slider compares the archive with a full-page static snapshot of the current portfolio. Each side scrolls independently. Scripts and nested frames are removed from the current snapshot. The selected archive preloads as the studio approaches the viewport and is retained across tab switches. Loading feedback explains slow external resources; historical resources may be unavailable.
- **Data detective:** filter six fictional campaign records, inspect calculation hints, submit a conclusion, and reset the case.
- **Follow a request:** inspect the input, validation, transformation, and rendering stages of the local demonstration.
- **Experiments drawer:** expandable, evidence-based comparisons of archive navigation and demo design tradeoffs, without invented project history.

Styles and behavior live in `assets/css/build-studio.css` and `assets/js/build-studio.js`. Run `node --test docs/build-studio.test.cjs` for data-cleaning and reference checks.

- **Data playground:** switch between fictional weekday and weekend gaming datasets, filter by genre, compare player counts or average session lengths, and inspect the underlying records. Summary cards show total players and a player-weighted average session length. Reset restores the initial view. All data and insights are illustrative.
- **Debugging challenge:** three JavaScript puzzles covering string coercion, array boundaries, and missing return values. Visitors can check answers, retry, or reveal explanations. A puzzle counts as solved once; revealed answers do not earn a point. Scores last for the current page session.
- **Reaction challenge:** start a round, wait for the target to change color, and click, tap, or use Enter/Space. Early inputs receive feedback, results show milliseconds and a session best, and switching away cancels the active round.

Page order: **Work → About → Experience → Toolkit → Education → Activity → Interactive Lab → Reaction Challenge → Contact**.

## Expansion controls and scrollbars

- Inline project, skill, journey, and case-study controls share chevrons, clear expanded labels, visible focus, and counts where relevant.
- Collapsing content preserves the control’s position; toolkit search reveals matching skills and restores prior expansion choices when cleared.
- Native scrollbars use rounded thumbs with theme-aware track, thumb, and hover colors. Browser support determines how much styling is applied; scrolling remains native.
- Motion includes staggered start-screen entrances, one-time scroll reveals, project hover effects, dialog entrances, and reaction-target feedback.
- The floating **Motion on/off** button saves the visitor’s preference. System reduced-motion settings override it and disable decorative motion.
- Course modules support Enter and Space; reduced-motion settings disable disclosure animation and smooth anchor scrolling.

## Run locally

Open `index.html` in a browser. No installation, build step, or API key is required.

An internet connection is needed for Google Fonts, Font Awesome, GitHub activity, and the contribution chart. Local images and PDFs keep their existing relative paths.

## Project structure

```text
Jordan_Alexis/
├── index.html
├── assets/
│   ├── css/
│   │   ├── modals.css          # Resume and certification dialog layouts
│   │   ├── studio.css          # Base layout, sections, themes, responsive styles
│   │   ├── motion-toolkit.css  # Theme/nav animation, toolkit, contrast fixes
│   │   ├── credentials.css     # Credential gallery and PDF detail viewer
│   │   ├── journey.css         # Experience and About cards
│   │   ├── disclosures.css     # Shared expansion controls
│   │   ├── interface.css       # Layout, current theme, start screen, navigation
│   │   ├── dialogs.css         # Resume, credential, and course window styling
│   │   ├── interface-motion.css # Scrollbars and interface animations
│   │   └── playground.css      # Data playground and debugging layouts
│   └── js/
│       ├── main.js             # Section initialization, filters, counters
│       ├── modals.js           # Accessible dialogs and nested program details
│       ├── credentials.js      # Credential data, search/filtering, PDF viewer
│       ├── interactions.js     # Shared scrolling and back-to-top behavior
│       ├── activity.js         # GitHub activity
│       ├── navigation-theme.js # Menu, themes, project expansion
│       ├── motion-toolkit.js   # Navigation highlight and skill playground
│       ├── tech-lab.js         # Hero chart, project filters, reaction challenge
│       ├── interface.js        # Start screen, searchable navigator, scroll progress
│       ├── interface-motion.js # Scroll reveals and saved motion preference
│       └── playground.js       # Sample datasets, summaries, debugging puzzles
├── main.css                   # Main entry point importing organized styles
├── script.js                  # Pointer to the scripts in assets/js/
├── Me.png
├── Pics/
├── Certifications/
├── Jordan_Alexis*.pdf          # Resume variants
├── Ver_*/                     # Previous portfolio versions (Ver = version)
├── SOURCE-STRUCTURE.md
└── ReadMe.md
```

The tree lists the active CSS and JavaScript files. Earlier stylesheets, including `creative.css` and `creative-tech.css`, and `effects.js` remain in `assets/` as inactive source.

Skill sources and selection notes are documented in [docs/CREDENTIAL-SOURCES.md](docs/CREDENTIAL-SOURCES.md).

## Editing the site

Update portfolio content and links in `index.html`. The page links to `main.css`, which imports the organized styles in order; later stylesheets refine the base design. Add new CSS imports there. Keep mobile and reduced-motion rules with the feature they affect.

JavaScript files load as ordered classic scripts so existing inline button handlers continue to work. Preserve their order in `index.html` when reorganizing code. See [SOURCE-STRUCTURE.md](SOURCE-STRUCTURE.md) for the file responsibilities.

Edit sample game data and debugging puzzles in `assets/js/playground.js`. Theme and motion preferences are saved locally in the browser; no account or backend is required for the interactive features.

## Recent updates

### December 1, 2026

- Redesigned the portfolio around development, data, and gaming with new fonts and an interactive start screen.
- Added the searchable navigator, project category filters, hero analytics demo, and floating interface controls.
- Added the data playground, three debugging puzzles, and reaction challenge; grouped the interactive sections after Activity and added Lab to the navigation.
- Restyled resume selection and credential/course dialogs, scrollbars, and interface animations.
- Added a saved motion toggle and corrected light/dark contrast issues in About, Toolkit, and Contact.

### November 7, 2026

- Replaced dashboard sidebar navigation with a sticky top header and mobile menu.
- Introduced the creative studio layout, portrait collage, and illustrated project covers.
- Organized CSS and JavaScript into separate folders and feature files.
- Added theme-switch and navbar animation, skill search/filtering, and the five-skill workbench.
- Improved dark-mode contrast, removed dotted background textures, and removed toolkit card tilt to keep text sharp.
- Replaced certificate folders and the carousel with a searchable gallery, category filters, completed professional certificate highlights, and a larger PDF detail view.

## Earlier updates

These entries describe previous versions and may reference features that have since been replaced.

### 📅 February 19, 2026
Projects section collapsible expand/collapse and new project links added.

- 📂 **Show More / Show Less** — Featured Projects now shows 3 cards by default. A toggle button expands the remaining 6 with a smooth animated reveal and a chevron that rotates on open/close.
- 🔗 **New Projects Added** — YUU Capstone Projects, YUU Workshops, and Orbit Control added to the projects grid.

### 📅 February 17, 2026
Dashboard side navigation, dark/light mode, and visual refresh.

- 🗂️ **Dashboard Side Nav** — Replaced the old floating dot nav and social sidebar with a two-panel dashboard-style sidebar. Icon rail always visible on the left (60px), expands into a full panel with profile, labeled navigation, and social links (GitHub, LinkedIn, Linktree).
- 🌙 **Dark / Light Mode** — Full theme toggle in the sidebar. Preference persists via localStorage. Light mode features clean white cards, proper text hierarchy, and a polished slate background instead of just inverting dark colors.
- 📱 **Mobile Hamburger Menu** — On mobile the icon rail is hidden and replaced with a floating hamburger button (top-left). Animates into an X when the panel is open.
- 🔗 **Connect Section in Rail** — GitHub, LinkedIn, and Linktree icon links added directly to the icon rail with hover tooltips, in addition to the expanded panel.
- ✨ Big UX overhaul — removed accordions and hidden content across the site in favor of always-visible layouts.
- 💼 **Experience** — Replaced bento grid with a **Split Panel layout** (year/company on left, role + details on right, glowing divider line). Filters and stats bar preserved.
- 👤 **About Me** — Replaced 6 expandable cards with a single **Tabbed Profile Card**. Mobile tabs scroll with a fade hint.
- 🎓 **Education** — Unified into a split-panel timeline matching the experience section. Progress bars and status badges included.
- ⚙️ **Tech Arsenal** — Each category has a unique visual identity and hover animation. Mobile redesigned as a tabbed interface.

### 📅 February 13, 2026
Swapped horizontal timeline for a bento grid and upgraded Tech Arsenal tag filtering with hide/reflow animations.

### 📅 February 12, 2026
Major redesign — terminal hero greeting, click-to-reveal about cards, merged experience section with stats bar and dual filters, interactive tag cloud for skills, featured projects section, stacked education layout, and GitHub contribution heatmap.

### 📅 January 16, 2026
Replaced 3D floating shapes with an interactive Animated Grid background — canvas-based, mouse-responsive, 60fps.

### 📅 January 8, 2026
Added info modals to certification folders with detailed curriculum, progress tracking, and technology badges.

### 📅 January 7, 2026
Added Career Journey Timeline, live GitHub Activity Feed, and Animated Grid background.

### 📅 January 6, 2026
Scroll animations — progress indicator, parallax orbs, section reveals, unique hover effects per title, rainbow nav trail, and dynamic scrollbar.

### 📅 January 3, 2026
Gamification system with toggle panel (cursor trail, floating particles, card tilt, click ripples, animated grid, icon colors). All settings saved to localStorage. Also added interactive letter hover effects on hero name.

### 📅 December 2025
Certificate folder system with carousel, responsive year filtering, folder hover animations, and complete site redesign from Ver_7.

## Connect

- [LinkedIn](https://www.linkedin.com/in/jordan-alexis/)
- [GitHub](https://github.com/Jordan721)
- [Linktree](https://linktr.ee/Jordan_Alexis_)

Last updated: December 2, 2026
