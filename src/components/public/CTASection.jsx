import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection.jsx';
import { COMPANY } from '../../utils/constants.js';

export default function CTASection() {
  return (
    <section className="section bg-paper">
      <div className="container-page">
        <AnimatedSection className="relative overflow-hidden rounded-3xl bg-ink text-paper px-8 py-16 md:px-16 md:py-20 text-center flex flex-col items-center">
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(250,249,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(250,249,246,1) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <span className="eyebrow relative z-10">You have a vision</span>
          <h2 className="relative z-10 mt-5 font-display text-3xl md:text-5xl font-semibold max-w-2xl text-balance leading-tight text-paper">
            We have a way to get you there.
          </h2>
          <div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary ">
              Start Your Project
              <ArrowUpRight size={16} />
            </Link>
            <a href={`tel:${COMPANY.phone}`} className="btn-ghost">
              <Phone size={15} />
              {COMPANY.phone}
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
