import AnimatedSection from '../ui/AnimatedSection.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

// Real process, from "Turnkey Thinking → Turnkey Doing" in the company profile.
const STEPS = [
  { n: '01', title: 'Project Planning', items: ['Feasibility', 'Site Study', 'Budgeting', 'Approvals'] },
  { n: '02', title: 'Design & Engineering', items: ['Concept Design', 'Structural Design', 'MEP Design', 'Documentation'] },
  { n: '03', title: 'Procurement & Contracting', items: ['Material Procurement', 'Subcontracting', 'Contract Negotiation', 'Logistics'] },
  { n: '04', title: 'Construction & Execution', items: ['Site Mobilization', 'Construction', 'Quality Control', 'Safety Management'] },
  { n: '05', title: 'Completion & Handover', items: ['Testing & Commissioning', 'Final Inspection', 'Handover', 'After-Sales Support'] },
];

export default function ProcessSection() {
  return (
    <section className="section bg-ink text-paper">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <SectionHeading
            eyebrow="Our Process"
            title="Turnkey thinking, turnkey doing"
            className="[&_h2]:text-paper [&_p]:text-paper/60"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-paper/10 rounded-2xl overflow-hidden">
          {STEPS.map((step, i) => (
            <AnimatedSection key={step.n} delay={i * 0.08} className="bg-ink p-6 md:p-7 flex flex-col gap-6">
              <span className="font-mono text-xs text-bronze">{step.n}</span>
              <h3 className="font-display text-lg font-semibold leading-snug text-paper">{step.title}</h3>
              <ul className="flex flex-col gap-2 mt-auto">
                {step.items.map((item) => (
                  <li key={item} className="text-xs text-paper/50 font-mono">
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
