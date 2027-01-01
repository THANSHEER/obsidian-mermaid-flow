import { t } from "../i18n";
/*
 * Changelog modal displayed after a plugin update or opened via command/settings.
 */

import { App, Modal, setIcon } from "obsidian";
import type MermaidFlowPlugin from "../main";
import { noteflareLogoSvg, omnichatLogoSvg, renderAppLogo, renderSvgLogo } from "../logo";
import { openBuyMeACoffee } from "../buyMeACoffee";

export interface ChangelogItem {
	version: string;
	title: string;
	features?: string[];
	improvements?: string[];
	fixes?: string[];
	security?: string[];
}

interface CreatorPluginItem {
	name: string;
	desc: string;
	logoSvg: string;
	downloadUrl: string;
}

const CREATOR_PLUGINS: CreatorPluginItem[] = [
	{
		name: "NoteFlare",
		desc: "Publish your digital garden to Cloudflare or auto-backup your vault.",
		logoSvg: noteflareLogoSvg,
		downloadUrl: "https://github.com/THANSHEER/obsidian-noteflare/releases",
	},
	{
		name: "OmniChat",
		desc: "Embedded sidebar browser for ChatGPT, Claude, Gemini, DeepSeek & more.",
		logoSvg: omnichatLogoSvg,
		downloadUrl: "https://github.com/THANSHEER/obsidian-omnichat/releases",
	},
];

