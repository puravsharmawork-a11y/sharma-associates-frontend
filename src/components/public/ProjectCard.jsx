import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index = 0 }) {
  const image = project.images?.[0] || `https://picsum.photos/seed/${project.slug}/900/1100`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/projects/${project.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-charcoal">
          <img
            src={image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
          <div className="absolute top-4 left-4">
            <span className="spec-label rounded-full bg-paper/90 px-3 py-1 text-ink capitalize">
              {project.category}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-semibold text-paper leading-snug">
                {project.title}
              </h3>
              <p className="text-paper/70 text-sm mt-1">{project.location}</p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 ease-smooth group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
