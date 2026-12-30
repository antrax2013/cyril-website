import { Button } from 'primereact/button';
import openInNewTab from './tools/OpenInNewTab';
import CtaExplorateurInv from './fragments/Ctas/ExplorateurInvisible';
import CtaReserver from './fragments/Ctas/Reserver';

const PanneauLateral = () => {
	return (
		<>
			<div className='events'>
				<h2>Prochains événements</h2>
					<div className='event' id='événements'>
					<h3>
						Initiation <em>Géobiologie</em> - Explorateur de l'invisible
					</h3>
					<h4>Module 3 - Les failles et les veines d’eau</h4>
					<ul>
						<li>
							Dim. <b>17/01</b> de 09h à 12h30 - Guyancourt
						</li>
					</ul>
					<h4>Module 4 - Les réseaux géomagnétiques de base</h4>
					<ul>
						<li>
							Dim. <b>17/01</b> de 14h à 17h30 - Guyancourt
						</li>
					</ul>
					<div className='cta-container'>
						<CtaReserver />
						{'  '}
						<CtaExplorateurInv className={'cta-secondary'} />
					</div>

					<h3>
						Atelier de perfectionnement en <em>Géobiologie</em>
					</h3>
					<h4>Les cheminées cosmo-telluriques</h4>
					<ul>
						<li>
							Dim. <b>07/02</b> de 09h à 12h00 - Guyancourt
						</li>
					</ul>
					<div className='cta-container'>
						<CtaReserver />
					</div>
				</div>
			</div>
			<div id='events'>
				<p className='social-networks'>
					<Button
						className='facebook p-0'
						onClick={() => {
							openInNewTab(import.meta.env.VITE_URLFB || '');
						}}
					>
						<i className='pi pi-facebook px-2'></i>
						<span className='facebook'>Facebook&nbsp;</span>
					</Button>
					<Button
						className='whatsapp p-0'
						onClick={() => {
							openInNewTab(import.meta.env.VITE_URLWhatsApp || '');
						}}
					>
						<i className='pi pi-whatsapp px-2'></i>
						<span className='WhatsApp'>WhatsApp</span>
					</Button>{' '}
					<Button
						className='instagram p-0'
						onClick={() => {
							openInNewTab(import.meta.env.VITE_URLInsta || '');
						}}
					>
						<i className='pi pi-instagram px-2'></i>
						<span className='Instagram'>Instagram</span>
					</Button>{' '}
				</p>
			</div>
			<div
				className='lateral-section-siret'
				itemScope
				itemType='https://schema.org/Organization'
			>
				<meta itemProp='iso6523Code' content='0009:93380473400012' />
				<i className='siret'>N°Siret : 933 804 734 00012</i>
			</div>
		</>
	);
};

export default PanneauLateral;