export const CHANGELOG_DATA: ChangelogItem[] = [
	{
		version: "1.13.1",
		title: "Electron modal prompts, Obsidian-native changelog UI & cleanup",
		fixes: [
			"Replaced unsupported window.prompt calls with native Obsidian modals across Sequence, Mindmap, ER, and Flowchart component editors.",
		],
		improvements: [
			"Redesigned the post-update changelog modal to match Obsidian's native UI with a persistent Buy me a coffee support banner.",
			"Removed all CSS !important rules and cleaned up provably dead/legacy code.",
		],
	},
	{
		version: "1.13.0",
		title: "AI note-to-diagram, syntax repair & tab save workflow",
		features: [
			"Tab editor Save & Close workflow with automatic pending-save flushing.",
			"Generate flowcharts directly from the active Markdown note or selection with AI.",
			"Expand or simplify selected nodes and subgraphs via the right-click AI menu, plus one-click Fix with AI in Code View.",
			"Auto-layout keyboard shortcut (Cmd/Ctrl+Shift+L).",
		],
	},
	{
		version: "1.12.1",
		title: "Buy Me a Coffee support, GitHub Issues & Pages",
		improvements: [
			"Support banner: replaced Ko-fi with a dedicated Buy Me a Coffee support card in the changelog modal and settings.",
			"Bug reporting & web changelog: replaced legacy external forms with a Report a bug command and GitHub Issues / GitHub Pages links.",
		],
	},
	{
		version: "1.12.0",
		title: "Optional fullscreen modal editor",
		features: [
			"Fullscreen toggle: added an Enter/Exit fullscreen button in the popup editor modal header (#44).",
			"Open in fullscreen setting: added a toggle in settings to launch the popup editor expanded by default (#44).",
		],
		improvements: [
			"Localization & tooling: added Simplified Chinese translations for fullscreen controls and updated project dependencies.",
		],
	},
	{
		version: "1.11.0",
		title: "Multi-language localization & Simplified Chinese support",
		features: [
			"Localization layer: added multi-language support with Simplified Chinese (zh-cn) translations across menus, toolbar, properties panel, modals, and settings (#42).",
			"Interface language setting: defaults to Follow Obsidian, with options to switch between English and 中文 in settings (#42).",
			"Markdown inline styling: added canvas rendering for **bold**, *italic*, ~~strike~~, and `code` alongside HTML rich-text tags (#43).",
		],
		improvements: [
			"Single-registry i18n architecture and automated translation coverage check for future language additions.",
		],
	},
	{
		version: "1.10.1",
		title: "Tablet toolbar icon restoration & responsive tablet UI optimizations",
		fixes: [
			"Tablet toolbar icons: restored missing button icons on tablets in horizontal, fullscreen, and portrait modes caused by Obsidian core tablet button padding (#39).",
			"Touch button protection: prevented shape palette grid buttons, property chips, and panel collapse toggles from ballooning on tablets (#39).",
		],
		improvements: [
			"Tablet responsive layout: fluid modal sizing and optimized toolbar wrapping for medium and portrait tablets (#39).",
		],
	},
	{
		version: "1.10.0",
		title: "Edge presets, classDef management, automatic subgraph grouping & marquee fix",
		features: [
			"Edge style presets: one-click semantic edge styling (Default, Dependency, Emphasis, Muted, Line) in the Properties Panel (#37).",
			"ClassDef management: safely delete custom classDef styles with automatic cleanup across nodes and subgraphs (#37).",
			"Automatic subgraph inheritance: quick-adding nodes ('Step after', 'Parallel sibling', 'Yes/No branch') within a subgraph automatically adds them to the parent subgraph (#37).",
			"Duplicate within subgraph: duplicating a node inside a subgraph retains its subgraph container membership (#37).",
			"Clarified quick actions: differentiated 'Step after' (sequential flow) vs 'Parallel sibling' (divergent branch) (#37).",
		],
		fixes: [
			"Marquee selection: restored drag-to-select marquee box functionality after pointerup (#37).",
		],
	},
	{
		version: "1.9.0",
		title: "Mobile touch gestures, multi-line labels & nested subgraphs",
		features: [
			"Mobile touch gestures: two-finger panning and pinch-to-zoom on touch screens (#36).",
			"Multi-line label editing: Shift+Enter in label textareas and centered SVG multi-line rendering (#36).",
			"Nested subgraph management: cycle-safe parent subgraph selector in properties panel (#36).",
			"Layout-independent keyboard shortcuts for international layouts (#36).",
		],
		improvements: [
			"IME composition safety for CJK text input (#36).",
			"Smoother mouse wheel zoom on desktop (#36).",
		],
	},
	{
		version: "1.8.1",
		title: "Semicolon & quote round-trip fixes, subgraph styling/direction & security hardening",
		fixes: [
			"Preserve quoted labels with semicolons: statements are no longer split on ';' inside quoted node labels, edge labels, or HTML entities like &nbsp; and &quot; (#26).",
			"Subgraph survival: subgraphs containing nodes with semicolons or HTML entities are no longer deleted on save (#26).",
			"Double-quote round-trip stability: labels containing double quotes no longer generate ghost nodes (e.g. hi['hi'], quot['quot']) on repeated saves (#26).",
			"Ghost-free subgraph styling: 'style <subgraphId>' now correctly styles the subgraph without creating a ghost node rectangle or stray position coordinates (#27).",
			"Subgraph layout direction retention: 'direction' statements inside subgraphs now remain inside the subgraph block instead of moving to the root diagram (#27).",
			"Subgraph class assignment: 'class <subgraphId> name' now assigns the class to the group without creating a ghost node.",
			"Subgraph comment & extras scoping: comments and unsupported lines inside a subgraph retain their enclosing scope on save.",
			"Arrow operator safety: labels containing '-->' or '---' are no longer misinterpreted as link operators.",
			"Inline label hyphens: labels with hyphens (e.g. 'A -- step-by-step --> B') parse correctly.",
		],
		security: [
			"External link navigation hardening: restricted node link external navigation to safe protocols (http, https, mailto) with 'noopener,noreferrer' attributes.",
		],
	},
	{
		version: "1.8.0",
		title: "Full-bleed canvas, full-width floating toolbar & auto-hide panel",
		features: [
			"Full-bleed canvas layout: continuous edge-to-edge grid background across all editor and modal views.",
			"Hidden visual scrollbars on the canvas with full mouse, trackpad, spacebar pan, and scroll-wheel navigation preserved.",
			"Full-width floating toolbar: natural multi-row flex-wrapping on narrower viewports.",
			"Overlap protection: dedicated reserved zone ensuring Save and Discard buttons never collide with toolbar items.",
			"Auto-hiding floating properties panel: automatically hides while dragging a node, group, edge, or resize handle for unobstructed positioning.",
		],
		improvements: [
			"Smooth fade animations for the floating properties panel.",
			"Enhanced pointer cancellation safety and state cleanup.",
		],
	},
	{
		version: "1.7.1",
		title: "Security and stability fixes",
		fixes: [
			"Native Ko-fi support button in settings complying with community plugin guidelines.",
			"Optimized error display in code view.",
		],
	},
	{
		version: "1.7.0",
		title: "Rich text rendering, floating properties panel & custom views",
		features: [
			"Setting to open the editor in a new workspace tab instead of vertical split.",
			"Rich text rendering for bold, italic, and colored text inside node labels.",
			"Floating properties panel mode for an expanded canvas workspace.",
			"Setting to collapse properties panel sections by default.",
			"Option to disable auto-resize for infinite canvas behavior.",
		],
	},
];

