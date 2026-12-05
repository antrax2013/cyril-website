import { parseArgs } from 'node:util';
import { findReviewableUnreferencedCssSelectors } from '../analysis/css-usage-analyzer';
import type { SelectorAnalysis } from '../analysis/selector-analysis';
import { join } from 'node:path';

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
			'project-directory': {
				type: 'string',
			},
		},
		strict: true,
	});

	const projectDirectory: string | undefined = values['project-directory'];

	const scssDirectory: string | undefined =
		values['scss-directory'] ??
		(projectDirectory === undefined
			? undefined
			: join(projectDirectory, 'src', 'scss'));

	const htmlDirectory: string | undefined =
		values['html-directory'] ??
		(projectDirectory === undefined
			? undefined
			: join(projectDirectory, 'build'));

	if (scssDirectory === undefined) {
		throw new Error('Provide --scss-directory or --project-directory');
	}

	if (htmlDirectory === undefined) {
		throw new Error('Provide --html-directory or --project-directory');
	}

	const selectors: SelectorAnalysis[] =
		await findReviewableUnreferencedCssSelectors(scssDirectory, htmlDirectory);

	const output: CssAgentCliOutput = {
		reviewableUnreferencedSelectors: selectors,
	};

	return JSON.stringify(output);
}
