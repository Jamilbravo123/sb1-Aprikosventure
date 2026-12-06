import codeEntropyLogo from '../../../assets/images/code-entropy-logo.webp';

export default function CodeEntropyStrip() {
  return (
    <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-ash max-lg:justify-center lg:mt-16">
      <span>Powered by</span>
      <a
        href="https://codentropy.io"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-opacity hover:opacity-80"
      >
        <img src={codeEntropyLogo} alt="Code Entropy" className="h-5 w-auto object-contain" />
      </a>
      <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
      <span>AI-first studio, Lahore</span>
    </div>
  );
}
