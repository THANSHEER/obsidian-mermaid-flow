import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { App } from 'obsidian';
import { DEFAULT_SETTINGS, MermaidFlowSettingTab } from '../src/settings';
import { normalizePreference } from '../src/i18n';

describe('DEFAULT_SETTINGS', () => {
	it('has the documented defaults', () => {
		expect(DEFAULT_SETTINGS).toMatchObject({
			openMode: 'modal',
			defaultDirection: 'TB',
			defaultShape: 'rect',
			savePositions: true,
			autoSave: true,
			lastSeenVersion: null,
		});
	});

	it('ships AI defaults with all entry points enabled', () => {
		expect(DEFAULT_SETTINGS.ai).toMatchObject({
			enabled: true,
			provider: 'anthropic',
			showCommands: true,
			showToolbarButton: true,
			enableImageDrop: true,
		});
		expect(DEFAULT_SETTINGS.ai.openaiBaseUrl).toContain('https://');
	});

	it('merges loaded data over defaults like loadSettings does', () => {
		// mirrors `Object.assign({}, DEFAULT_SETTINGS, await this.loadData())`
		const loaded = { autoSave: false, defaultDirection: 'LR' as const };
		const merged = Object.assign({}, DEFAULT_SETTINGS, loaded);
		expect(merged.autoSave).toBe(false);
		expect(merged.defaultDirection).toBe('LR');
		expect(merged.openMode).toBe('modal'); // untouched default
		expect(merged.lastSeenVersion).toBeNull();
	});

	it('deep-merges a partial saved ai block without masking new keys', () => {
		// mirrors the second merge line in loadSettings
		const saved = { ai: { provider: 'gemini', geminiApiKey: 'k' } };
		const ai = Object.assign({}, DEFAULT_SETTINGS.ai, saved.ai);
		expect(ai.provider).toBe('gemini');
		expect(ai.geminiApiKey).toBe('k');
		expect(ai.anthropicModel).toBe(DEFAULT_SETTINGS.ai.anthropicModel); // untouched default
		expect(ai.showCommands).toBe(true);
	});

	it('preserves defaults when merging legacy ai keys and normalizes unknown languages', () => {
		const saved = {
			language: 'legacy-unknown-locale',
			ai: {
				provider: 'openai',
				cliPreset: 'claude',
				cliCustomTemplate: 'claude -p {prompt}',
				cliTimeoutSec: 30,
			},
		};
		const merged = Object.assign({}, DEFAULT_SETTINGS, saved);
		merged.ai = Object.assign({}, DEFAULT_SETTINGS.ai, saved.ai);
		merged.language = normalizePreference(merged.language);

		expect(merged.language).toBe('auto');
		expect(merged.ai.provider).toBe('openai');
		expect(merged.ai.anthropicModel).toBe(DEFAULT_SETTINGS.ai.anthropicModel);
		expect(merged.ai.showCommands).toBe(true);

		expect(normalizePreference('en')).toBe('en');
		expect(normalizePreference('zh-cn')).toBe('zh-cn');
		expect(normalizePreference('auto')).toBe('auto');
		expect(normalizePreference(null)).toBe('auto');
		expect(normalizePreference(undefined)).toBe('auto');
		expect(normalizePreference(123)).toBe('auto');
	});
});

describe('MermaidFlowSettingTab compatibility', () => {
	it('exposes both Obsidian < 1.13 display() fallback and >= 1.13 getSettingDefinitions()', () => {
		expect(typeof MermaidFlowSettingTab.prototype.display).toBe('function');
		expect(typeof MermaidFlowSettingTab.prototype.getSettingDefinitions).toBe('function');

		const tab = new MermaidFlowSettingTab(new App(), {} as never);
		const defs = tab.getSettingDefinitions();
		expect(Array.isArray(defs)).toBe(true);
		expect(defs.length).toBeGreaterThan(0);
	});
});

describe('CSS !important policy', () => {
	it.each(['styles.css', 'site/styles.css'])('%s contains zero !important declarations', (relPath) => {
		const fullPath = path.resolve(import.meta.dirname, '..', relPath);
		const css = fs.readFileSync(fullPath, 'utf8');
		expect(css).not.toMatch(/!important/i);
	});
});
