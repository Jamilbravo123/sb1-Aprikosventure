import TeamMemberCard from './TeamMemberCard';
import { teamMembers } from './team.data';

// Below lg the cards wrap in a centred row, so an incomplete last row sits in the middle.
export default function TeamGrid() {
  return (
    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-12 lg:grid lg:grid-cols-5 lg:gap-x-6">
      {teamMembers.map((member) => (
        <li key={member.name} className="w-[calc((100%-1.25rem)/2)] md:w-[calc((100%-2.5rem)/3)] lg:w-auto">
          <TeamMemberCard {...member} />
        </li>
      ))}
    </ul>
  );
}
