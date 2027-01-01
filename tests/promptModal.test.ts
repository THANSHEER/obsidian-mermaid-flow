// @vitest-environment jsdom
import { describe, it, expect, vi, beforeAll } from "vitest";
import { App } from "obsidian";
import { TextPromptModal } from "../src/promptModal";
import { SequenceMessageModal } from "../src/altDiagrams/editor";
import { ChangelogModal } from "../src/feedback/changelogModal";
import type MermaidFlowPlugin from "../src/main";

beforeAll(() => {
	const proto = HTMLElement.prototype as HTMLElement & Record<string, unknown>;
	if (!proto.setText) {
		proto.setText = function (this: HTMLElement, text: string) {
			this.textContent = text;
			return this;
		};
	}
	const origCreateEl = proto.createEl as (
		tag: string,
		o?: { cls?: string; text?: string; attr?: Record<string, string>; type?: string; value?: string },
	) => HTMLElement;
	proto.createEl = function (
		this: HTMLElement,
		tag: string,
		o?: { cls?: string; text?: string; attr?: Record<string, string>; type?: string; value?: string },
	) {
		const el = origCreateEl.call(this, tag, o);
		if (o?.type && "type" in el) (el as HTMLInputElement).type = o.type;
		if (o?.value !== undefined && "value" in el) (el as HTMLInputElement).value = o.value;
		return el;
	};
});

describe("TextPromptModal", () => {
	it("submits default or edited value on confirm click", () => {
		const onSubmit = vi.fn();
		const modal = new TextPromptModal(
			new App(),
			{ title: "Participant id", defaultValue: "P1", confirmLabel: "Add" },
			onSubmit,
		);
		modal.open();

		const input = modal.contentEl!.querySelector("input") as HTMLInputElement;
		expect(input.value).toBe("P1");

		input.value = "Alice";
		const confirmBtn = modal.contentEl!.querySelector("button.mod-cta") as HTMLButtonElement;
		confirmBtn.click();

		expect(onSubmit).toHaveBeenCalledTimes(1);
		expect(onSubmit).toHaveBeenCalledWith("Alice");
	});

	it("submits on Enter key", () => {
		const onSubmit = vi.fn();
		const modal = new TextPromptModal(
			new App(),
			{ title: "Node label", defaultValue: "Idea" },
			onSubmit,
		);
		modal.open();

		const input = modal.contentEl!.querySelector("input") as HTMLInputElement;
		input.value = "Branch";
		input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));

		expect(onSubmit).toHaveBeenCalledTimes(1);
		expect(onSubmit).toHaveBeenCalledWith("Branch");
	});

	it("resolves with null when cancelled or closed", () => {
		const onSubmit = vi.fn();
		const modal = new TextPromptModal(
			new App(),
			{ title: "Entity name", defaultValue: "Entity1" },
			onSubmit,
		);
		modal.open();

		const cancelBtn = modal.contentEl!.querySelector("button:not(.mod-cta)") as HTMLButtonElement;
		cancelBtn.click();

		expect(onSubmit).toHaveBeenCalledTimes(1);
		expect(onSubmit).toHaveBeenCalledWith(null);
	});
});

describe("SequenceMessageModal", () => {
	it("defaults from/to to first two participants and submits selected values", () => {
		const onSubmit = vi.fn();
		const modal = new SequenceMessageModal(
			new App(),
			[{ id: "Alice" }, { id: "Bob" }, { id: "Carol" }],
			onSubmit,
		);
		modal.open();

		const selects = modal.contentEl!.querySelectorAll("select");
		expect(selects).toHaveLength(3);
		const [fromSel, toSel, arrowSel] = selects as unknown as [
			HTMLSelectElement,
			HTMLSelectElement,
			HTMLSelectElement,
		];
		expect(fromSel.value).toBe("Alice");
		expect(toSel.value).toBe("Bob");
		expect(arrowSel.value).toBe("->>");

		fromSel.value = "Bob";
		toSel.value = "Carol";
		arrowSel.value = "-->>";

		const input = modal.contentEl!.querySelector("input") as HTMLInputElement;
		input.value = "Hello Carol";

		const addBtn = modal.contentEl!.querySelector("button.mod-cta") as HTMLButtonElement;
		addBtn.click();

		expect(onSubmit).toHaveBeenCalledTimes(1);
		expect(onSubmit).toHaveBeenCalledWith({
			from: "Bob",
			to: "Carol",
			arrow: "-->>",
			text: "Hello Carol",
		});
	});
});

describe("ChangelogModal UI smoke test", () => {
	it("renders Obsidian-native header, current version badge, and Buy me a coffee button", () => {
		const modal = new ChangelogModal(
			new App(),
			{} as MermaidFlowPlugin,
			"1.13.1",
			"1.13.0",
		);
		modal.open();

		expect(modal.modalEl?.classList.contains("mermaid-flow-changelog-modal")).toBe(true);
		expect(modal.contentEl?.querySelector(".mermaid-flow-changelog-header")).not.toBeNull();
		expect(modal.contentEl?.querySelector(".mermaid-flow-changelog-item.is-current")).not.toBeNull();
		expect(modal.contentEl?.querySelector(".mermaid-flow-support-banner")).not.toBeNull();
		const bmcBtn = modal.contentEl?.querySelector(".mermaid-flow-bmc-btn") as HTMLButtonElement | null;
		expect(bmcBtn).not.toBeNull();
		expect(bmcBtn?.textContent).toContain("Buy me a coffee");
	});
});
