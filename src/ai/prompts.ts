/*
 * Prompt construction and response post-processing for AI diagram generation.
 * Pure functions — no Obsidian imports — so everything here is unit-testable.
 */

export const SYSTEM_PROMPT =
	"You are a Mermaid flowchart generator. Respond with ONLY a Mermaid " +
	"flowchart definition - no prose, no explanation, no markdown fences. " +
	"The first line must be 'flowchart TB' (or LR/RL/BT as appropriate). " +
	"Use only flowchart syntax: nodes, edges, labels, subgraphs. " +
	"Keep node ids short (A, B, C...). Do not use click or callback directives.";

export function buildImagePrompt(userHint: string): string {
	const hint = userHint.trim();
	return (
		"Convert the diagram shown in the attached image into an equivalent " +
		"Mermaid flowchart. Reproduce every node, connection, label and " +
		"grouping you can see." + (hint ? `\n\nAdditional instructions: ${hint}` : "")
	);
}

export function buildTextPrompt(description: string): string {
	return `Create a Mermaid flowchart for the following description:\n\n${description.trim()}`;
}

export function buildImprovePrompt(code: string, instruction: string): string {
	const extra = instruction.trim();
	return (
		"Improve the Mermaid flowchart below: fix any syntax problems, make " +
		"labels clearer, and simplify the structure where possible. Preserve " +
		"the diagram's meaning and keep every line starting with %% exactly " +
		"as it is (they store editor metadata)." +
		(extra ? `\n\nAdditional instructions: ${extra}` : "") +
		`\n\n${code.trim()}`
	);
}

/** Strip YAML frontmatter and existing Mermaid fenced blocks from note text. */
export function prepareNoteExcerpt(markdown: string, maxChars = 6000): string {
	let text = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
	text = text.replace(/```mermaid\r?\n[\s\S]*?```/gi, "");
	text = text.trim();
	if (text.length > maxChars) {
		text = text.slice(0, maxChars).trim() + "\n…";
	}
	return text;
}

export function buildNotePrompt(
	noteTitle: string,
	content: string,
	instruction = "",
): string {
	const excerpt = prepareNoteExcerpt(content);
	const extra = instruction.trim();
	return (
		`Convert the following Obsidian note${noteTitle ? ` ("${noteTitle}")` : ""} ` +
		"into a clear, well-structured Mermaid flowchart capturing the key steps, " +
		"decisions, and relationships." +
		(extra ? `\n\nAdditional instructions: ${extra}` : "") +
		`\n\n${excerpt}`
	);
}

export function buildSelectionImprovePrompt(
	fullCode: string,
	targetIds: string[],
	instruction: string,
): string {
	const targets = targetIds.join(", ");
	const extra = instruction.trim();
	return (
		`Update ONLY the part of the Mermaid flowchart involving node(s)/subgraph(s): ${targets}. ` +
		"Keep all other nodes, edges, subgraphs, and every line starting with %% " +
		"intact unless connections to the updated nodes need adjustment." +
		(extra ? `\n\nRequested change: ${extra}` : "") +
		`\n\n${fullCode.trim()}`
	);
}

export function buildRepairPrompt(brokenCode: string, errorMessage: string): string {
	return (
		"Fix the syntax error in the Mermaid flowchart below so it parses cleanly. " +
		"Preserve all intended nodes, edges, labels, subgraphs, and any lines starting with %%. " +
		"Respond with ONLY the repaired Mermaid flowchart." +
		(errorMessage.trim() ? `\n\nParser error: ${errorMessage.trim()}` : "") +
		`\n\n${brokenCode.trim()}`
	);
}

const FENCE_OPEN_RE = /^\s*(`{3,}|~{3,})\s*(?:mermaid)?\s*$/i;
const FLOWCHART_START_RE = /^\s*(flowchart|graph)\s/i;

/**
 * Pull the Mermaid flowchart out of a raw model response: prefer fenced-block
 * content, else slice from the first flowchart/graph line; drop trailing
 * fences or commentary after the diagram.
 */
export function extractMermaid(raw: string): string {
	const lines = raw.split("\n");

	// Prefer a fenced block whose body contains a flowchart line.
	const openIdx = lines.findIndex((l) => FENCE_OPEN_RE.test(l));
	if (openIdx >= 0) {
		let closeIdx = lines.length;
		for (let i = openIdx + 1; i < lines.length; i++) {
			const line = lines[i] ?? "";
			if (/^\s*(`{3,}|~{3,})\s*$/.test(line)) { closeIdx = i; break; }
		}
		const body = lines.slice(openIdx + 1, closeIdx);
		if (body.some((l) => FLOWCHART_START_RE.test(l))) {
			return sliceFromFlowchart(body).join("\n").trim();
		}
	}

	return sliceFromFlowchart(lines).join("\n").trim();
}

/** From the first flowchart/graph line to the end, minus trailing fence lines. */
function sliceFromFlowchart(lines: string[]): string[] {
	const start = lines.findIndex((l) => FLOWCHART_START_RE.test(l));
	const sliced = start >= 0 ? lines.slice(start) : lines;
	// Cut at a trailing fence (model wrapped the diagram and kept talking).
	const fence = sliced.findIndex(
		(l, i) => i > 0 && /^\s*(`{3,}|~{3,})/.test(l),
	);
	return fence > 0 ? sliced.slice(0, fence) : sliced;
}
