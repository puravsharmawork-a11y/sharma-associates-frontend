import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import AnimatedSection from '../../components/ui/AnimatedSection.jsx';
import ContactForm from '../../components/public/ContactForm.jsx';
import { COMPANY } from '../../utils/constants.js';

export default function Contact() {
  return (
    <section className="pt-40 pb-24 md:pt-48 md:pb-32 bg-paper">
      <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        <AnimatedSection>
          <span className="eyebrow">Get In Touch</span>
          <h1 className="mt-5 font-display text-4xl md:text-5xl font-semibold leading-tight text-balance">
            Let's talk about your project.
          </h1>
          <p className="mt-6 text-graphite leading-relaxed max-w-md">
            Fill out the form and our team will get back to you — or reach out
            directly using the details below.
          </p>

          <div className="mt-10 flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand/60 text-bronze">
                <MapPin size={18} />
              </span>
              <div>
                <p className="spec-label mb-1">Office</p>
                <p className="text-sm text-charcoal leading-relaxed">{COMPANY.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand/60 text-bronze">
                <Phone size={18} />
              </span>
              <div>
                <p className="spec-label mb-1">Phone</p>
                <p className="text-sm text-charcoal">
                  <a href={`tel:${COMPANY.phone}`} className="hover:text-bronze">{COMPANY.phone}</a>
                  {' · '}
                  <a href={`tel:${COMPANY.phone2}`} className="hover:text-bronze">{COMPANY.phone2}</a>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand/60 text-bronze">
                <Mail size={18} />
              </span>
              <div>
                <p className="spec-label mb-1">Email</p>
                <a href={`mailto:${COMPANY.email}`} className="text-sm text-charcoal hover:text-bronze">{COMPANY.email}</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand/60 text-bronze">
                <Clock size={18} />
              </span>
              <div>
                <p className="spec-label mb-1">Working Hours</p>
                <p className="text-sm text-charcoal">Mon – Sat, 9:30 AM – 6:30 PM</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <ContactForm />
        </AnimatedSection>
      </div>
    </section>
  );
}
