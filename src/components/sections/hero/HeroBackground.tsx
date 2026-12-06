export default function HeroBackground() {
  return (
    <div className="grain absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#0c0c0c]" />
      {/* Warm light from the upper right, cool depth in the lower left */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 78% 38%, rgba(201,147,94,0.10) 0%, transparent 62%), radial-gradient(ellipse 60% 50% at 8% 100%, rgba(28,36,64,0.55) 0%, transparent 65%)',
        }}
      />
    </div>
  );
}
