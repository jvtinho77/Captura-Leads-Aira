const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: Math.round(Math.random() * 100),
  delay: Math.round(Math.random() * 12),
  duration: 10 + Math.round(Math.random() * 10),
  size: 1 + Math.round(Math.random() * 2),
}));

export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      <div className="absolute inset-0 bg-bg-primary" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute inset-0 bg-grid-lines bg-grid opacity-15 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_65%)]" />

      {/* varredura sutil, reforça sensação de sistema ligado */}
      <div className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-blue-accent/[0.04] to-transparent animate-scan" />

      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 rounded-full bg-blue-accent/25 animate-floatParticle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-main/[0.06] blur-[140px]" />

      {/* vinheta escurece as bordas, fundo preto domina */}
      <div className="absolute inset-0 bg-vignette" />
    </div>
  );
}
