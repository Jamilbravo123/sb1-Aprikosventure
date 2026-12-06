// Regulatory milestones, each tied to the company that holds it.
// Must always match what the venture cards below say.
const PROOF_POINTS = [
  { claim: 'MiCA-notified token', holder: 'Venturetoken' },
  { claim: 'Licensed distributor, Punjab', holder: 'Mashwara MED · Pakistan' },
  { claim: 'MDR-certified devices', holder: 'Aprikos Medical' },
  { claim: 'BaFin tied agent', holder: 'ShippingX' },
];

export default function HeroProof() {
  return (
    <div className="hero-fade relative border-t border-white/[0.1] bg-white/[0.025] backdrop-blur-md backdrop-saturate-150">
      <ul aria-label="Regulatory milestones" className="shell grid grid-cols-2 lg:grid-cols-4">
        {PROOF_POINTS.map((point, i) => (
          <li
            key={point.claim}
            className={`py-5 sm:py-6 lg:py-7 ${i % 2 === 1 ? 'pl-5 sm:pl-8' : 'pr-5 sm:pr-8'} ${
              i % 2 === 1 ? 'border-l border-hairline' : ''
            } ${i < 2 ? 'border-b border-hairline lg:border-b-0' : ''} ${
              i > 0 ? 'lg:border-l lg:border-hairline lg:pl-8' : 'lg:pl-0'
            } lg:pr-8`}
          >
            <p className="text-[14px] font-medium leading-snug text-paper sm:text-[15px]">{point.claim}</p>
            <p className="mt-1 text-[12.5px] text-ash">{point.holder}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
