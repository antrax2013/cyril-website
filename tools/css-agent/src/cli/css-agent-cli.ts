import { parseArgs } from 'node:util';
import { findReviewableUnreferencedCssSelectors } from '../analysis/css-usage-analyzer';
import type { SelectorAnalysis } from '../analysis/selector-analysis';

export interface CssAgentCliOutput {
	reviewableUnreferencedSelectors: SelectorAnalysis[];
}

export interface CssAgentCliOutput {
	reviewableUnreferencedSelectors: SelectorAnalysis[];
}

export async function executeCssAgentCli(
	args: readonly string[],
): Promise<string> {
	const { values } = parseArgs({
		args: [...args],
		options: {
			'scss-directory': {
				type: 'string',
			},
			'html-directory': {
				type: 'string',
			},
		},
		strict: true,
	});

	const scssDirectory: string | undefined = values['scss-directory'];
	const htmlDirectory: string | undefined = values['html-directory'];

	if (scssDirectory === undefined) {
		throw new Error('Missing --scss-directory option');
	}

	if (htmlDirectory === undefined) {
		throw new Error('Missing --html-directory option');
	}

	const selectors: SelectorAnalysis[] =
		await findReviewableUnreferencedCssSelectors(scssDirectory, htmlDirectory);

	const output: CssAgentCliOutput = {
		reviewableUnreferencedSelectors: selectors,
	};

	return JSON.stringify(output);
}
