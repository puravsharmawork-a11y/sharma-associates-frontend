import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../../utils/constants.js';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4"
      >
        <div
          className={`mx-auto flex max-w-content items-center justify-between rounded-full border transition-all duration-500 ease-smooth px-5 md:px-6 py-3
            ${scrolled ? 'bg-paper/85 backdrop-blur-xl border-charcoal/10 shadow-[0_8px_30px_rgba(20,19,15,0.08)]' : 'bg-paper/50 backdrop-blur-md border-transparent'}`}
        >
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper font-display text-sm font-semibold">
              SA
            </span>
            <span className="hidden sm:block font-display text-base font-semibold tracking-tight text-ink">
              {COMPANY.name}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'bg-ink text-paper' : 'text-charcoal hover:text-bronze'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="hidden md:inline-flex btn-primary text-xs px-5 py-2.5">
            Get a Quote
            <ArrowUpRight size={14} />
          </Link>

          <button
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-40 md:hidden rounded-3xl border border-charcoal/10 bg-paper/95 backdrop-blur-xl shadow-xl p-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-2xl text-sm font-medium ${isActive ? 'bg-ink text-paper' : 'text-charcoal'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-2 justify-center"
            >
              Get a Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
