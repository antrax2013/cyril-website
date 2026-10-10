import { describe, expect, it } from 'vitest';
import {
	loadRenderedPage,
	loadRenderedPagesFromDirectory,
} from '../../src/rendered-pages/rendered-page-loader';
import { RenderedPage } from '../../src/rendered-pages/dom-match-evidence-finder';
import { getWorkspaceDirectory } from '../config';
import { join } from 'node:path';

describe('loadRenderedPage', () => {
	const workspaceDirectory: string = getWorkspaceDirectory();

	const htmlDirectory: string = join(
		workspaceDirectory,
		'rendered-page-loader',
	);

	it('loads an HTML file as a rendered page', async () => {
		// Given
		const htmlFile: string = join(htmlDirectory, 'article.html');
		const page: string = '/article';

		// When
		const renderedPage: RenderedPage = await loadRenderedPage(htmlFile, page);

		// Then
		expect(renderedPage.page).toBe(page);
		expect(renderedPage.document.querySelector('.article p')?.textContent).toBe(
			'Content',
		);
	});

	it('loads HTML files from a directory as rendered pages', async () => {
		// When
		const renderedPages: RenderedPage[] =
			await loadRenderedPagesFromDirectory(htmlDirectory);

		// Then
		expect(renderedPages).toHaveLength(2);
		expect(
			renderedPages
				.map((renderedPage: RenderedPage): string => renderedPage.page)
				.sort(),
		).toEqual(['/', '/article']);

		const articlePage: RenderedPage | undefined = renderedPages.find(
			(renderedPage: RenderedPage): boolean => renderedPage.page === '/article',
		);

		expect(articlePage?.document.querySelector('.article p')?.textContent).toBe(
			'Content',
		);
	});
});
