type ActivityListProps = {
  activities: string[];
};

const ActivityList = ({ activities }: ActivityListProps) => {
  return (
    <>
      <h4>Activities</h4>
      <ul>
        {activities.map((activity, index) => (
          <li key={index}>{activity}</li>
        ))}
      </ul>
    </>
  );
};

export default ActivityList;