import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/services#${service.slug}`}
        className="group relative overflow-hidden rounded-2xl bg-ink text-paper p-8 flex flex-col justify-between min-h-[280px] transition-transform duration-500 ease-smooth hover:-translate-y-1 block"
      >
        <div>
          {Icon && (
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper/10 mb-8">
              <Icon size={20} />
            </span>
          )}
          <h3 className="font-display text-xl font-semibold leading-snug text-paper">{service.title}</h3>
          <p className="text-paper/60 text-sm mt-3 leading-relaxed">{service.description}</p>
        </div>
        <span className="mt-8 flex h-9 w-9 items-center justify-center rounded-full border border-paper/25 text-paper/70 transition-all duration-500 group-hover:bg-paper group-hover:text-ink group-hover:rotate-45">
          <ArrowUpRight size={15} />
        </span>
      </Link>
    </motion.div>
  );
}