import Cta, { CtaClassNameProps } from './Cta';

const CtaGeobioSortieSensorielle = ({
	className,
	ctaText,
	title,
}: CtaClassNameProps) => {
	const textDefault: string = '🌱 Découvrir les sorties sensorielles';
	return (
		<>
			<Cta
				link='/sorties-terrain/geobiologie/sensorielles-yvelines'
				title={title ?? textDefault}
				ctaLinkClassName={`${className ?? 'cta-primary'}`}
				ctaText={ctaText ?? textDefault}
			/>
		</>
	);
};
export default CtaGeobioSortieSensorielle;
