import CtaAgenda from '../../fragments/Ctas/Agenda';
import CtaGeobiologiePerfectionnement from '../../fragments/Ctas/AteliersGeobiologiePerfectionnement';
import CtaContactMe from '../../fragments/Ctas/ContactMe';
import CtaExplorateurInv from '../../fragments/Ctas/ExplorateurInvisible';
import CtaExplorations from '../../fragments/Ctas/Explorations';
import CtaGeobioSortieExploration from '../../fragments/Ctas/SortieExploration';
import CtaGeobioSortieSensorielle from '../../fragments/Ctas/SortieSensorielle';
import ParagraphSeparator from '../../tools/Paragraph-Separator';
import SharePopup from '../../tools/SharePopup';

const MesActivites = () => {
	return (
		<div className='mes-activites'>
			<div className='article'>
				<h1>
					Géobiologie dans les Yvelines : stages d’initiation, ateliers et
					sorties
				</h1>
				<section className='icon-panel'>
					<SharePopup url={window.location.href} title='Mes activités' />
				</section>
				<div className='paragraphe'>
					<section className='paragraphe-content'>
						<p>
							Vous souhaitez découvrir un lieu autrement, apprendre les bases de
							la géobiologie ou poursuivre votre pratique après un stage ?
						</p>
						<p>
							Je vous propose plusieurs activités en petit groupe : des sorties
							sensorielles pour éveiller votre attention, un cycle d’initiation
							pour acquérir les bases, des ateliers pour approfondir et des
							sorties d’exploration pour pratiquer sur le terrain.
						</p>
					</section>
					<div className='cta-container'>
						<CtaAgenda className={'cta-primary'} />{' '}
						<CtaContactMe className={'cta-secondary'} />
					</div>
				</div>
				<div className='paragraphe'>
					<section className='paragraphe-content'>
						<h2>Un parcours selon vos envies et votre expérience</h2>
						<p>
							Vous pouvez découvrir mon univers lors d’une sortie sensorielle ou
							commencer directement par le cycle{' '}
							<b>« Explorateur de l’invisible »</b>.
						</p>
						<div className='cta-container'>
							<CtaExplorateurInv className={'cta-tertiary'} />
						</div>
						<p>
							Après le cycle, les ateliers et les sorties d’exploration vous
							permettent de poursuivre votre pratique et d’enrichir votre
							expérience. Vous pouvez alterner ces deux formats : approfondir un
							thème en atelier, puis mobiliser vos acquis lors d’une
							exploration.
						</p>
					</section>
				</div>
				<ParagraphSeparator />
				<div className='paragraphe'>
					<h2>Découvrir — Les sorties sensorielles</h2>
					<h3>Prendre le temps de rencontrer un lieu par les sens.</h3>
					<p>
						Observer les détails d’un paysage, écouter les sons environnants,
						porter attention aux textures, aux odeurs et à ses propres
						perceptions… Ces sorties invitent à ralentir et à découvrir un
						environnement avec davantage d’attention.
					</p>
					<p>
						<b>Accessibles sans prérequis</b>, elles offrent un moment de
						découverte et d’attention à ce qui nous entoure.
					</p>
					<div className='cta-container'>
						<CtaGeobioSortieSensorielle className={'cta-secondary'} />
					</div>
				</div>
				<div className='paragraphe'>
					<h2>Apprendre — Le cycle « Explorateur de l’invisible »</h2>
					<h3>
						Un stage d’initiation à la géobiologie pour acquérir les bases et
						commencer à explorer.
					</h3>
					<p>
						Organisé en quatre modules, ce cycle associe apports théoriques et
						pratique. Au fil des exercices, vous découvrez progressivement les
						outils et les repères qui vous permettront de mener vos premières
						explorations géobiologiques en toute autonomie.
					</p>
					<p>
						Le petit groupe laisse une place aux questions, aux échanges et à
						l’accompagnement de chacun.
					</p>
					<p>
						<b>Pour qui ?</b> Les personnes qui souhaitent débuter en
						géobiologie et construire les bases de leur pratique.
					</p>
					<div className='cta-container'>
						<CtaExplorateurInv className={'cta-secondary'} />
					</div>
				</div>
				<div className='paragraphe'>
					<h2>Approfondir — Les ateliers de perfectionnement</h2>
					<h3>Consacrer un temps de pratique à un thème précis.</h3>
					<p>
						Ces ateliers permettent de revenir sur certaines notions,
						d’approfondir un sujet et de progresser à partir de vos expériences.
						Ils associent pratique, échanges et questions-réponses.
					</p>
					<p>
						Ces ateliers permettent de revenir sur certaines notions,
						d’approfondir un sujet et de progresser à partir de vos expériences.
						Ils associent pratique, échanges et questions-réponses.
					</p>
					<p>
						<b>Pour qui ?</b> Les personnes déjà initiées à la géobiologie, que
						vous ayez suivi le cycle « Explorateur de l’invisible » ou un stage
						auprès d’un autre intervenant.
					</p>
					<div className='cta-container'>
						<CtaGeobiologiePerfectionnement className={'cta-secondary'} />
					</div>
				</div>
				<div className='paragraphe'>
					<h2>Explorer — Les sorties d’exploration</h2>
					<h3>Mettre en pratique vos acquis à la rencontre d’un lieu.</h3>
					<p>
						Un lieu naturel ou patrimonial devient le terrain d’une exploration
						collective. Nous prenons le temps de l’observer, de pratiquer et de
						confronter nos lectures pour en enrichir la compréhension.
					</p>
					<p>
						Ces sorties permettent de gagner en expérience et de retrouver un
						groupe avec lequel partager ses découvertes et ses questions.
					</p>
					<p>
						<b>Pour qui ?</b> Les personnes disposant déjà de bases théoriques
						en géobiologie, acquises lors du cycle « Explorateur de l’invisible
						» ou d’un stage auprès d’un autre intervenant.
					</p>
					<div className='cta-container'>
						<CtaGeobioSortieExploration className={'cta-secondary'} />{' '}
						<CtaExplorations className={'cta-tertiary'} />
					</div>
				</div>
				<ParagraphSeparator />
				<div className='paragraphe'>
					<h2>Les prochains rendez-vous</h2>
					<p>
						Retrouvez dans l’agenda les prochaines dates des stages
						d’initiation, des ateliers et des sorties dans les Yvelines.
					</p>
					<p>
						Vous hésitez entre plusieurs activités ? Contactez-moi pour trouver
						celle qui correspond à votre expérience et à vos envies.
					</p>
					<div className='cta-container'>
						<CtaAgenda className={'cta-primary'} />{' '}
						<CtaContactMe className={'cta-secondary'} />
					</div>
				</div>
			</div>
		</div>
	);
};

export default MesActivites;
