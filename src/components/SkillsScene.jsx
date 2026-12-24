export const SkillsScene = () => (
  <div
    aria-hidden="true"
    className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
  >
    <div
      className="absolute inset-0 opacity-25"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        maskImage:
          'radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 80%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 80%)',
      }}
    />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-primary/15 via-accent-cyan/15 to-accent-pink/10 blur-3xl" />
  </div>
);
