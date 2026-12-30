import Cta, { CtaClassNameProps } from './Cta';

const CtaGeobioSortieExploration = ({
	className,
	ctaText,
	title,
}: CtaClassNameProps) => {
	const textDefault: string = '🔎 Découvrir les sorties d’exploration';
	return (
		<>
			<Cta
				link='/sorties-terrain/geobiologie/exploration-yvelines'
				title={title ?? textDefault}
				ctaLinkClassName={`${className ?? 'cta-primary'}`}
				ctaText={ctaText ?? textDefault}
			/>
		</>
	);
};
export default CtaGeobioSortieExploration;
