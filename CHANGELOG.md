# Changelog

All notable changes to Mermaid Flow are documented here.

## [1.13.1] - 2027-01-01

### Fixes
- **Electron Modal Prompts**: Replaced all `window.prompt` calls (which are unsupported in Electron) in the Sequence, Mindmap, ER, and Flowchart Component Library editors with native Obsidian `Modal` dialogs (`TextPromptModal` and `SequenceMessageModal`)

### Improvements
- **Obsidian-Native Post-Update Changelog UI**: Redesigned the post-update changelog modal with Obsidian theme tokens, a scrollable changelog region, and a persistent **Buy me a coffee** support banner and button
- **CSS & Dead Code Cleanup**: Removed all `!important` declarations from `styles.css` using proper selector specificity, and removed provably unused dead/legacy code and orphaned i18n entries while preserving active backward compatibility

---

## [1.13.0] - 2026-12-11

### Features
- **Tab Editor Save & Close Workflow**: Replaced `Save to note` in the tab view with **`Save & Close`** when auto-save is enabled (flushing any pending auto-save timer before closing), and **`Save`** + **`Save & Close`** when auto-save is disabled
- **Note-to-Diagram AI Generation**: Added **`From active note…`** inside the AI assist menu to generate flowcharts directly from the active Markdown note or text selection
- **Selection-Scoped AI Actions**: Added **`Expand with AI…`** and **`Simplify with AI`** to the right-click context menu for nodes and subgraphs when AI is configured
- **AI Syntax Auto-Repair**: Added a contextual **`Fix with AI`** button inside the Code View syntax error banner to repair broken Mermaid syntax in one click
- **Auto-Layout Shortcut**: Added `Cmd/Ctrl+Shift+L` keyboard shortcut to tidy diagram layout without adding extra toolbar icons

### Maintenance
- **Localization & Tests**: Added Simplified Chinese (`zh-cn`) translations for all new UI strings and unit tests for the new AI prompt builders and tasks

---

## [1.12.1] - 2026-12-09

### Improvements
- **Buy Me a Coffee Support**: Replaced Ko-fi funding links and badges with Buy Me a Coffee (`thanshi26`), and added a dedicated Buy Me a Coffee support banner in the post-update changelog modal
- **GitHub Issues & Pages Links**: Removed legacy `geekstash.dev` feedback/uninstall commands, added a `Report a bug` command and settings link pointing to GitHub Issues, and linked the GitHub Pages changelog website
- **GitHub Pages Site & Workflow**: Added `site/` static pages (`index.html`, `changelog.html`, `privacy.html`, `sitemap.html`, `sitemap.xml`) with `.github/workflows/pages.yml` for automated deployment

### Maintenance
- **Dependencies**: Updated semver-compatible packages (`@dagrejs/dagre`, `@types/node`, `@typescript-eslint/*`, `esbuild`, `tslib`, `typescript-eslint`)

---

## [1.12.0] - 2026-12-07

