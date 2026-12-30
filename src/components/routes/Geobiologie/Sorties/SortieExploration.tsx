import CtaAgenda from '../../../fragments/Ctas/Agenda';
import CtaContactMe from '../../../fragments/Ctas/ContactMe';
import CtaExplorateurInv from '../../../fragments/Ctas/ExplorateurInvisible';
import ParagraphSeparator from '../../../tools/Paragraph-Separator';
import SharePopup from '../../../tools/SharePopup';
import ActivitesCards from '../../../fragments/ActivitesCards/ActivitesCards';

const SortieExploration = () => {
	return (
		<div className='ateliers-geobiologie-perfectionnement'>
			<div className='article'>
				<h1>Sorties d’exploration géobiologique dans les Yvelines</h1>

				<section className='icon-panel'>
					<SharePopup
						url={window.location.href}
						title='Sorties d’exploration géobiologique dans les Yvelines'
					/>
				</section>
				<div className='paragraphe'>
					<section className='paragraphe-content'>
						<h2>
							Pratiquer la géobiologie sur le terrain et apprendre à lire un
							lieu.
						</h2>
						<p>
							Vous avez découvert la géobiologie et souhaitez poursuivre votre
							pratique ? Les sorties d’exploration vous permettent de mobiliser
							vos connaissances dans des lieux variés, de partager vos
							observations et de gagner en autonomie.
						</p>
						<p>
							Dans le prolongement d’un stage d’initiation à la géobiologie,
							elles offrent l’occasion d’approfondir vos acquis au fil des
							découvertes et des échanges.
						</p>
						<div className='cta-container'>
							<CtaAgenda className={'cta-primary'} />{' '}
							<CtaContactMe className={'cta-secondary'} />
						</div>
					</section>
				</div>
				<ParagraphSeparator />

				<div className='paragraphe'>
					<h2>Explorer un lieu dans son ensemble</h2>
					<p>
						Une fontaine, un chemin ancien, une forêt ou les abords d’un édifice
						peuvent offrir de nombreux points de départ à une exploration.
					</p>
					<p>
						Le relief, la présence de l’eau, la végétation, les traces
						d’activités humaines et l’histoire du site nourrissent notre
						lecture. La pratique géobiologique s’inscrit dans cette découverte,
						en prenant soin de distinguer les éléments observables, les
						ressentis et les hypothèses.
					</p>
					<p>
						L’objectif est de{' '}
						<b>
							mettre ces différents regards en relation pour mieux comprendre le
							lieu
						</b>
						, tout en laissant une place aux questions et à l’inattendu.
					</p>
				</div>
				<div className='paragraphe'>
					<h2>Approfondir ses acquis par la pratique</h2>
					<p>
						Apprendre la géobiologie se poursuit aussi sur le terrain. Chaque
						lieu apporte de nouvelles occasions d’observer, d’expérimenter et
						d’enrichir sa compréhension.
					</p>
					<p>Ces sorties vous permettent de :</p>
					<ul>
						<li>
							mettre en pratique les acquis de votre initiation dans un nouvel
							environnement
						</li>
						<li>affiner votre observation et votre pratique géobiologique</li>
						<li>croiser vos impressions avec celles des autres participants</li>
						<li>prendre du recul sur vos interprétations</li>
						<li>
							gagner progressivement en autonomie dans la lecture d’un lieu
						</li>
					</ul>
					<p>
						Je vous accompagne au fil de la sortie pour répondre à vos
						questions, proposer des pistes et vous aider à approfondir vos
						observations.
					</p>
				</div>
				<div className='paragraphe'>
					<h2>Une exploration partagée</h2>
					<p>
						Chaque sortie se construit autour du lieu et de ce que nous y
						découvrons. Nous alternons des temps d’observation, de pratique et
						d’échange, selon les particularités du site et les questions du
						groupe.
					</p>
					<p>
						Chacun peut partager ses perceptions, exprimer un doute ou proposer
						une autre lecture. Cette diversité enrichit l’exploration et permet
						de poursuivre son apprentissage dans un cadre convivial.
					</p>
				</div>
				<ParagraphSeparator />
				<div className='paragraphe'>
					<h2>À qui s’adressent ces sorties ?</h2>
					<p>
						Ces sorties s’adressent aux personnes disposant déjà de bases en
						géobiologie et souhaitant les mettre en pratique sur le terrain.
					</p>
					<p>
						Vous pouvez y participer après avoir suivi le cycle{' '}
						<b>« Explorateur de l’invisible »</b>, un stage d’initiation auprès
						d’un autre intervenant, ou si vous possédez déjà des connaissances
						théoriques en géobiologie.
					</p>
					<p>
						Si vous débutez, le cycle <b>« Explorateur de l’invisible »</b> vous
						permet d’acquérir les premières bases grâce à une alternance de
						théorie et de pratique.
					</p>
					<div className='cta-container'>
						<CtaExplorateurInv className={'cta-tertiary'} />
					</div>
				</div>
				<div className='paragraphe'>
					<h2>Participer à une prochaine sortie</h2>
					<p>
						Les sorties d’exploration sont proposées dans les Yvelines, au gré
						des lieux à découvrir.
					</p>
					<p>
						Les dates, lieux, durées et tarifs sont précisés pour chaque
						rendez-vous dans l’agenda, ainsi que les indications pratiques et le
						matériel à prévoir.
					</p>
					<p>
						<b>
							Retrouvez les prochaines dates et venez poursuivre votre
							exploration sur le terrain.
						</b>
					</p>
					<div className='cta-container'>
						<CtaAgenda className={'cta-primary'} />{' '}
						<CtaContactMe className={'cta-secondary'} />
					</div>
				</div>
			</div>
			<ParagraphSeparator />
			<div className='activite-footer'>
				<ActivitesCards />
			</div>
		</div>
	);
};

export default SortieExploration;
