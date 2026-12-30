import { iImage } from '../IImage';
import { ActiviteCardProps } from './activiteCard';

export const activitiesList = [
	{
		icon: {} as iImage,
		title: '🌱 Sorties sensorielles',
		activityName: 'découvrir',
		content:
			'Prendre le temps d’observer, d’écouter, de respirer et de découvrir un lieu par les sens.',
		linkText: 'Découvrir les sorties sensorielles',
		url: '/sorties-terrain/geobiologie/sensorielles-yvelines',
	},
	{
		icon: {} as iImage,
		title: '📖 Cycle « Explorateur de l’invisible »',
		activityName: 'apprendre',
		content:
			'Acquérir les bases de la géobiologie et apprendre à explorer un lieu, grâce à quatre modules associant théorie et pratique.',
		linkText: 'Découvrir le cycle « Explorateur de l’invisible »',
		url: '/initiations/geobiologie/explorateur-de-l-invisible',
	},
	{
		icon: {} as iImage,
		title: '🎯 Ateliers de perfectionnement',
		activityName: 'approfondir',
		content:
			'Approfondir une thême, poser des questions et enrichir votre pratique.',
		linkText: 'Découvrir les ateliers de perfectionnement',
		url: '/ateliers/geobiologie/perfectionnement-yvelines',
	},
	{
		icon: {} as iImage,
		title: '🔎 Sorties d’exploration',
		activityName: 'explorer',
		content:
			'Explorer un lieu en groupe et mettre en pratique vos connaissances en géobiologie.',
		linkText: 'Découvrir les sorties d’exploration',
		url: '/sorties-terrain/geobiologie/exploration-yvelines',
	},
] as ActiviteCardProps[];