### Features
- **Optional Fullscreen Modal Editor**: Added a fullscreen toggle button (`Enter fullscreen` / `Exit fullscreen`) to the popup editor modal header, expanding the editor to near-full viewport size (`96vw × 94vh`) for large monitors (#44)
- **Open Popup Editor in Fullscreen Setting**: Added an optional toggle in plugin settings (`Open popup editor in fullscreen`) to launch the modal editor expanded by default (#44)

### Maintenance
- **Localization**: Added Simplified Chinese (`zh-cn`) translations for the new fullscreen modal setting and toggle controls
- **Dependencies & Tooling**: Aligned ESLint (`^9.39.0`) and Obsidian devDependencies (`~1.12.3`), added `minimatch` / `moment` overrides to resolve npm audit warnings, and approved `esbuild` / `fsevents` install scripts

---

## [1.11.0] - 2026-11-25

### Features
- **Localization & Simplified Chinese Support**: Added a full i18n localization layer (`src/i18n/`) with Simplified Chinese (`zh-cn`) translations covering menus, toolbar, properties panel, modals, settings, and alt-diagram editors (#40, #42)
- **Language Setting**: Added an Interface Language setting (`Follow Obsidian` by default, or force `English` / `中文`), using Obsidian's `getLanguage()` with automatic fallback to English (#42)
- **Markdown Inline Styling**: Added canvas rendering support for Markdown inline formatting (`**bold**`, `*italic*`, `***bold italic***`, `~~strike~~`, `` `code` ``, and Mermaid `` `...` `` markdown strings) alongside existing HTML rich-text tags without altering Mermaid output (#43)

### Improvements
- **Single-Registry Locale Architecture**: Consolidated locale metadata, alias matching, TypeScript types, and settings dropdown generation into `src/i18n/locales/index.ts` so new languages only require one dictionary file and one registry entry
- **Post-Update Popup & Creator Plugins**: Updated `ChangelogModal` to load real SVG icons from `assets/logo/` and showcase NoteFlare and OmniChat with direct release download links
- **i18n Coverage Tooling & Audit**: Added `npm run i18n:check` (`scripts/i18n-check.mjs`) and JSDOM UI rendering tests (`tests/i18n.test.ts`) to catch untranslated UI strings across all registered locales (#42)

---

## [1.10.1] - 2026-11-04

### Fixes
- **Tablet Toolbar Icon Restoration**: Fixed an issue where toolbar icons disappeared in horizontal and fullscreen tablet modes due to Obsidian's `.is-tablet button:not(.clickable-icon)` padding override squashing fixed-width buttons and collapsing SVG widths (#39)
- **Tablet Button & Shape Palette Protection**: Locked exact padding and minimum dimensions on icon buttons, shape palette items, properties panel collapse controls, and style chips to prevent layout blowout on tablets and touch devices (#39)

### Improvements
- **Responsive Tablet Modal Geometry**: Added dedicated tablet media queries (769px–1024px) providing fluid modal sizing (`95vw` / `92vh`) and reduced docked actions padding (`150px`) to prevent unnecessary toolbar wrapping and eliminate dead zones on tablets (#39)

---

## [1.10.0] - 2026-09-26

### Features
- **Edge Style Presets**: Added one-click semantic edge style presets (*Default*, *Dependency*, *Emphasis*, *Muted*, *Line*) in the Properties Panel for instant edge customization (#37)
- **ClassDef Management & Deletion**: Added a dedicated delete action in the Properties Panel under the Classes section to safely remove obsolete, unused, or mistyped `classDef` styles, automatically cleaning up references across all nodes and subgraphs (#37)
- **Automatic Subgraph Group Inheritance**: Creating connected nodes via quick actions ("Step after", "Parallel sibling", "Yes/No branch") from a node within a subgraph now automatically enrolls the new child/step block into the parent subgraph (#37)
- **Node Duplication Subgraph Preservation**: Duplicating a node located within a subgraph automatically retains its subgraph membership (#37)
- **Action Clarification ("Step" vs. "Parallel Sibling")**: Clarified and differentiated quick-action workflows — "Step after" creates a sequential downstream element along the flow direction, while "Parallel sibling" creates a parallel branch stemming from the same parent input with perpendicular offset (#37)

### Fixes
- **Marquee (Drag-to-Select) Selection Restoration**: Resolved a regression introduced in v1.9.0 where releasing the mouse after dragging a selection box prematurely cleared the rubber-band state before computing intersecting nodes (#37)
- **Pointer Event Cleanup**: Eliminated redundant pointer-tracking cleanup handlers on canvas pointer cancellation

---

## [1.9.0] - 2026-09-18

### Features
- **Mobile Touch Gestures**: Added support for two-finger panning and pinch-to-zoom on touch screens and mobile devices with dedicated capture-phase pointer management (#36)
- **Multi-Line Label Editing**: Properties panel label fields upgraded to auto-expanding textareas with `Shift+Enter` support for inserting newlines, accompanied by SVG multi-line edge label rendering with centered `<tspan>` layout (#36)
- **Nested Subgraph Management**: Added a parent subgraph dropdown selector in the properties panel with cycle-safe hierarchy validation (`canBeParentOf`) (#36)
- **Layout-Independent Shortcuts**: Undo/Redo shortcuts now work reliably across international keyboard layouts (including Cyrillic) while strictly preserving standard shortcuts on French AZERTY (<kbd>Cmd</kbd>+<kbd>W</kbd>) and German QWERTZ (#36)

### Improvements
- **IME Input Stability**: Plain <kbd>Enter</kbd> commits in textareas now respect active IME composition (`e.isComposing`), preventing premature submission while typing in Chinese, Japanese, or Korean (#36)
- **Multi-Touch Drag Isolation**: Node dragging is strictly isolated to the initiating pointer ID, preventing dragged nodes from teleporting or dropping when secondary touches occur (#36)
- **Smoother Desktop Wheel Zoom**: Adjusted mouse wheel zoom sensitivity (from 1.1x to 1.05x) for smoother desktop canvas zooming (#36)

---

## [1.8.2] - 2026-09-02

### Fixes
- Preserved YAML frontmatter: Mermaid v10.5+ YAML frontmatter (`---` ... `---`) is retained verbatim at the top of the block with indentation preserved, preventing frontmatter relocation to the diagram bottom and diagram rendering failure (#29)
- Ghost-free subgraph edge targeting: linking an edge to or from a subgraph (`B --> SubgraphId`) no longer creates a ghost node with the subgraph's ID (#30)
- Unknown ID directive preservation: `style` and `class` directives targeting unknown or deleted IDs are preserved in extras without minting ghost geometry (#31)
- Preserved out-of-range linkStyle: `linkStyle` directives with non-existent or out-of-range indices are retained in extras rather than silently discarded (#32)
- Preserved comments, accTitle, and accDescr: comments now keep their contextual placement above the statements (edges, nodes, subgraphs) they annotate instead of collapsing to the bottom, and accessibility metadata (`accTitle` / `accDescr`) is recognized natively without false-positive parse warnings (#33)

---

## [1.8.1] - 2026-08-27

### Fixes
- Preserved quoted labels containing semicolons: statements are no longer split on ';' inside quoted node labels, edge labels, or HTML entities like `&nbsp;` and `&quot;`, preventing label truncation and diagram corruption (#26)
- Subgraph preservation: subgraphs containing nodes with semicolons or HTML entities are no longer deleted on save (#26)
- Double-quote round-trip stability: labels containing double quotes now round-trip cleanly without minting ghost nodes (`hi["hi"]`, `quot["quot"]`) on repeated save/open cycles (#26)
- Ghost-free subgraph styling: `style <subgraphId>` now styles the subgraph group directly without creating a stray node rectangle or extra position coordinates (#27)
- Subgraph layout direction scoping: `direction` statements inside subgraphs now remain inside the subgraph block instead of moving to the root diagram (#27)
- Subgraph classDef assignment: `class <subgraphId> name` now applies the classDef to the group container without minting a ghost node
- Subgraph comment and extras scoping: comments (`%%`) and unsupported syntax inside subgraphs retain their enclosing scope on save
- Arrow operator safety: labels containing `-->`, `---`, or `==>` (e.g. `A["Step 1 --> Step 2"]`) are no longer misinterpreted as link operators
- Inline label hyphens: inline edge labels containing hyphens (e.g. `A -- step-by-step --> B`) now parse correctly

### Improvements
- External link navigation hardening: restricted node link external navigation to safe protocols (`http:`, `https:`, `mailto:`) with `noopener,noreferrer` attributes, preventing navigation to untrusted URI schemes

---

## [1.8.0] - 2026-08-21

### Features
- Full-bleed canvas layout: the diagram canvas now extends edge-to-edge across editor and modal views with a continuous grid background, removing bounding borders, radius, and margins (#21)
- Hidden visual scrollbars on the canvas while preserving full mouse, trackpad gesture, spacebar pan, and scroll-wheel navigation (#21)
- Full-width floating toolbar: the floating toolbar now spans the full width of the editor with natural multi-line flex-wrapping on narrower viewports (#22)
- Overlap prevention for floating actions: reserved space ensures the pinned Save and Discard buttons never collide with toolbar tool items (#22)
- Auto-hiding floating properties panel: the properties panel automatically hides while dragging a node, group, edge, or resize handle, restoring full canvas visibility during positioning (#23)

---

## [1.7.1] - 2026-08-19

### Fixes
- Removed dynamic script injection for the Ko-fi support widget to comply with Obsidian community plugin security policies; support button is now rendered natively in settings.
- Replaced `createEl` usage with Obsidian `createSpan` helper in code view error display.

---

## [1.7.0] - 2026-08-16

### Features
- Setting to open the embedded editor pane as its own tab instead of always splitting the pane vertically (#12)
- Rich text rendering on the canvas: `<b>`/`<strong>`, `<i>`/`<em>`, and `<font color>` tags in node and edge labels now render as styled text instead of raw tags, matching how Obsidian's built-in Mermaid renderer already displays them (#14)
- Setting to disable canvas auto-resize, so panning or dragging a node near the edge no longer shrinks the whole diagram to fit (#15)
- Floating properties panel option, replacing the fixed sidebar so the canvas can use the full width when nothing is selected (#16)
- Setting to collapse properties-panel sections by default (#13)
- "View release notes" button in settings, linking straight to the GitHub Releases page

### Improvements
- Removed the in-app feedback pop-up shown on install/uninstall/update; feedback, feature requests, and uninstall surveys are now only reachable via the existing command palette entries that open the web forms directly
- Plugin no longer submits anything to a backend on version change — it just records the version silently

### Security
- Rich text label parsing (#14) never uses `innerHTML` — `<b>`/`<i>`/`<font>` tags are tokenized and only their text content is written back via `textContent`, so a crafted label can't inject arbitrary markup into the DOM

---

## [1.6.0] - 2026-08-16

### Features
- Feedback prompts on install, uninstall, and version updates, using an in-app dialog (star rating, optional message, optional email) that submits to a small backend service
- Command palette commands to open the web-based feedback, feature-request, and uninstall-survey forms directly: "Send feedback", "Request a feature", "Send uninstall feedback"
- Ko-fi support widget in settings, with a fallback button if the embedded widget script fails to load (offline, mobile, or CSP restrictions)

---

## [1.5.0] - 2026-08-04

Version/tag housekeeping only — no functional changes from 1.4.5.

---

## [1.4.5] - 2026-08-04

### Features
- Visual editors for sequence diagrams, mindmaps, and entity-relationship (ER) diagrams — the visual editor previously only supported flowcharts
- Component library: save reusable diagram snippets and insert them into any diagram
- Nested subgraphs: a subgraph can now contain other subgraphs, and the nesting survives editing and Mermaid round-trips
- Plugin is no longer marked desktop-only

### Improvements
- Collapsible sections in the properties panel and settings
- Configurable default node shape
- Documentation refresh: updated roadmap, PRD, and architecture docs; archived stale UI/UX audit notes

---

## [1.4.4] - 2026-06-27

### Improvements
- CI now automatically publishes a GitHub Release with build assets (`main.js`, `manifest.json`, `styles.css`) whenever the plugin version is bumped, replacing a manual release step

No user-facing plugin changes.

---

## [1.4.3] - 2026-06-27

### Features
- Click-to-navigate node links: clicking a node with a Mermaid `click` link in Reading mode or Live Preview jumps straight to its target note or URL, using the plugin's own click handling instead of Mermaid's native binding (which Obsidian's security settings can strip, and which can't resolve `[[wiki links]]` anyway)

---

## [1.4.2] - 2026-06-21

### Features
- Double-click a node or edge label to edit it directly on the canvas
- Drag an edge's endpoint to reconnect it to a different node
- Resize handles for subgraph groups
- Alignment guide lines while dragging nodes

### Fixes
- Fixed another canvas rendering "blackout" case, on top of the fix shipped in 1.4.1

---

## [1.4.1] - 2026-06-20

### Improvements
- Consolidated duplicate parsing logic (style-property parsing, closing-fence regex matching) into single shared helpers
- Removed ~90 lines of dead export code left over from before the dedicated export manager

### Fixes
- Fixed nodes rendering as solid black boxes with invisible text: when the canvas couldn't resolve a CSS color variable, it wrote the unresolved `var(...)` token straight into the SVG, which silently fell back to black. Color resolution now always falls back to a concrete color instead.

---

## [1.4.0] - 2026-06-13

### Features
- AI-assisted diagram generation and editing: describe a diagram in plain text and generate or improve it via OpenAI, Gemini, or Anthropic, or via a desktop CLI tool — configurable provider, model, and prompt template, with entry points in both the command palette and the editor toolbar
- Generate a diagram from an image dropped or pasted onto the canvas
- Custom theme color palette, applied to canvas rendering

### Improvements
- More accurate node sizing via a dedicated text-measurement helper
- Substantially expanded automated test coverage (AI providers, canvas, diagram types, layout, theme palette)

---

## [1.3.1] - 2026-06-06

### Improvements
- Stricter linting and build attestation enforced in CI

### Fixes
- Replaced bare `document`/`window` references with `activeDocument`/`activeWindow` throughout, fixing behavior when the editor is opened in a popout window

---

## [1.3.0] - 2026-06-05

### Features
- Insert-from-template picker with built-in starter diagrams
- Export diagrams to PNG or SVG (to the vault), plus copy-to-clipboard
- Alignment and distribution tools for selected nodes (align left/right/top/bottom/center, distribute horizontally/vertically)
- Dedicated properties panel for editing node, edge, and group details
- Toolbar rebuilt as its own module with a drag-to-canvas shape palette

### Improvements
- Editor UI code substantially reorganized into dedicated modules (toolbar, properties panel, export, alignment, templates) instead of one large file

---

## [1.2.0] - 2026-06-03

### Improvements
- Multi-line labels are collapsed to a single line on serialize, preventing a label from breaking its node's Mermaid statement
- Added a full unit test suite (parser, serializer, model, canvas, settings)

### Security
- Node, edge, and subgraph IDs are sanitized (restricted to alphanumeric/underscore) before being written to Mermaid text — defense-in-depth against a malformed ID injecting extra Mermaid syntax into the generated diagram

### Fixes
- Removed `!important` from CSS rules in favor of proper specificity, and scoped focus-visible styles to the plugin's own elements instead of overriding global `button:focus`/`input:focus`/etc. — both required for Obsidian's community plugin listing

---

## [1.1.2] - 2026-06-03

### Improvements
- Multi-line labels are collapsed to a single line on serialize, preventing a label from breaking its node's Mermaid statement
- Added a full unit test suite (parser, serializer, model, canvas, settings)

### Security
- Node, edge, and subgraph IDs are sanitized (restricted to alphanumeric/underscore) before being written to Mermaid text — defense-in-depth against a malformed ID injecting extra Mermaid syntax into the generated diagram

### Fixes
- Removed `!important` from CSS rules in favor of proper specificity, and scoped focus-visible styles to the plugin's own elements instead of overriding global `button:focus`/`input:focus`/etc. — both required for Obsidian's community plugin listing

---

## [1.1.0] - 2026-05-27

### Improvements
- Added CI, CodeQL security scanning, and an automated release workflow
- Added an AI prompt template setting in settings, ahead of the AI generation feature that shipped in 1.4.0

---

## [1.0.0] - 2026-05-27

### Features
- Initial release: visual editor for Mermaid flowcharts — add nodes, draw connections, and arrange layout by dragging, no Mermaid syntax required
- Two-way sync between the visual canvas and Mermaid text, so hand-written Mermaid and the visual editor stay consistent
- Editor available as a modal or a dedicated pane
- Works directly in Reading mode and Live Preview
