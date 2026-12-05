import CtaAgenda from '../../fragments/Ctas/Agenda';
import Cta from '../../fragments/Ctas/Cta';
import CtaExplorateurInv from '../../fragments/Ctas/ExplorateurInvisible';
import ParagraphSeparator from '../../tools/Paragraph-Separator';

const OutilsRestentDansTirroir = () => {
	return (
		<>
			<p>
				On repart d’une initiation avec des notes, quelques repères et parfois
				déjà un lieu qu’on aimerait explorer. On se dit qu’on y ira un week-end
				pour refaire un exercice. Puis les semaines passent, et les outils sont
				toujours dans le tiroir.
			</p>
			<p>
				Ça m’arrive aussi. Je pense à un lieu où j’aimerais retourner, à quelque
				chose que j’aimerais essayer, et je remets ça au week-end suivant. Entre
				le travail, la famille et les imprévus, il y a des semaines où le
				quotidien prend toute la place. C’est normal que la pratique passe
				parfois au second plan.
			</p>
			<div className='cta-container'>
				<CtaExplorateurInv /> <CtaAgenda />
			</div>
			<ParagraphSeparator />
			<h2>Comment pratiquer la géobiologie seul après une initiation ?</h2>
			<p>
				Quand vous avez un peu de temps, vous pouvez retourner dans un endroit
				familier où vous vous sentez bien et où vous pouvez être au calme. Ce
				peut être un point de vue, une clairière ou les abords d’un vieux
				bâtiment.
			</p>
			<p>
				Prenez quelques minutes pour vous poser et respirer. Retrouvez vos
				repères pour vous recentrer et vous protéger, puis demandez
				l’autorisation d’explorer le lieu, comme pendant l’initiation. Vous
				pouvez noter ce que vous ressentez et ce qui attire votre attention
				autour de vous. Une fleur, une odeur ou le chant d’un oiseau ont aussi
				leur place dans le carnet.
			</p>
			<blockquote>
				On ne force rien. Ces quelques minutes peuvent suffire pour aujourd’hui.
			</blockquote>
			<h2>Rechercher une cheminée cosmotellurique</h2>
			<p>
				Si vous avez encore un peu de temps et l’envie de poursuivre, je vous
				propose de rechercher une cheminée cosmotellurique. C’est l’exercice que
				je conseille pour redémarrer, parce qu’on peut l’essayer dans toutes
				sortes de lieux.
			</p>
			<p>
				Si vous en percevez une, prenez un instant pour accueillir cette
				découverte. Vous pouvez ensuite noter les détails que vous percevez,
				comme sa taille, son niveau, sa couleur ou le nombre de bras. Que
				ressentez-vous à son contact ?
			</p>
			<p>
				Les cheminées cosmotelluriques se trouvent sur des zones de déséquilibre
				énergétique. À partir du point repéré, vous pouvez reprendre les
				exercices que vous connaissez et rechercher aux alentours une faille,
				une veine d’eau ou des réseaux géomagnétiques.
			</p>
			<ParagraphSeparator />
			<h2>Les doutes et les questions après l’initiation</h2>
			<p>
				Pendant une initiation, quand on hésite sur un geste, on peut le
				reprendre ensemble. Une fois chez soi, c’est parfois en rouvrant son
				carnet ou en refaisant l’exercice qu’une question arrive. « Est-ce que
				je me souviens bien du geste ? » « Et si je ressens autre chose cette
				fois-ci ? »
			</p>
			<blockquote>
				Et si rien ne vient, ce n’est pas grave. Ça m’arrive aussi.
			</blockquote>
			<p>
				On peut avoir apprécié la journée et hésiter au moment de refaire un
				essai seul. Ces doutes font partie de la découverte. Même si la question
				vous vient des semaines ou des mois après l’initiation, elle mérite
				qu’on en parle.
			</p>
			<h2>En parler dans la communauté WhatsApp</h2>
			<p>
				La communauté WhatsApp du cycle « Explorateur de l’invisible » est là
				pour ça. Vous pouvez y demander de reprendre un point de l’initiation,
				partager un essai qui vous a surpris ou poser une question, même si elle
				vous paraît toute simple.
			</p>
			<blockquote>Ne restez pas seul face à vos doutes.</blockquote>

			<p>
				Quand une personne pose une question, il y en a souvent d’autres qui se
				posent la même. En parler permet à chacun de dire ce qu’il a compris, ce
				qu’il a remarqué ou ce qui le fait encore hésiter. On peut lire les
				réponses quand on a un moment et reprendre la conversation plus tard.
			</p>
			<div className='cta-container'>
				<Cta
					link='https://chat.whatsapp.com/HlJSfhypmoH3K0dNHe0dBU'
					title='Rejoindre la communauté WhatsApp'
					ctaText='Rejoindre la communauté WhatsApp'
					ctaLinkClassName='cta-tertiary'
				/>
			</div>
			<ParagraphSeparator />
			<h2>Se retrouver pour pratiquer en 2027</h2>
			<p>
				En 2027, je proposerai aussi des sorties en nature et des ateliers de
				perfectionnement. Les sorties seront l’occasion de se retrouver dehors
				pour observer et explorer un lieu ensemble. En atelier, on prendra le
				temps de discuter de vos questions et de refaire un exercice à
				plusieurs.
			</p>
			<p>
				Si votre carnet est fermé depuis quelque temps, vous pourrez le rouvrir
				quand le temps et l’envie seront là. Et si une question vous revient
				entre-temps, vous avez déjà un endroit où en parler.
			</p>
			<div className='cta-container'>
				<CtaExplorateurInv /> <CtaAgenda />
			</div>
		</>
	);
};

export default OutilsRestentDansTirroir;
