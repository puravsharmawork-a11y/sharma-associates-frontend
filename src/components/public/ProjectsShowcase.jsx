import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import * as projectsApi from '../../api/projects.js';
import ProjectCard from './ProjectCard.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import Loader from '../ui/Loader.jsx';
import { placeholderFor } from '../../data/placeholders.js';

// Fallback data (real completed projects from the company profile) so the
// section still looks complete before real projects are added via admin.
const FALLBACK_PROJECTS = [
  { _id: 'f1', slug: 'vaishali-prime-villa', title: 'Vaishali Prime Villa', category: 'residential', location: 'Vaishali Nagar, Jaipur', images: [placeholderFor('vaishali-prime')] },
  { _id: 'f2', slug: 'ultratech-cement-works', title: 'UltraTech Cement Works', category: 'industrial', location: 'Rawan, Chhattisgarh', images: [placeholderFor('ultratech')] },
  { _id: 'f3', slug: 'fatehpur-hospital', title: 'Fatehpur Hospital', category: 'commercial', location: 'Fatehpur, Rajasthan', images: [placeholderFor('fatehpur-hospital')] },
];

export default function ProjectsShowcase() {
  const [projects, setProjects] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsApi
      .getProjects({ featured: true })
      .then((res) => setProjects(res.data?.length ? res.data : FALLBACK_PROJECTS))
      .catch(() => setProjects(FALLBACK_PROJECTS))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section bg-paper">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects that speak for themselves"
            description="A look at the residential, commercial, industrial and turnkey developments we've delivered end to end."
          />
          <Link to="/projects" className="btn-outline w-fit shrink-0 group">
            Explore More Projects
            <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
        {loading ? (
          <Loader label="Loading projects" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.slice(0, 6).map((project, i) => (
              <ProjectCard key={project._id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
