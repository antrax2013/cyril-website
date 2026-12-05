import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getWorkspaceDirectory } from '../config';
import {
	CssAgentCliOutput,
	executeCssAgentCli,
} from '../../src/cli/css-agent-cli';

describe('CSS agent CLI', () => {
	it('writes reviewable unreferenced selectors to stdout as JSON', () => {
		// Given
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

		// When
		const stdout: string = execFileSync(
			process.execPath,
			[
				'--run',
				'css-agent:analyze',
				'--',
				'--scss-directory',
				scssDirectory,
				'--html-directory',
				htmlDirectory,
			],
			{ encoding: 'utf8' },
		);

		// Then
		const output: CssAgentCliOutput = JSON.parse(stdout) as CssAgentCliOutput;

		expect(output.reviewableUnreferencedSelectors).toEqual([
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

	it('rejects when neither a SCSS directory nor a project directory is provided', async () => {
		const anyHtmlDirectory: string = 'any-html-directory';

		await expect(
			executeCssAgentCli(['--html-directory', anyHtmlDirectory]),
		).rejects.toThrow('Provide --scss-directory or --project-directory');
	});

	it('rejects when neither an HTML directory nor a project directory is provided', async () => {
		const anyScssDirectory: string = 'any-scss-directory';

		await expect(
			executeCssAgentCli(['--scss-directory', anyScssDirectory]),
		).rejects.toThrow('Provide --html-directory or --project-directory');
	});
});
