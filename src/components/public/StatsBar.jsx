import useCountUp from '../../hooks/useCountUp.js';
import AnimatedSection from '../ui/AnimatedSection.jsx';

const STATS = [
  { end: 10, suffix: '+', label: 'Years of Trusted Craftsmanship' },
  { end: 5, suffix: '', label: 'Core Service Lines' },
  { end: 2010, suffix: '', label: 'Founded By Manoj Sharma' },
  { end: 6, suffix: '', label: 'Sectors Served — Residential to Hospitals' },
];

function Stat({ end, suffix, label }) {
  const { ref, value } = useCountUp(end);
  return (
    <div ref={ref} className="flex flex-col gap-2 border-l border-charcoal/15 pl-6">
      <span className="font-display text-4xl md:text-5xl font-semibold text-ink">
        {value}
        {suffix}
      </span>
      <span className="spec-label">{label}</span>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="bg-sand/40 py-16 md:py-20">
      <div className="container-page">
        <AnimatedSection className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
