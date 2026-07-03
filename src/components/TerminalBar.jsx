export default function TerminalBar({ label }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-borderBlue px-5 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-blue-main/50" />
      <span className="h-2.5 w-2.5 rounded-full bg-blue-accent/50" />
      <span className="h-2.5 w-2.5 rounded-full bg-blue-hover/50" />
      <span className="ml-3 font-mono text-[11px] tracking-wide text-text-secondary">{label}</span>
    </div>
  );
}
