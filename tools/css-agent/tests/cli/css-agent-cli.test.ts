import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getWorkspaceDirectory } from '../config';
import {
	CssAgentCliOutput,
	executeCssAgentCli,
} from '../../src/cli/css-agent-cli';

describe('executeCssAgentCli', () => {
	const workspaceDirectory: string = getWorkspaceDirectory();
	const scssDirectory: string = join(
		workspaceDirectory,
		'unreferenced-css-selector-finder',
		'scss',
	);

	const htmlDirectory: string = join(
		workspaceDirectory,
		'unreferenced-css-selector-finder',
		'html',
	);

	it('returns reviewable unreferenced selectors as JSON', async () => {
		// Given
		const args: string[] = [
			'--scss-directory',
			scssDirectory,
			'--html-directory',
			htmlDirectory,
		];

		// When
		const jsonOutput: string = await executeCssAgentCli(args);

		// Then
		const output: CssAgentCliOutput = JSON.parse(
			jsonOutput,
		) as CssAgentCliOutput;

		expect(output).toEqual({
			reviewableUnreferencedSelectors: [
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
			],
		});
	});

	it('finds SCSS sources and rendered HTML from the project directory', async () => {
		// Given
		const projectDirectory: string = join(
			getWorkspaceDirectory(),
			'cli-project-directory',
		);

		// When
		const jsonOutput: string = await executeCssAgentCli([
			'--project-directory',
			projectDirectory,
		]);

		// Then
		expect(JSON.parse(jsonOutput)).toMatchObject({
			reviewableUnreferencedSelectors: [
				{ selector: '.unused', usage: 'unreferenced' },
			],
		});
	});
});
