import Cta, { CtaClassNameProps } from './Cta';

const CtaGeobiologiePerfectionnement = ({
	className,
	ctaText,
	title,
}: CtaClassNameProps) => {
	const textDefault: string = '🎯 Ateliers de perfectionnement en géobiologie';
	return (
		<>
			<Cta
				link='/ateliers/geobiologie/perfectionnement-yvelines'
				title={title ?? textDefault}
				ctaLinkClassName={`${className ?? 'cta-primary'}`}
				ctaText={ctaText ?? textDefault}
			/>
		</>
	);
};
export default CtaGeobiologiePerfectionnement;
