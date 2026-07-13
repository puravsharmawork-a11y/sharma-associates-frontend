import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, Instagram, Linkedin, Facebook } from 'lucide-react';
import { COMPANY } from '../../utils/constants.js';

const SITEMAP = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

const SERVICES_LINKS = [
  { label: 'Civil Construction', to: '/services' },
  { label: 'Interior Solutions', to: '/services' },
  { label: 'Fabrication & PUF Panels', to: '/services' },
  { label: 'Turnkey Contracting', to: '/services' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="container-page pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-paper/10">
          <div className="md:col-span-5 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2 w-fit">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink font-display text-sm font-semibold">
                SA
              </span>
              <span className="font-display text-lg font-semibold">{COMPANY.name}</span>
            </Link>
            <p className="text-paper/60 max-w-sm leading-relaxed">{COMPANY.tagline}</p>
            <Link to="/contact" className="btn-ghost w-fit">
              Start your project
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="md:col-span-2">
            <p className="spec-label text-paper/40 mb-4">Sitemap</p>
            <ul className="flex flex-col gap-3">
              {SITEMAP.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-paper/75 hover:text-paper transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="spec-label text-paper/40 mb-4">Services</p>
            <ul className="flex flex-col gap-3">
              {SERVICES_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-paper/75 hover:text-paper transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="spec-label text-paper/40 mb-4">Get in touch</p>
            <ul className="flex flex-col gap-3 text-sm text-paper/75">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <a href={`tel:${COMPANY.phone}`} className="hover:text-paper">{COMPANY.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-paper">{COMPANY.email}</a>
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-5">
              {[Instagram, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 hover:bg-paper hover:text-ink transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-paper/40">© {year} {COMPANY.name}. All rights reserved.</p>
          <p className="text-xs text-paper/40 font-mono uppercase tracking-widest2">
            Built &amp; delivered on schedule
          </p>
        </div>
      </div>
    </footer>
  );
}
