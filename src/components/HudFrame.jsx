const CORNER_BASE = "absolute h-4 w-4 border-blue-accent/60";

export default function HudFrame() {
  return (
    <div className="pointer-events-none absolute -inset-px">
      <span className={`${CORNER_BASE} top-0 left-0 border-t-2 border-l-2 rounded-tl-lg`} />
      <span className={`${CORNER_BASE} top-0 right-0 border-t-2 border-r-2 rounded-tr-lg`} />
      <span className={`${CORNER_BASE} bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg`} />
      <span className={`${CORNER_BASE} bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg`} />
    </div>
  );
}
