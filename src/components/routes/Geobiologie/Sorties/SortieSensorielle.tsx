import CtaAgenda from '../../../fragments/Ctas/Agenda';
import CtaContactMe from '../../../fragments/Ctas/ContactMe';
import CtaExplorateurInv from '../../../fragments/Ctas/ExplorateurInvisible';
import ParagraphSeparator from '../../../tools/Paragraph-Separator';
import SharePopup from '../../../tools/SharePopup';
import ActivitesCards from '../../../fragments/ActivitesCards/ActivitesCards';

const SortieSensorielle = () => {
	return (
		<div className='ateliers-geobiologie-perfectionnement'>
			<div className='article'>
				<h1>
					Sorties sensorielles dans les Yvelines : découvrir un lieu autrement
				</h1>
				<section className='icon-panel'>
					<SharePopup
						url={window.location.href}
						title='Sorties sensorielles dans les Yvelines : découvrir un lieu autrement'
					/>
				</section>
				<div className='paragraphe'>
					<section className='paragraphe-content'>
						<p>
							Et si vous preniez le temps de porter un regard neuf sur ce qui
							vous entoure ?
						</p>
						<p>
							Au fil d’une balade en petit groupe, je vous invite à découvrir un
							lieu à travers vos sens. Observer les détails d’un paysage,
							écouter les sons proches ou lointains, découvrir des textures,
							prêter attention à vos ressentis… Autant de façons de ralentir et
							de remarquer ce qui passe habituellement inaperçu.
						</p>
						<div className='cta-container'>
							<CtaAgenda className={'cta-primary'} />{' '}
							<CtaContactMe className={'cta-secondary'} />
						</div>
					</section>
				</div>
				<ParagraphSeparator />
				<div className='paragraphe'>
					<h2>Apprendre à observer et à écouter</h2>
					<p>
						Un arbre, un chemin, une clairière : un même lieu offre de multiples
						possibilités de découverte lorsqu’on prend le temps de s’y arrêter.
					</p>
					<p>
						La sortie alterne marche tranquille, pauses d’observation et
						propositions d’exploration sensorielle. Vous êtes invités à porter
						votre attention sur différents aspects du lieu : ses formes, ses
						couleurs, ses sons, mais aussi les impressions qu’il suscite en
						vous.
					</p>
					<p>
						Chacun participe à son rythme, avec sa sensibilité et sa curiosité.
						Il n’y a pas de ressenti attendu ni de performance à atteindre.
					</p>
				</div>
				<div className='paragraphe'>
					<h2>Explorer ensemble et croiser les regards</h2>
					<p>
						Nous ne remarquons pas tous les mêmes choses. Une personne sera
						attentive à un son, une autre à un mouvement, une couleur ou une
						atmosphère.
					</p>
					<p>
						Les échanges au sein du groupe enrichissent l’exploration et
						invitent à découvrir des détails qui nous avaient échappé. Je vous
						accompagne avec des propositions simples pour développer votre
						attention, mettre des mots sur vos impressions et partager vos
						observations si vous le souhaitez.
					</p>
				</div>
				<div className='paragraphe'>
					<h2>Une découverte accessible sans prérequis</h2>
					<p>
						Ces sorties sensorielles s’adressent aux personnes qui souhaitent :
					</p>
					<ul>
						<li>
							découvrir les lieux naturels des Yvelines sous un autre angle
						</li>
						<li>
							apprendre à observer leur environnement avec davantage d’attention
						</li>
						<li>explorer leurs perceptions et leurs ressentis</li>
						<li>partager une balade conviviale en petit groupe</li>
					</ul>
					<p>
						<b>Aucune connaissance en géobiologie n’est nécessaire</b>. Vous
						pouvez participer simplement pour le plaisir de découvrir et
						d’expérimenter.
					</p>
				</div>
				<div className='paragraphe'>
					<h2>Et pour découvrir la géobiologie ?</h2>
					<p>
						Les sorties sensorielles privilégient l’expérience des sens et
						l’attention portée au lieu.
					</p>
					<p>
						Si vous souhaitez apprendre les bases de la géobiologie et découvrir
						ses outils de pratique, je propose également le cycle{' '}
						<b>« Explorateur de l’invisible »</b>, un stage d’initiation à la
						géobiologie organisé en quatre modules, associant théorie et
						pratique.
					</p>
					<div className='cta-container'>
						<CtaExplorateurInv className={'cta-tertiary'} />
					</div>
				</div>
				<ParagraphSeparator />
				<div className='paragraphe'>
					<h2>Participer à une sortie sensorielle</h2>
					<p>
						Le lieu, la durée, le tarif et les conditions de participation sont
						précisés pour chaque rendez-vous. Prévoyez une tenue adaptée à la
						météo, des chaussures confortables et de l’eau.
					</p>
					<p>
						Consultez l’agenda pour découvrir les prochaines dates ou
						contactez-moi pour me faire part de votre intérêt.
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

export default SortieSensorielle;
