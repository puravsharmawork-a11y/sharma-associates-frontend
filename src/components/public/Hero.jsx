import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLACEHOLDER_HERO } from '../../data/placeholders.js';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-ink">
      <motion.div
        initial={{ scale: 1.12, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img
          src={PLACEHOLDER_HERO}
          alt="Sharma Associates construction site"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      </motion.div>

      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(250,249,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(250,249,246,1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="container-page relative z-10 pb-20 pt-40 md:pb-28">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="eyebrow text-sand"
        >
          Builders &amp; Turnkey Contractors — Jaipur, Rajasthan
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-3xl font-display text-5xl md:text-7xl font-semibold leading-[1.02] text-paper text-balance"
        >
          Shaping spaces, building legacies since 2010.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-lg text-paper/70 text-lg leading-relaxed"
        >
          From individual homes to hospitals and industrial sheds — residential,
          commercial and turnkey projects delivered end to end, across Rajasthan.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link to="/projects" className="btn-primary">
            Explore Our Projects
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/contact" className="btn-ghost">
            Get a Quote
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 right-6 z-10 hidden md:flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 text-paper/70"
      >
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
}
