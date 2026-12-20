import { activitiesList } from '../../entities/activites/activites';
import ActiviteCard from './ActiviteCard';
import { ActiviteCardProps } from '../../entities/activites/activiteCard';
import '../../../scss/fragments/ActivitesCards/ActivitesCards.scss';

const ActivitesCards = () => {
	var activites = activitiesList.filter(
		(a) => a.url !== window.location.pathname,
	);
	return (
		<>
			<div className='activity-cards'>
				<h2>Découvrir les autres activités</h2>
				<p>D’autres occasions de découvrir, de pratiquer et de partager.</p>

				<div className='card-container'>
					{activites.map((activity: ActiviteCardProps, index: number) => (
						<ActiviteCard
							key={`ActiviteCard-${index}`}
							activityName={activity.activityName}
							icon={activity.icon}
							title={activity.title}
							content={activity.content}
							linkText={activity.linkText}
							url={activity.url}
						/>
					))}
				</div>
				<div className='activity-cards-footer'>
					Retour à la liste des activités
				</div>
			</div>
		</>
	);
};
export default ActivitesCards;
