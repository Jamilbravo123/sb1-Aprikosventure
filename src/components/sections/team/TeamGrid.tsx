import TeamMemberCard from './TeamMemberCard';
import { teamMembers } from './team.data';

export default function TeamGrid() {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
      {teamMembers.map((member) => (
        <li key={member.name}>
          <TeamMemberCard {...member} />
        </li>
      ))}
    </ul>
  );
}
