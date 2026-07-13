import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../../components/ui/AnimatedSection.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import CTASection from '../../components/public/CTASection.jsx';
import { PLACEHOLDER_ABOUT, PLACEHOLDER_AVATAR } from '../../data/placeholders.js';
import { COMPANY } from '../../utils/constants.js';

export default function About() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-48 md:pb-28 bg-paper">
        <div className="container-page">
          <AnimatedSection className="max-w-2xl">
            <span className="eyebrow">About Sharma Associates</span>
            <h1 className="mt-5 font-display text-4xl md:text-6xl font-semibold leading-tight text-balance">
              Shaping spaces, building legacies.
            </h1>
            <p className="mt-6 text-graphite text-lg leading-relaxed">
              What began as a vision to help families build quality homes has evolved
              into a multi-dimensional firm delivering residential, commercial, industrial
              and institutional projects across Rajasthan and beyond.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section pt-0 bg-paper">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <AnimatedSection className="order-2 md:order-1">
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-4 font-display text-2xl md:text-3xl font-semibold leading-snug">
              Building trust, not just structures
            </h2>
            <p className="mt-5 text-graphite leading-relaxed">
              Our story began over a decade ago in real estate development, helping people
              turn land and dreams into homes. We started small — constructing individual
              flats and independent houses for families seeking quality craftsmanship and trust.
            </p>
            <p className="mt-4 text-graphite leading-relaxed">
              As our work spoke for itself, we evolved. From developing residential plots,
              we moved into contractual developments, delivering luxury villas, multi-duplex
              homes, hospitals and industrial structures. Today, Sharma Associates stands as
              a multidisciplinary firm capable of handling complex architectural, structural
              and turnkey projects — yet guided by the same principle that started it all.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.15} className="order-1 md:order-2">
            <div className="rounded-2xl overflow-hidden aspect-[4/5]">
              <img src={PLACEHOLDER_ABOUT} alt="Sharma Associates building" className="h-full w-full object-cover" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section bg-sand/30">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatedSection className="card-surface p-10">
            <span className="eyebrow">Our Mission</span>
            <p className="mt-5 font-display text-xl font-medium leading-relaxed text-ink">
              To deliver high-quality, functional and sustainable spaces that enhance
              modern living and working environments.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="card-surface p-10">
            <span className="eyebrow">Our Vision</span>
            <p className="mt-5 font-display text-xl font-medium leading-relaxed text-ink">
              To be recognized as one of the most reliable and innovative architecture
              and contracting firms in India.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <AnimatedSection>
            <div className="rounded-2xl overflow-hidden aspect-square max-w-sm">
              <img src={PLACEHOLDER_AVATAR('manoj-sharma')} alt={COMPANY.founder} className="h-full w-full object-cover" />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <span className="eyebrow">Founder's Message</span>
            <p className="mt-5 font-display text-2xl md:text-3xl leading-snug text-ink text-balance">
              &ldquo;Since our humble beginning in 2010, Sharma Associates has been driven
              by the belief that great design and execution come from passion and integrity.&rdquo;
            </p>
            <p className="mt-5 text-graphite leading-relaxed">
              We are proud to have contributed to numerous successful projects across
              residential, commercial and industrial sectors. Our aim has always been to
              create meaningful spaces that reflect the aspirations of our clients while
              maintaining the highest standards of craftsmanship.
            </p>
            <p className="mt-6 font-display font-semibold text-ink">
              {COMPANY.founder}
              <span className="block spec-label mt-1 font-normal">Founder &amp; Proprietor</span>
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section bg-paper pt-0">
        <div className="container-page">
          <SectionHeading eyebrow="Our Approach" title="Every project begins with understanding you" className="mb-10" />
          <AnimatedSection delay={0.1} className="max-w-2xl">
            <p className="text-graphite leading-relaxed">
              At Sharma Associates, every project begins with understanding the client's
              needs, site conditions, and aspirations. Our approach emphasizes functionality,
              aesthetics and long-term value — with timely delivery ensured through effective
              project management, skilled craftsmanship, and attention to every detail.
            </p>
            <Link to="/contact" className="btn-outline mt-8 w-fit group">
              Work with us
              <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <CTASection />
    </>
  );
}
