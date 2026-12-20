import ParagraphSeparator from '../tools/Paragraph-Separator';
import '../../scss/routes/Actualites.scss';
import SharePopup from '../tools/SharePopup';
import JsonLd from '../fragments/JsonLd';
import * as ActuLd from '../fragments/JsonLd/actu.json';
import CtaReserver from '../fragments/Ctas/Reserver';
import CtaExplorateurInv from '../fragments/Ctas/ExplorateurInvisible';
import Cta from '../fragments/Ctas/Cta';

const Actualites = () => {
	return (
		<>
			<JsonLd data={ActuLd} />
			<div className='actualites'>
				<div className='article'>
					<h1>
						Actualités & Agenda : Géobiologie et explorations dans les Yvelines
						(78)
					</h1>
					<section className='icon-panel'>
						<SharePopup url={window.location.href} title='Les actualités' />
					</section>
					<p>
						Retrouvez les prochaines initiations, explorations de terrain et
						conférences autour de la géobiologie à Saint-Quentin-en-Yvelines et
						dans les Yvelines.
					</p>
					<p>
						Ces événements sont destinés aux débutants, comme aux initiés,
						souhaitant explorer l’autonomie et les énergies sous toutes leurs
						formes. Que ce soit pour comprendre la géobiologie (
						<b>réseaux géomagnétiques</b>, <b>failles</b>, <b>veines d’eau</b>,{' '}
						<b>cheminées cosmo-telluriques</b>) par curiosité ou pour se
						perfectionner, chaque rencontre favorise la diffusion de la
						connaissance, le partage et la reconnexion au vivant.
					</p>
					<p>
						Mes activités se déroulent principalement sur
						Saint-Quentin-en-Yvelines : Plaisir, Guyancourt, Maurepas... ou en
						forêt de Rambouillet.
					</p>
					<ParagraphSeparator />
					<h2>Agenda & Actualités de la Géobiologie dans les Yvelines (78)</h2>
					{/* <section className='paragraphe-2'>
						<h3>Sortie Nature et Pratique</h3>
						<div>
							<h4>Exploration géobiologique de la Fontaine Saint-Martin</h4>
							<div className='flex-area'>
								<section className='paragraphe-content'>
									<h5>
										Dimanche 18 Octobre 2026 à Jouars-Pontchartrain — Dès 09h00
									</h5>
									<p>
										Ces événements sont destinés aux débutants, comme aux
										initiés, souhaitant explorer l'autonomie et les énergies
										sous toutes leurs formes. Que ce soit pour comprendre la
										géobiologie (<b>réseaux géomagnétiques</b>, <b>failles</b>,{' '}
										<b>veines d'eau</b>, <b>cheminées cosmo-telluriques</b>) ou
										pour pratiquer la monnaie libre Ğ1 (échanges locaux,
										conférences citoyennes et ateliers), chaque rencontre
										favorise le partage et la reconnexion au vivant.
									</p>
									<p>
										Mes activités se déroulent principalement sur
										Saint-Quentin-en-Yvelines : Plaisir, Guyancourt, Maurepas...
										ou en forêt de Rambouillet.
									</p>
									<p>
										<i>
											Journée d’application concrète en extérieur — Prérequis :
											avoir suivi le cycle « Explorateur de l’Invisible » ou
											équivalent.
										</i>
									</p>
									<div className='cta-container'>
										<CtaExplorateurInv className={'cta-secondary'} />{' '}
										<CtaExplorations className={'cta-tertiary'} />
									</div>
									<p>
										Cette sortie géobiologie sur le terrain, sous réserve de
										météo clémente, est idéale pour mettre en pratique les
										savoirs acquis lors du cycle{' '}
										<a
											href='/initiations/geobiologie/explorateur-de-l-invisible'
											title="En savoir plus sur le cycle d'initiation à la géobiologie « Explorateur de l’Invisible »"
											target='_blank'
										>
											« Explorateur de l'Invisible »
										</a>
										. Ensemble, nous analyserons les vibrations, les mémoires et
										la structure énergétique de ce lieu chargé d’Histoire.
									</p>
									<p>
										💶 <b>Tarif des sorties :</b> 60€ par sortie
										<br />
										<i>
											Possibilité de régler une partie de la sortie en Ğ1
											(monnaie libre) sur demande.
										</i>
									</p>
								</section>
								<aside>
									<div>
										<img
											src={photoFontaine}
											className='img-photo-fontaine-st-martin'
											alt='Photo de la fontaine St-Martin été 2026.'
											title='Etude géobiologique - Photo de la fontaine St-Martin été 2026.'
											loading='lazy'
										/>
									</div>
								</aside>
							</div>
							<p className='txt-center txt-warning'>
								⚠️ Attention réservation <b>obligatoire</b> ⚠️
							</p>
							<div className='cta-container'>
								<Cta
									link={'/contact?sujet=sortie-géobiologie'}
									title={
										'Lien pour réserver une place pour la sortie pratique de Géobiologie'
									}
									ctaLinkClassName='cta-primary'
									ctaText={'Venez explorer avec moi'}
								/>
								<Cta
									link={
										'/etudes-geobiologie/yvelines/fontaine-saint-martin-jouars-pontchartrain'
									}
									title={
										'En savoir plus sur la fontaine St-Martin de Jouars-Pontchartrain'
									}
									ctaLinkClassName='cta-secondary'
									ctaText={'Découvrir la fontaine St-Matrin'}
								/>
							</div>
						</div>
					</section>

					<ParagraphSeparator /> */}
					<section className='paragraphe-1'>
						<h3>
							Initiation à la Géobiologie « Explorateur de l’Invisible » à
							Guyancourt (78)
						</h3>
						<p>
							<i>
								Cycle complet de 4 modules pour <b>débutants</b> — Sans
								prérequis
							</i>
						</p>
						<p>
							Apprenez à <b>décoder</b>, par vous-même, les énergies des lieux,
							comprendre les failles, détecter les veines d’eau souterraines et
							mesurer l'impact des réseaux géomagnétiques et des présences
							subtiles sur les êtres vivants.
						</p>
						<h4>
							📅 Partie 1 : Module 1 & 2 - Dim. 13 décembre 2026 de 09h à 17h30
						</h4>
						<ul>
							<li>
								<b>Module 1 : </b> La découverte, théorie de la géobiologie, ses
								outils et premiers ressentis.
							</li>
							<li>
								<b>Module 2 : </b> Théorie et premières recherches pratiques
								autour des <b>cheminées cosmo-telluriques</b>.
							</li>
							<li>
								<b>Pause déjeuner : </b>Repas partagé convivial sur place entre
								participants.
							</li>
						</ul>
						<h4>
							📅 Partie 2 : Module 3 & 4 - Dim. 17 janvier 2027 de 09h à 17h30
						</h4>
						<ul>
							<li>
								<b>Module 3 : </b> Identification des <b>failles</b> et des{' '}
								<b>veines d’eau</b> souterraines ainsi que leurs répercussions
								sur les êtres vivants.
							</li>
							<li>
								<b>Module 4 : </b> Découverte des principaux réseaux
								géomagnétiques :{' '}
								<b>Hartmann, Curry, Peyré, Grand Diagonal...</b>
							</li>
							<li>
								<b>Pause déjeuner : </b>Repas partagé convivial sur place entre
								participants.
							</li>
						</ul>
						<p>
							💶 <b>Tarif des modules :</b> 60 € par module indépendant |{' '}
							<b>Tarif cycle complet :</b> 200 € les 4 modules pour toute
							inscription à l'intégralité du cycle.
							<br />
							<i>
								Possibilité de régler une partie du cursus en Ğ1 (monnaie libre)
								sur demande.
							</i>
						</p>
						<p>
							📍 <b>Lieu</b> : Cabinet Blowball — 1 rue Le Corbusier, 78280
							Guyancourt
							<br />
							📝 <b>Inscription obligatoire</b>
						</p>

						<div className='cta-container'>
							<CtaReserver
								ctaText={'📝 Apprenez la géobio. avec moi'}
								title='Lien pour réserver un ou plusieurs modules du cycle « Explorateur de l’invisible »'
							/>{' '}
							<CtaExplorateurInv
								ctaText={'Voir le contenu du cycle'}
								className={'cta-secondary'}
							/>
						</div>
					</section>
					<ParagraphSeparator />

					<section className='paragraphe-3'>
						<h2>Portes ouvertes - Cabinet Blowball</h2>
						<h3>
							📅 Portes ouvertes à Guyancourt - Dimanche 22 novembre 2026 de
							09h30 à 13h00 — Entrée libre sur réservation
						</h3>
						<p>
							Une matinée pour rencontrer les praticiens du cabinet, découvrir
							leurs approches et assister à des conférences.
						</p>
						<h4>🔎 Ma conférence · De 10 h 45 à 11 h 45</h4>
						<h5>Autour de la fontaine St Sauveur de Maurepas</h5>
						<h6>
							Et si ce lieu discret avait encore bien des choses à révéler ?
						</h6>
						<p>
							Comment un lieu familier peut-il révéler de nouvelles pistes
							d’exploration ? <br />À travers la fontaine Saint-Sauveur de
							Maurepas, je vous propose de découvrir ma démarche, entre
							observation, recherches historiques et perceptions géobiologiques.
						</p>
						<p>
							Ce sera également l’occasion d’échanger sur le cycle « Explorateur
							de l’invisible » et de vous inscrire aux initiations de décembre
							2026 et janvier 2027.
						</p>
						<div className='cta-container'>
							<CtaExplorateurInv
								ctaText={'« Explorateur de l’invisible » ❓'}
								className={'cta-tertiary'}
							/>
						</div>
						<h4>✨ Au programme également</h4>
						<ul>
							<li>
								10 h – 10 h 30 ·{' '}
								<u>
									<a
										href='https://www.medoucine.com/consultation/guyancourt/jeremy-bordes/687'
										title='Découvrir le site de Jérémy'
										target='_blank'
									>
										Jérémy Bordes
									</a>
								</u>{' '}
								: aborder l’hiver avec la médecine traditionnelle chinoise.
							</li>
							<li>
								12 h – 12 h 20 ·{' '}
								<u>
									<a
										href='https://massage-reiki.fr'
										title='Découvrir le site de Marie'
										target='_blank'
									>
										Marie Cophignon
									</a>
								</u>{' '}
								: découvrir le{' '}
								<u>
									<a
										href='https://massage-reiki.fr/massage-des-5-continents'
										title='Découvrir le Massage des 5 Continents'
										target='_blank'
									>
										Massage des 5 Continents
									</a>
								</u>{' '}
								à l’approche de l’hiver.
							</li>
							<li>
								12 h 30 – 13 h ·{' '}
								<u>
									<a
										href='https://massage-reiki.fr'
										title='Découvrir le site de Carole'
										target='_blank'
									>
										Carole Jacob
									</a>
								</u>{' '}
								: conseils de réflexologie palmaire pour la période hivernale.
							</li>
							<p>
								Vous pourrez aussi recevoir un{' '}
								<u>
									<a
										href='https://massage-reiki.fr/massage-assis-methode-eas'
										title='Découvrir le massage du dos assis méthode EAS®'
										target='_blank'
									>
										massage du dos assis méthode EAS®
									</a>
								</u>{' '}
								avec Marie (15 minutes · 15 €), découvrir les créations en
								céramique de Carole et vous renseigner sur ses ateliers de 2027.
							</p>
						</ul>
						<p>
							📍 <b>Lieu</b> : Cabinet Blowball — 1 rue Le Corbusier, 78280
							Guyancourt
							<br />
							📝<b>Entrée gratuite · Inscription obligatoire</b>
						</p>

						<div className='cta-container'>
							<Cta
								link={
									'https://www.billetweb.fr/porte-ouverte-cabinet-blowball-22-novembre-2026'
								}
								title={'Inscription gratuite mais obligatoire'}
								ctaText={'📝 M’inscrire'}
								ctaLinkClassName='cta-secondary'
								target='_blank'
							/>{' '}
							<Cta
								link={
									'/articles/portes-ouvertes-blowball-guyancourt-novembre-2026'
								}
								title={'Lire l’article sur les portes ouvertes.'}
								ctaText={'Voir l’article'}
								ctaLinkClassName='cta-tertiary'
								target='_blank'
							/>
						</div>
					</section>
					{/*<ParagraphSeparator />

					<section className='paragraphe-3'>
						<h2>Événement Monnaie Libre - Ğ1 (June)</h2>
						<h3>
							Ğmarché et Conférence Citoyenne à Jouars-Pontchartrain - Dimanche
							30 août 2026 de 10h00 à 18h00 — Entrée libre
						</h3>
						<p>
							Participez au marché local de la{' '}
							<b>monnaie libre (la June - Ğ1)</b> à Jouars-Pontchartrain (78).
							Venez à la rencontre de nombreux exposants : artisanat local,
							articles d’occasion, plants de jardin et livres thématiques.
						</p>
						<h4>📅 Programme du Ğmarché du 30 août de 10h00 à 18h00 :</h4>
								10h00 : Début du Ğmarché — Ouverture des stands, rencontres,
								échanges en June.
							<br />
								<b>cheminées cosmo-telluriques</b>.
						</ul>
						<h4>📅 Partie 2 : Dimanche 11 Octobre 2026 (Plaisir 78)</h4>
						<ul>
								12h00 : Repas partagé — Chacun apporte quelque chose ; moment
								convivial et communautaire.
							<br />
								14h00 à 18h00 : Atelier Bien-Être - animé par Marie <br />{' '}
								<a
									href='https://massage-reiki.fr/massage-assis-methode-eas'
									target='_blank'
									rel='noopener noreferrer'
								>
									Massages du dos assis professionnel
								</a>{' '}
								— Séances de 15 minutes, sur mesure, pour soulager les tensions
								et favoriser la détente.
							<br />
								14h30 à 15h30 : Conférence monnaie libre - animée par Cyril{' '}
								<i>(moi)</i>
								<br /> Changer la monnaie pour changer notre r-apport au monde :
								Comprendre l’impact de la monnaie sur notre vie quotidienne et
								notre relation aux autres.
							<br />
						</ul>
						<p className='txt-center txt-warning'>
							⚠️ Attention réservation <b>obligatoire</b> ⚠️
							<i>
								Possibilité de régler une partie du cursus en Ğ1 (monnaie libre)
								sur demande.
							</i>
						</p>
						<p className='txt-center txt-warning'>
							⚠️ Attention réservation <b>obligatoire</b> ⚠️
						</p>
						<a
							href='/contact?sujet=initiation-géobiologie'
							className='cta cta-primary'
							title='Lien pour réserver un ou plusieurs modules pour l’initiation à la Géobiologie - « Explorateur de l’invisible »'
						>
							Réserver
						</a>{' '}
						<a
							href='/geobiologie#invisible'
							className='cta cta-secondary'
							title='En savoir plus sur l’initiation à la Géobiologie - « Explorateur de l’invisible »'
						>
							En savoir plus
						</a>
					</section>
					<section className='paragraphe-2'>
						<h3>Sortie Nature et Pratique</h3>
						<h4>Exploration Énergétique de la Fontaine Saint-Martin</h4>
						<h5>Dimanche 18 Octobre 2026 à Jouars-Pontchartrain — Dès 09h00</h5>
								<a
									href='/geobiologie#invisible'
									title="En savoir plus sur le cycle d'initiation à la géobiologie « Explorateur de l’invisible »"
									target='_blank'
								>
									« Explorateur de l’Invisible »
								</a>{' '}
								ou équivalent.
						</p>
						<p>
							Cette sortie géobiologie sur le terrain, sous réserve de météo
							clémente, est idéale pour mettre en pratique les savoirs acquis
							lors du cycle{' '}
							<a
								href='/geobiologie#invisible'
								title="En savoir plus sur le cycle d'initiation à la géobiologie Explorateur de l'Invisible"
								target='_blank'
							>
								« Explorateur de l’Invisible »
							</a>
							. Ensemble, nous analyserons les vibrations, les mémoires et la
							structure énergétique de ce lieu chargé d’Histoire.
							💶 <b>Tarif des sorties :</b> 60€ par sortie{' '}
							<i>
								Possibilité de régler une partie de la sortie en Ğ1 (monnaie
								libre) sur demande.
							</i>
						</p>
						<p className='txt-center txt-warning'>
							⚠️ Attention réservation <b>obligatoire</b> ⚠️
						</p>
						<a
							href='/contact?sujet=sortie-géobiologie'
							className='cta cta-primary'
							title='Lien pour réserver une place pour la sortie pratique de Géobiologie'
						>
							Réserver
						</a>

							Ğmarché et Conférence Citoyenne à Jouars-Pontchartrain - Dimanche
							30 août 2026 de 10h00 à 18h00 — Entrée libre
						</h3>
						</p>
						<h4>📅 Programme du Ğmarché du 30 août de 10h00 à 18h00 :</h4>
						<ul>
							<li>
								10h00 : Début du Ğmarché — Ouverture des stands, rencontres,
								échanges en June.
							</li>
							<br />
							<li>
								12h00 : Repas partagé — Chacun apporte quelque chose ; moment
								convivial et communautaire.
							</li>
							<br />
							<li>
								14h00 à 18h00 : Atelier Bien-Être - animé par Marie <br />{' '}
								<a
									href='https://massage-reiki.fr/massage-assis-methode-eas'
									target='_blank'
									rel='noopener noreferrer'
								>
									Massages du dos assis professionnel
								</a>{' '}
								— Séances de 15 minutes, sur mesure, pour soulager les tensions
								et favoriser la détente.
							</li>
							<br />
							<li>
								14h30 à 15h30 : Conférence monnaie libre - animée par Cyril{' '}
								<i>(moi)</i>
								<br /> Changer la monnaie pour changer notre r-apport au monde :
								Comprendre l’impact de la monnaie sur notre vie quotidienne et
								notre relation aux autres.
							</li>
							<br />
						</ul>
						<p className='txt-center txt-warning'>
							⚠️ Attention réservation <b>obligatoire</b> ⚠️
						</p>
						<a
							href='https://is.gd/june78'
							className='cta cta-primary'
							title='Lien pour réserver un ou plusieurs modules pour l’initiation à la Géobiologie - « Explorateur de l’invisible »'
							target='_blank'
							rel='noopener noreferrer'
						>
							Réserver
						</a>{' '}
						<a
							href='https://forum.monnaie-libre.fr/t/78-jouars-pontchartrain-gmarche-dimanche-30-aout-2026/34008'
							className='cta cta-secondary'
							title='En savoir plus sur le Ğmarché de Jouars-Pontchartrain - Dimanche 30 août 2026'
							target='_blank'
							rel='noopener noreferrer'
						>
							En savoir plus
						</a>
					</section> */}
				</div>
			</div>
		</>
	);
};

export default Actualites;
