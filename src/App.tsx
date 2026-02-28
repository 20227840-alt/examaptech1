
import MemberCard from "./components/MemberCard";

const App = () => {
  const members = [
    {
      name: "Ml Johnson",
      course: "Computer Science",
      status: "Active",
      email: "alice.johnson@example.com",
      phone: "0914104928",
      activities: ["React Workshop", "Weekly Meeting"],
    },
    {
      name: "Brian Mo",
      course: "Information Technology",
      status: "Active",
      email: "brian.smith@example.com",
      phone: "14324124",
      activities: ["Tech Talk", "Project Planning"],
    },
    {
      name: "Hooo Lee",
      course: "Software Engineering",
      status: "Inactive",
      email: "cynthia.lee@example.com",
      phone: "1345712384789",
      activities: ["Orientation"],
    },
  ];

  return (
    <>
      <h1>University Club Member Dashboard</h1>

      <section>
        <h2>Member List</h2>

        {members.map((member, index) => (
          <MemberCard
            key={index}
            name={member.name}
            course={member.course}
            status={member.status}
            email={member.email}
            phone={member.phone}
            activities={member.activities}
          />
        ))}
      </section>
    </>
  );
};

export default App;