import Cta, { CtaClassNameProps } from './Cta';

const CtaContactMe = ({ className, ctaText, title }: CtaClassNameProps) => {
	const textDefault: string = '✉️ Contactez-moi';
	const titleDefault: string =
		'Lien pour me contacter, demander des renseignements ou poser des questions, par email via mon formulaire.';
	return (
		<>
			<Cta
				link='/contact/sujet/demande-de-renseignements'
				title={title ?? titleDefault}
				ctaLinkClassName={`${className ?? 'cta-primary'}`}
				ctaText={ctaText ?? textDefault}
			/>
		</>
	);
};
export default CtaContactMe;
