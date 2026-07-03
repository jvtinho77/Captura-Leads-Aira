export default function SystemBadge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-borderBlue bg-card/60 px-4 py-1.5 font-mono text-[11px] font-medium tracking-wide text-blue-hover uppercase">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-accent opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-accent" />
      </span>
      {children}
    </div>
  );
}
