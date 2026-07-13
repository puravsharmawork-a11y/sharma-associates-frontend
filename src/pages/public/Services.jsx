import { HardHat, Sofa, Flame, KeyRound } from 'lucide-react';
import AnimatedSection from '../../components/ui/AnimatedSection.jsx';
import CTASection from '../../components/public/CTASection.jsx';
import { PLACEHOLDER_PROJECTS } from '../../data/placeholders.js';

// Real service detail from the Sharma Associates company profile.
const SERVICES = [
  {
    icon: HardHat,
    title: 'Civil Construction',
    slug: 'civil-construction', icon: HardHat, title: 'Civil Construction',
    description: 'Delivering high-quality construction solutions for residential, commercial, institutional, and healthcare projects with precision, reliability, and excellence.',
    items: ['Residential Projects', 'Commercial Buildings', 'Institutional Facilities', 'Hospitals & Healthcare', 'Infrastructure'],
    image: PLACEHOLDER_PROJECTS[0],
  },
  {
    icon: Sofa,
    title: 'Interior Solutions',
    slug: 'interior-solutions', icon: Sofa, title: 'Interior Solutions',
    description: 'Transforming spaces with high-quality interior solutions, combining craftsmanship, functionality, and premium finishes.',
    items: ['Wooden Work, Doors & Windows', 'Wardrobes & Modular Kitchens', 'Tiles & Marble Installation', 'POP & Gypsum False Ceilings', 'UPVC & Aluminium Doors', 'Stainless Steel Railings', 'Glass Works', 'Paint & Polish Finishes'],
    image: PLACEHOLDER_PROJECTS[1],
  },
  {
    icon: Flame,
    title: 'Fabrication & PUF Panel Works',
    slug: 'fabrication-puf-panels', icon: Flame, title: 'Fabrication & PUF Panel Works',
    description: 'Providing durable and precision-engineered fabrication solutions for industrial, commercial, and infrastructure projects.',
    items: ['MS Grills & MS Railings', 'Industrial Sheds', 'Structural Fabrication', 'PUF Panel Installation', 'Cold Storage Solutions', 'Insulated Wall & Roof Panels', 'Prefabricated Structures'],
    image: PLACEHOLDER_PROJECTS[2],
  },
  {
    icon: KeyRound,
    title: 'Turnkey Contracting',
    slug: 'turnkey-contracting', icon: KeyRound, title: 'Turnkey Contracting',
    description: 'One accountable partner from feasibility and design through procurement, construction, and after-sales support.',
    items: ['Feasibility & Site Study', 'Design & Engineering', 'Procurement & Contracting', 'Construction & Execution', 'Completion & Handover'],
    image: PLACEHOLDER_PROJECTS[3],
  },
];

export default function Services() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20 bg-paper">
        <div className="container-page">
          <AnimatedSection className="max-w-2xl">
            <span className="eyebrow">What We Do</span>
            <h1 className="mt-5 font-display text-4xl md:text-6xl font-semibold leading-tight text-balance">
              Residential. Commercial. Interiors. Fabrication. Hospitals.
            </h1>
            <p className="mt-6 text-graphite text-lg leading-relaxed">
              Five core service lines, one accountable team — built on strength,
              driven by truth.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {SERVICES.map((service, i) => {
        const Icon = service.icon;
        const reversed = i % 2 === 1;
        return (
          <section key={service.title} id={service.slug} className="section pt-0 md:pt-0 bg-paper scroll-mt-24">
            <div className="container-page">
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center ${reversed ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <AnimatedSection>
                  <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                    <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
                  </div>
                </AnimatedSection>
                <AnimatedSection delay={0.1}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper mb-6">
                    <Icon size={20} />
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold leading-snug">{service.title}</h2>
                  <p className="mt-4 text-graphite leading-relaxed">{service.description}</p>
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-charcoal">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </AnimatedSection>
              </div>
            </div>
          </section>
        );
      })}

      <CTASection />
    </>
  );
}
