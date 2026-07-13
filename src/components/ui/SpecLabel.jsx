// Architectural-drawing-style annotation used for stats and project specs.
// e.g. <SpecLabel label="Years Active" value="18+" />
export default function SpecLabel({ label, value, className = '' }) {
  return (
    <div className={className}>
      <span className="block font-display text-3xl md:text-4xl font-semibold text-ink">{value}</span>
      <span className="spec-label mt-2 block">{label}</span>
    </div>
  );
}
