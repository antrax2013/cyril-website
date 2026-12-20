import { ActiviteCardProps } from '../../entities/activites/activiteCard';
import '../../../scss/fragments/ActivitesCards/ActiviteCard.scss';

const ActiviteCard = ({
	title,
	activityName,
	content,
	url,
}: ActiviteCardProps) => {
	return (
		<>
			<div className='activity-card'>
				{/* <McImage
					alt={icon.alt}
					className={icon.className}
					path={icon.path}
					title={icon.title}
				/> */}
				<p className='activity-card-name'>{activityName}</p>
				<h2 className='activity-card-title'>{title}</h2>
				<p className='activity-card-content'>{content}</p>
				<div className='activity-card-footer'>
					<a href={url} target='_self'>
						<span>Lire la suite...</span>
					</a>
				</div>
			</div>
		</>
	);
};
export default ActiviteCard;
