/*
 * Lightweight Obsidian Modal replacements for browser `window.prompt()`,
 * which is unsupported in Electron.
 */

import { App, Modal } from "obsidian";
import { t } from "./i18n";

export interface TextPromptOptions {
	title: string;
	defaultValue?: string;
	placeholder?: string;
	confirmLabel?: string;
}

export class TextPromptModal extends Modal {
	private options: TextPromptOptions;
	private onSubmit: (value: string | null) => void;
	private resolved = false;

	constructor(
		app: App,
		options: TextPromptOptions,
		onSubmit: (value: string | null) => void,
	) {
		super(app);
		this.options = options;
		this.onSubmit = onSubmit;
	}

	onOpen(): void {
		this.modalEl.addClass("mermaid-flow-prompt-modal");
		this.titleEl.setText(this.options.title);

		const input = this.contentEl.createEl("input", {
			type: "text",
			cls: "mermaid-flow-input mermaid-flow-prompt-input",
			value: this.options.defaultValue ?? "",
			attr: this.options.placeholder
				? { placeholder: this.options.placeholder }
				: undefined,
		});

		const submit = () => {
			if (this.resolved) return;
			this.resolved = true;
			this.onSubmit(input.value);
			this.close();
		};

		input.addEventListener("keydown", (e) => {
			if (e.key === "Enter") {
				e.preventDefault();
				submit();
			}
		});

		const footer = this.contentEl.createDiv({ cls: "mermaid-flow-footer" });
		const cancel = footer.createEl("button", { text: t("Cancel") });
		cancel.addEventListener("click", () => this.close());
		const confirm = footer.createEl("button", {
			text: this.options.confirmLabel ?? t("Add"),
			cls: "mod-cta",
		});
		confirm.addEventListener("click", submit);

		input.focus();
		input.select();
	}

	onClose(): void {
		this.contentEl.empty();
		if (!this.resolved) {
			this.resolved = true;
			this.onSubmit(null);
		}
	}
}

export function promptText(
	app: App,
	options: TextPromptOptions,
): Promise<string | null> {
	return new Promise((resolve) => {
		new TextPromptModal(app, options, resolve).open();
	});
}
