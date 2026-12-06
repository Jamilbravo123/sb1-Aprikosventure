import SectionHeader from '../../common/SectionHeader';
import TeamGrid from './TeamGrid';

export default function Team() {
  return (
    <section id="team" className="section bg-dark-primary">
      <div className="shell">
        <SectionHeader
          label="Our Team"
          title="The People Behind the Ventures"
          lede="The operators behind every company in the portfolio, from first license to first customer."
          className="mb-14 lg:mb-20"
        />
        <TeamGrid />
      </div>
    </section>
  );
}
