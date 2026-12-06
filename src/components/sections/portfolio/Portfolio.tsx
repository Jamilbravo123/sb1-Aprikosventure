import SectionHeader from '../../common/SectionHeader';
import PortfolioSplit from './PortfolioSplit';

export default function Portfolio() {
  return (
    <section id="ventures" className="section bg-dark-primary">
      <div className="shell">
        <SectionHeader
          label="Our Ecosystem"
          title="Ventures We Build"
          lede="Nine companies across four regulated verticals, each co-founded and operated alongside its founders."
          className="mb-14 lg:mb-20"
        />
        <PortfolioSplit />
      </div>
    </section>
  );
}