export class ChangelogModal extends Modal {
	private version: string;
	private previousVersion?: string;

	constructor(
		app: App,
		_plugin: MermaidFlowPlugin,
		version: string,
		previousVersion?: string,
	) {
		super(app);
		this.version = version;
		this.previousVersion = previousVersion;
	}

	onOpen(): void {
		this.modalEl.addClass("mermaid-flow-changelog-modal");
		const content = this.contentEl;
		content.empty();

		const header = content.createDiv({ cls: "mermaid-flow-modal-header mermaid-flow-changelog-header" });
		renderAppLogo(header, 48);

		const headerText = header.createDiv({ cls: "mermaid-flow-changelog-header-text" });
		headerText.createEl("h2", {
			cls: "mermaid-flow-modal-title",
			text: t("What's new in Mermaid Flow v{version}", { version: this.version }),
		});

		headerText.createEl("p", {
			cls: "mermaid-flow-modal-desc",
			text: this.previousVersion
				? t("Mermaid Flow updated from v{from} to v{to}. Here’s what changed:", { from: this.previousVersion, to: this.version })
				: t(`Here are the latest features, improvements, and fixes in Mermaid Flow:`),
		});

		const changelogBox = content.createDiv({ cls: "mermaid-flow-changelog-content" });

		// Show entries, prioritizing current version
		for (const item of CHANGELOG_DATA) {
			const isCurrent = item.version === this.version;
			const verBlock = changelogBox.createDiv({
				cls: isCurrent
					? "mermaid-flow-changelog-item is-current"
					: "mermaid-flow-changelog-item",
			});
			const verHeader = verBlock.createDiv({ cls: "mermaid-flow-changelog-version" });
			verHeader.createSpan({ cls: "mermaid-flow-changelog-tag", text: `v${item.version} — ${t(item.title)}` });
			if (isCurrent) {
				verHeader.createSpan({ cls: "mermaid-flow-changelog-badge", text: t("Current") });
			}

			if (item.features && item.features.length > 0) {
				verBlock.createEl("h4", { cls: "mermaid-flow-changelog-section-title", text: t("Features") });
				const ul = verBlock.createEl("ul", { cls: "mermaid-flow-changelog-list" });
				for (const f of item.features) {
					ul.createEl("li", { text: t(f) });
				}
			}

			if (item.improvements && item.improvements.length > 0) {
				verBlock.createEl("h4", { cls: "mermaid-flow-changelog-section-title", text: t("Improvements") });
				const ul = verBlock.createEl("ul", { cls: "mermaid-flow-changelog-list" });
				for (const imp of item.improvements) {
					ul.createEl("li", { text: t(imp) });
				}
			}

			if (item.fixes && item.fixes.length > 0) {
				verBlock.createEl("h4", { cls: "mermaid-flow-changelog-section-title", text: t("Fixes") });
				const ul = verBlock.createEl("ul", { cls: "mermaid-flow-changelog-list" });
				for (const fix of item.fixes) {
					ul.createEl("li", { text: t(fix) });
				}
			}

			if (item.security && item.security.length > 0) {
				verBlock.createEl("h4", { cls: "mermaid-flow-changelog-section-title", text: t("Security") });
				const ul = verBlock.createEl("ul", { cls: "mermaid-flow-changelog-list" });
				for (const s of item.security) {
					ul.createEl("li", { text: t(s) });
				}
			}
		}

		const supportBanner = content.createDiv({ cls: "mermaid-flow-support-banner" });
		const supportIcon = supportBanner.createSpan({ cls: "mermaid-flow-support-icon" });
		setIcon(supportIcon, "coffee");
		const supportCopy = supportBanner.createDiv({ cls: "mermaid-flow-support-copy" });
		supportCopy.createEl("strong", {
			cls: "mermaid-flow-support-title",
			text: t("Support Mermaid Flow"),
		});
		supportCopy.createSpan({
			cls: "mermaid-flow-support-desc",
			text: t("If Mermaid Flow saves you time, consider buying me a coffee to support ongoing development."),
		});
		const bmcBtn = supportBanner.createEl("button", {
			cls: "mod-cta mermaid-flow-bmc-btn",
			attr: { type: "button" },
		});
		const bmcIcon = bmcBtn.createSpan({ cls: "mermaid-flow-bmc-icon" });
		setIcon(bmcIcon, "coffee");
		bmcBtn.createSpan({ text: t("Buy me a coffee") });
		bmcBtn.addEventListener("click", () => {
			openBuyMeACoffee();
		});

		const otherPlugins = content.createDiv({ cls: "mermaid-flow-other-plugins" });
		otherPlugins.createDiv({
			cls: "mermaid-flow-other-plugins-title",
			text: t("More plugins by the creator"),
		});
		const pluginsGrid = otherPlugins.createDiv({ cls: "mermaid-flow-other-plugins-grid" });
		for (const item of CREATOR_PLUGINS) {
			const card = pluginsGrid.createEl("button", {
				cls: "mermaid-flow-other-plugin-card",
				attr: {
					type: "button",
					"aria-label": t("Download {name}", { name: item.name }),
				},
			});
			renderSvgLogo(card, item.logoSvg, 38, "mermaid-flow-other-plugin-icon");
			const info = card.createDiv({ cls: "mermaid-flow-other-plugin-info" });
			info.createEl("strong", { cls: "mermaid-flow-other-plugin-name", text: item.name });
			info.createSpan({ cls: "mermaid-flow-other-plugin-desc", text: t(item.desc) });
			card.createSpan({ cls: "mermaid-flow-other-plugin-action", text: "↗" });
			card.addEventListener("click", () => {
				activeWindow.open(item.downloadUrl, "_blank");
			});
		}

		const footer = content.createDiv({ cls: "mermaid-flow-modal-footer mermaid-flow-changelog-footer" });

		const footerLinks = footer.createDiv({ cls: "mermaid-flow-modal-footer-links" });

		const bugBtn = footerLinks.createEl("button", {
			text: t("Report a bug"),
		});
		bugBtn.addEventListener("click", () => {
			activeWindow.open("https://github.com/THANSHEER/obsidian-mermaid-flow/issues/new", "_blank");
		});

		const webChangelogBtn = footerLinks.createEl("button", {
			text: t("Full changelog"),
		});
		webChangelogBtn.addEventListener("click", () => {
			activeWindow.open("https://thansheer.github.io/obsidian-mermaid-flow/changelog.html", "_blank");
		});

		const githubBtn = footerLinks.createEl("button", {
			text: t("View on GitHub"),
		});
		githubBtn.addEventListener("click", () => {
			activeWindow.open("https://github.com/THANSHEER/obsidian-mermaid-flow/releases", "_blank");
		});

		const closeBtn = footer.createEl("button", {
			cls: "mod-cta",
			text: t("Got it"),
		});
		closeBtn.addEventListener("click", () => {
			this.close();
		});
	}

	onClose(): void {
		this.contentEl.empty();
	}
}
