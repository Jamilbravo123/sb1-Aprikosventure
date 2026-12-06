import type { ModelStep } from './venture-model.data';

interface TimelineStepProps {
  step: ModelStep;
}

export default function TimelineStep({ step }: TimelineStepProps) {
  return (
    <li className="timeline-step relative border-t border-hairline pb-10 pt-8 last:pb-0 md:border-t-0 md:pb-0 md:pt-10">
      <span
        aria-hidden="true"
        className="timeline-dot absolute -top-[5px] left-0 hidden h-[9px] w-[9px] rounded-full bg-gold-light ring-[6px] ring-dark-primary md:block"
      />
      <p className="text-[13px] font-medium tabular-nums text-gold">{step.number}</p>
      <h3 className="mt-4 font-display text-[32px] font-semibold leading-none text-paper sm:text-[36px]">{step.title}</h3>
      <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.65] text-mist">{step.description}</p>
    </li>
  );
}
