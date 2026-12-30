import CtaAgenda from '../../../fragments/Ctas/Agenda';
import CtaContactMe from '../../../fragments/Ctas/ContactMe';
import CtaExplorateurInv from '../../../fragments/Ctas/ExplorateurInvisible';
import ParagraphSeparator from '../../../tools/Paragraph-Separator';
import SharePopup from '../../../tools/SharePopup';
import ActivitesCards from '../../../fragments/ActivitesCards/ActivitesCards';

const AteliersGeobiologiePerfectionnement = () => {
	return (
		<div className='ateliers-geobiologie-perfectionnement'>
			<div className='article'>
				<h1>Ateliers de perfectionnement en géobiologie dans les Yvelines</h1>
				<section className='icon-panel'>
					<SharePopup
						url={window.location.href}
						title='Ateliers de perfectionnement en géobiologie dans les Yvelines'
					/>
				</section>
				<div className='paragraphe'>
					<section className='paragraphe-content'>
						<h2>
							Continuer à apprendre, pratiquer et approfondir ses connaissances
						</h2>
						<p>
							Vous avez suivi un stage d’initiation à la géobiologie et vous
							souhaitez poursuivre votre apprentissage ?
						</p>
						<p>
							Avec la pratique, de nouvelles questions apparaissent. Certains
							acquis méritent d’être revisités, et l’on n’a pas toujours
							l’occasion de pratiquer avec d’autres.
						</p>
						<p>
							Les ateliers de perfectionnement vous proposent un temps pour{' '}
							<b>consolider vos acquis et approfondir un thème précis</b>, avec
							des échanges, des questions-réponses et de la pratique.
						</p>
						<div className='cta-container'>
							<CtaAgenda className={'cta-primary'} />{' '}
							<CtaContactMe className={'cta-secondary'} />
						</div>
					</section>
				</div>
				<div className='paragraphe'>
					<section className='paragraphe-content'>
						<h2>Approfondir un thème de géobiologie</h2>
						<p>
							Chaque atelier s’organise autour d’un sujet annoncé à l’avance. Ce
							fil conducteur permet de prendre le temps d’explorer un aspect de
							la géobiologie et de travailler à partir de situations concrètes.
						</p>
						<p>Selon le thème choisi, nous pourrons notamment :</p>
						<ul>
							<li>
								reprendre une notion abordée pendant un stage d’initiation et la
								mettre en pratique
							</li>
							<li>
								revenir sur les difficultés rencontrées dans votre pratique et
								explorer ensemble des pistes pour progresser
							</li>
							<li>
								comparer différentes observations et discuter de leurs
								interprétations
							</li>
							<li>
								mettre en relation les éléments visibles d’un lieu, son histoire
								et les ressentis recueillis
							</li>
						</ul>
						<p>
							L’objectif est de vous aider à mieux comprendre votre démarche et
							à construire des repères utiles pour vos propres explorations.
						</p>
					</section>
				</div>
				<ParagraphSeparator />
				<div className='paragraphe'>
					<h2>Apprendre ensemble par la pratique et les échanges</h2>
					<p>
						L’atelier associe des explications ciblées, des temps de
						questions-réponses et des exercices en lien avec le thème.
					</p>
					<p>
						Vos retours d’expérience nourrissent les échanges : une difficulté
						rencontrée, une observation inattendue ou une question restée
						ouverte peuvent devenir un point de départ pour le travail
						collectif.
					</p>
					<p>
						La pratique permet ensuite d’expérimenter, de comparer les
						observations et de revenir ensemble sur ce qui a été rencontré.
						Chacun est invité à exprimer ses doutes autant que ses découvertes.
					</p>
					{/* <div className='cta-container'>
						<CtaExplorateurInv
							ctaText={'Voir le contenu du cycle'}
							className={'cta-secondary'}
						/>
					</div> */}
				</div>
				<div className='paragraphe'>
					<h2>Prendre du recul et gagner en autonomie</h2>
					<p>
						Dans ma démarche de géobiologie d’exploration, je donne une place
						importante à l’observation, au questionnement et à la mise en
						relation des informations.
					</p>
					<p>
						Ces ateliers prolongent cette approche : distinguer ce que l’on
						observe, ce que l’on ressent et ce que l’on en déduit, explorer
						plusieurs interprétations et accepter qu’une question puisse rester
						ouverte.
					</p>
					<p>
						Au fil de la pratique, vous pourrez mieux identifier vos points
						d’appui, repérer ce qui demande encore du travail et avancer avec
						davantage d’autonomie.
					</p>
				</div>
				<div className='paragraphe'>
					<h2>À qui s’adressent ces ateliers ?</h2>
					<p>
						Ces ateliers sont ouverts aux personnes déjà initiées à la
						géobiologie, que vous ayez suivi le cycle « Explorateur de
						l’invisible » ou un stage auprès d’un autre intervenant.
					</p>
					<p>
						Ils vous permettent de poursuivre votre apprentissage, de reprendre
						la pratique après une pause ou d’approfondir un sujet qui vous
						intéresse particulièrement.
					</p>
					<p>
						Vous débutez ? Le cycle « Explorateur de l’invisible » propose un
						parcours d’initiation à la géobiologie qui associe théorie et
						pratique pour acquérir les premières bases.
					</p>
					<div className='cta-container'>
						<CtaExplorateurInv
							ctaText={'Voir le contenu du cycle'}
							className={'cta-secondary'}
						/>
					</div>
				</div>
				<div className='paragraphe'>
					<h2>Participer à un prochain atelier</h2>
					<p>
						Le thème, la date, le lieu, la durée et le tarif seront précisés
						lors de l’annonce de chaque atelier.
					</p>
					<p>
						Vous souhaitez être informé des prochains rendez-vous ? Vous avez
						une question ou un thème que vous aimeriez approfondir ? Faites-m’en
						part : vos retours contribueront à nourrir les prochaines
						propositions.
					</p>
					<div className='cta-container'>
						<CtaAgenda className={'cta-primary'} />{' '}
						<CtaContactMe className={'cta-secondary'} />
					</div>
				</div>
			</div>
			<div className='activite-footer'>
				<ActivitesCards />
			</div>
		</div>
	);
};

export default AteliersGeobiologiePerfectionnement;
