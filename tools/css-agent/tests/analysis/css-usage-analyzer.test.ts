import { describe, expect, it } from 'vitest';
import {
	analyzeCssUsage,
	findReviewableUnreferencedCssSelectors,
} from '../../src/analysis/css-usage-analyzer';
import { SelectorAnalysis } from '../../src/analysis/selector-analysis';
import { getWorkspaceDirectory } from '../config';
import { join } from 'node:path';

describe('analyzeCssUsage', () => {
	const workspaceDirectory: string = getWorkspaceDirectory();

	const cssUsageAnalyzerDirectory: string = join(
		workspaceDirectory,
		'css-usage-analyzer',
	);

	const unreferencedCssSelectorFinder: string = join(
		workspaceDirectory,
		'unreferenced-css-selector-finder',
	);

	it('analyzes SCSS selectors against rendered HTML pages', async () => {
		// Given
		const scssDirectory: string = join(cssUsageAnalyzerDirectory, 'scss');
		const htmlDirectory: string = join(cssUsageAnalyzerDirectory, 'html');

		// When
		const analyses: SelectorAnalysis[] = await analyzeCssUsage(
			scssDirectory,
			htmlDirectory,
		);

		// Then
		expect(analyses).toEqual([
			{
				selector: '.article p',
				source: {
					file: 'styles.scss',
					line: 1,
				},
				usage: 'observed',
				protection: 'reviewable',
				protectionReasons: [],
				evidence: [
					{
						type: 'dom-match',
						page: '/article',
					},
				],
			},
		]);
	});

	it('returns only reviewable selectors without usage evidence', async () => {
		// Given
		const scssDirectory: string = join(unreferencedCssSelectorFinder, 'scss');
		const htmlDirectory: string = join(unreferencedCssSelectorFinder, 'html');

		// When
		const analyses: SelectorAnalysis[] =
			await findReviewableUnreferencedCssSelectors(
				scssDirectory,
				htmlDirectory,
			);

		// Then
		expect(analyses).toEqual([
			{
				selector: '.unused',
				source: {
					file: 'styles.scss',
					line: 4,
				},
				usage: 'unreferenced',
				protection: 'reviewable',
				protectionReasons: [],
				evidence: [],
			},
		]);
	});
});
