import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { join, posix } from 'node:path';
import { findScssFiles } from '../../src/scss/scss-file-finder';
import { SelectorCandidate } from '../../src/analysis/selector-analysis';
import { extractSelectorCandidatesFromScssDirectory } from '../../src/scss/scss-directory-selector-extractor';
import { getWorkspaceDirectory } from '../config';

describe('findScssFiles', () => {
	const workspaceDirectory: string = join(
		getWorkspaceDirectory(),
		'scss-file-finder',
	);

	it('finds SCSS files recursively', async () => {
		// When
		const scssFiles: string[] = await findScssFiles(workspaceDirectory);

		// Then
		expect(scssFiles).toEqual([
			posix.join('nested', 'component.scss'),
			'styles.scss',
		]);
	});

	it('extracts selector candidates from SCSS files found recursively', async () => {
		// When
		const candidates: SelectorCandidate[] =
			await extractSelectorCandidatesFromScssDirectory(workspaceDirectory);

		// Then
		expect(candidates).toEqual([
			{
				selector: '.any-selector',
				source: {
					file: posix.join('nested', 'component.scss'),
					line: 1,
				},
			},
			{
				selector: '.any-selector',
				source: {
					file: 'styles.scss',
					line: 1,
				},
			},
		]);
	});
});
