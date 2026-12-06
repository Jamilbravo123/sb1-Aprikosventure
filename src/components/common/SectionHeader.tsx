import type { ReactNode } from 'react';

interface SectionHeaderProps {
  label: string;
  title?: ReactNode;
  lede?: ReactNode;
  className?: string;
}

// Shared header for every homepage section: a hairline, the section label,
// then title (left) and supporting line (right) on one baseline.
// Below lg everything stacks and is centred, like the rest of the page.
export default function SectionHeader({ label, title, lede, className = '' }: SectionHeaderProps) {
  return (
    <header className={`border-t border-hairline pt-6 max-lg:text-center ${className}`}>
      {title ? <p className="eyebrow">{label}</p> : <h2 className="eyebrow">{label}</h2>}
      {(title || lede) && (
        <div className="mt-6 grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          {title && <h2 className="display-title text-balance lg:col-span-7">{title}</h2>}
          {lede && (
            <p className="max-w-[46ch] text-[17px] leading-[1.65] text-mist max-lg:mx-auto max-lg:text-balance lg:col-span-5 lg:justify-self-end lg:pb-1.5">
              {lede}
            </p>
          )}
        </div>
      )}
    </header>
  );
}
