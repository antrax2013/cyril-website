import { describe, expect, it } from 'vitest';
import { isMenuItemActive } from '../../src/modules/helpers';

describe('isMenuItemActive', () => {
	it.each([
		['/mon-approche', '/contact'],
		['/geobiologie', '/mes-activites'],
		['/geobiologie', '/initiations/geobiologie/explorateur-de-l-invisible'],
		['/explorations', '/sorties-terrain/geobiologie/exploration-yvelines'],
	])(
		'should return FALSE when the menuPath is %s and current path is %s',
		(menuPath, currentPath) => {
			// When
			const result = isMenuItemActive(menuPath, currentPath);

			// Then
			expect(result).toBe(false);
		},
	);

	it.each([
		['/mon-approche', '/mon-approche'],
		['/explorations', '/explorations'],
		[
			'/explorations',
			'/etudes-geobiologie/yvelines/fontaine-saint-sauveur-maurepas',
		],
		['/contact', '/contact/sujet/geobiologie'],
		['_geobiologie', '/geobiologie'],
		['_geobiologie', '/mes-activites'],
		['/mes-activites', '/mes-activites'],

		['_geobiologie', '/initiations/geobiologie/explorateur-de-l-invisible'],
		['/mes-activites', '/initiations/geobiologie/explorateur-de-l-invisible'],

		['_geobiologie', '/sorties-terrain/geobiologie/exploration-yvelines'],
		['/mes-activites', '/sorties-terrain/geobiologie/exploration-yvelines'],
	])(
		'should return TRUE when the menuPath is %s and current path is %s',
		(menuPath, currentPath) => {
			// When
			const result = isMenuItemActive(menuPath, currentPath);

			// Then
			expect(result).toBe(true);
		},
	);
});
