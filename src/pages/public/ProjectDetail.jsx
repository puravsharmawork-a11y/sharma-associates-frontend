import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Ruler, Tag } from 'lucide-react';
import * as projectsApi from '../../api/projects.js';
import AnimatedSection from '../../components/ui/AnimatedSection.jsx';
import Loader from '../../components/ui/Loader.jsx';
import CTASection from '../../components/public/CTASection.jsx';
import { placeholderFor } from '../../data/placeholders.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    projectsApi
      .getProject(slug)
      .then((res) => setProject(res.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-40 pb-32">
        <Loader label="Loading project" />
      </div>
    );
  }

  if (notFound || !project) {
    return (
      <section className="pt-48 pb-32 text-center">
        <p className="font-display text-2xl font-semibold">Project not found</p>
        <p className="text-graphite mt-3">This project may have been moved or removed.</p>
        <Link to="/projects" className="btn-outline mt-8 inline-flex">
          <ArrowLeft size={15} />
          Back to Projects
        </Link>
      </section>
    );
  }

  const heroImage = project.images?.[0] || placeholderFor(project.slug, 1600, 900);
  const gallery = project.images?.slice(1) || [];

  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden bg-ink flex items-end">
        <img src={heroImage} alt={project.title} className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="container-page relative z-10 pb-14 pt-40">
          <Link to="/projects" className="inline-flex items-center gap-2 text-paper/70 hover:text-paper text-sm mb-6">
            <ArrowLeft size={15} />
            Back to Projects
          </Link>
          <span className="spec-label rounded-full bg-paper/90 px-3 py-1 text-ink w-fit inline-block capitalize">
            {project.category}
          </span>
          <h1 className="mt-4 font-display text-3xl md:text-5xl font-semibold text-paper max-w-2xl text-balance">
            {project.title}
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid grid-cols-1 md:grid-cols-3 gap-12">
          <AnimatedSection className="md:col-span-2">
            <h2 className="font-display text-xl font-semibold mb-4">Project Overview</h2>
            <p className="text-graphite leading-relaxed whitespace-pre-line">
              {project.description || 'Full project details will be added shortly.'}
            </p>

            {gallery.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mt-10">
                {gallery.map((img, i) => (
                  <div key={i} className="rounded-xl overflow-hidden aspect-[4/3]">
                    <img src={img} alt={`${project.title} ${i + 2}`} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="card-surface p-7 flex flex-col gap-5 sticky top-28">
              <p className="spec-label">Project Details</p>
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-bronze mt-0.5 shrink-0" />
                <span>{project.location || 'Rajasthan, India'}</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Tag size={16} className="text-bronze mt-0.5 shrink-0" />
                <span className="capitalize">{project.category}</span>
              </div>
              {project.area && (
                <div className="flex items-start gap-3 text-sm">
                  <Ruler size={16} className="text-bronze mt-0.5 shrink-0" />
                  <span>{project.area}</span>
                </div>
              )}
              {project.year && (
                <div className="flex items-start gap-3 text-sm">
                  <Calendar size={16} className="text-bronze mt-0.5 shrink-0" />
                  <span>{project.year}</span>
                </div>
              )}
              {project.status && (
                <span className={`w-fit spec-label px-3 py-1 rounded-full ${project.status === 'ongoing' ? 'bg-bronze/15 text-bronze' : 'bg-charcoal/10 text-charcoal'}`}>
                  {project.status}
                </span>
              )}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTASection />
    </>
  );
}
