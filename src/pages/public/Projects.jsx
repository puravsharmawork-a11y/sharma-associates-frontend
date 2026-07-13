import { useEffect, useState } from 'react';
import * as projectsApi from '../../api/projects.js';
import ProjectCard from '../../components/public/ProjectCard.jsx';
import AnimatedSection from '../../components/ui/AnimatedSection.jsx';
import Loader from '../../components/ui/Loader.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { PROJECT_CATEGORIES } from '../../utils/constants.js';
import { placeholderFor } from '../../data/placeholders.js';

const FALLBACK_PROJECTS = [
  { _id: 'f1', slug: 'vaishali-prime-villa', title: 'Vaishali Prime Villa', category: 'residential', location: 'Vaishali Nagar, Jaipur', images: [placeholderFor('vaishali-prime')] },
  { _id: 'f2', slug: 'ultratech-cement-works', title: 'UltraTech Cement Works', category: 'industrial', location: 'Rawan, Chhattisgarh', images: [placeholderFor('ultratech')] },
  { _id: 'f3', slug: 'fatehpur-hospital', title: 'Fatehpur Hospital', category: 'commercial', location: 'Fatehpur, Rajasthan', images: [placeholderFor('fatehpur-hospital')] },
  { _id: 'f4', slug: 'perfect-diagnostic-khatipura', title: 'Perfect Diagnostic Centre', category: 'commercial', location: 'Khatipura, Jaipur', images: [placeholderFor('perfect-diagnostic')] },
  { _id: 'f5', slug: 'industrial-warehouse-jaipur', title: 'Industrial Warehouse', category: 'industrial', location: 'Jaipur, Rajasthan', images: [placeholderFor('industrial-warehouse')] },
  { _id: 'f6', slug: 'steel-structure-project', title: 'Steel Structure Project', category: 'industrial', location: 'Rajasthan', images: [placeholderFor('steel-structure')] },
];

export default function Projects() {
  const [projects, setProjects] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    projectsApi
      .getProjects()
      .then((res) => setProjects(res.data?.length ? res.data : FALLBACK_PROJECTS))
      .catch(() => setProjects(FALLBACK_PROJECTS))
      .finally(() => setLoading(false));
  }, []);

  const filtered = projects?.filter((p) => activeCategory === 'all' || p.category === activeCategory) || [];

  return (
    <section className="pt-40 pb-24 md:pt-48 md:pb-32 bg-paper">
      <div className="container-page">
        <AnimatedSection className="max-w-2xl mb-14">
          <span className="eyebrow">Our Completed &amp; Ongoing Work</span>
          <h1 className="mt-5 font-display text-4xl md:text-6xl font-semibold leading-tight text-balance">
            Built on strength, driven by truth.
          </h1>
        </AnimatedSection>

        <div className="flex flex-wrap gap-2 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === 'all' ? 'bg-ink text-paper' : 'bg-sand/50 text-charcoal hover:bg-sand'
            }`}
          >
            All Projects
          </button>
          {PROJECT_CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setActiveCategory(c.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === c.value ? 'bg-ink text-paper' : 'bg-sand/50 text-charcoal hover:bg-sand'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {loading ? (
          <Loader label="Loading projects" />
        ) : filtered.length === 0 ? (
          <EmptyState title="No projects in this category yet" description="Try another filter, or check back soon." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((project, i) => (
              <ProjectCard key={project._id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
