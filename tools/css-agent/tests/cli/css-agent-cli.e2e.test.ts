import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getWorkspaceDirectory } from '../config';

describe('CSS agent CLI', () => {
	it('writes reviewable unreferenced selectors to stdout as JSON', () => {
		// Given
		const cliEntryPoint: string = fileURLToPath(
			new URL('../src/cli/index.ts', import.meta.url),
		);
		const tsxCli: string = fileURLToPath(
			new URL('../../../node_modules/tsx/dist/cli.mjs', import.meta.url),
		);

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
				tsxCli,
				cliEntryPoint,
				'--scss-directory',
				scssDirectory,
				'--html-directory',
				htmlDirectory,
			],
			{
				encoding: 'utf8',
			},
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
});
