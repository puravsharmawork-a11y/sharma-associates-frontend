import { HardHat, Sofa, Flame, KeyRound } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import ServiceCard from './ServiceCard.jsx';

// Real service lines from the Sharma Associates company profile.
const SERVICES = [
  {
    title: 'Civil Construction',
    slug: 'civil-construction',
    description: 'Residential, commercial, institutional and healthcare projects built with precision and reliability.',
    icon: HardHat,
  },
  {
    title: 'Interior Solutions',
    slug: 'interior-solutions',
    description: 'Modular kitchens, wardrobes, false ceilings, tiles & marble, and premium finishes.',
    icon: Sofa,
  },
  {
    title: 'Fabrication & PUF Panels',
    slug: 'fabrication-puf-panels',
    description: 'MS grills, structural fabrication, industrial sheds and insulated cold-storage solutions.',
    icon: Flame,
  },
  {
    title: 'Turnkey Contracting',
    slug: 'turnkey-contracting',
    description: 'One partner from feasibility and design through construction, handover and after-sales support.',
    icon: KeyRound,
  },
];

export default function ServicesPreview() {
  return (
    <section className="section bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="What We Do"
          title="Four disciplines, one accountable team"
          description="Residential | Commercial | Interiors | Fabrication | Hospitals — everything a build needs, under one roof."
          className="mb-14"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
