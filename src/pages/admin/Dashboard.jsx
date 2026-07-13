import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Wrench, MessageSquareQuote, Users, Inbox, ArrowUpRight } from 'lucide-react';
import * as projectsApi from '../../api/projects.js';
import * as servicesApi from '../../api/services.js';
import * as testimonialsApi from '../../api/testimonials.js';
import * as teamApi from '../../api/team.js';
import * as enquiriesApi from '../../api/enquiries.js';
import { useAuth } from '../../context/AuthContext.jsx';

const CARDS = [
  { key: 'projects', label: 'Projects', icon: Building2, to: '/admin/projects' },
  { key: 'services', label: 'Services', icon: Wrench, to: '/admin/services' },
  { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, to: '/admin/testimonials' },
  { key: 'team', label: 'Team Members', icon: Users, to: '/admin/team' },
  { key: 'enquiries', label: 'New Enquiries', icon: Inbox, to: '/admin/enquiries' },
];

export default function Dashboard() {
  const { admin } = useAuth();
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      projectsApi.getProjects(),
      servicesApi.getServices(),
      testimonialsApi.getTestimonials(true),
      teamApi.getTeam(),
      enquiriesApi.getEnquiries('new'),
    ]).then(([projects, services, testimonials, team, enquiries]) => {
      setCounts({
        projects: projects.value?.data?.length ?? '—',
        services: services.value?.data?.length ?? '—',
        testimonials: testimonials.value?.data?.length ?? '—',
        team: team.value?.data?.length ?? '—',
        enquiries: enquiries.value?.data?.length ?? '—',
      });
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <p className="spec-label mb-1">Welcome back</p>
      <h1 className="font-display text-2xl md:text-3xl font-semibold mb-8">{admin?.email?.split('@')[0] || 'Admin'}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {CARDS.map(({ key, label, icon: Icon, to }) => (
          <Link
            key={key}
            to={to}
            className="bg-paper rounded-2xl border border-charcoal/10 p-6 flex flex-col gap-4 hover:border-bronze/40 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sand/50 text-ink">
                <Icon size={17} />
              </span>
              <ArrowUpRight size={15} className="text-graphite/40 group-hover:text-bronze transition-colors" />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-ink">{loading ? '—' : counts[key]}</p>
              <p className="spec-label mt-1">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 bg-paper rounded-2xl border border-charcoal/10 p-8">
        <p className="font-display text-lg font-semibold mb-2">Quick tips</p>
        <ul className="text-sm text-graphite leading-relaxed list-disc pl-5 flex flex-col gap-1">
          <li>Add real project photos from <strong>Projects</strong> — they replace the placeholder images on the public site automatically.</li>
          <li>New enquiries also arrive by email — check <strong>Enquiries</strong> to update their status once you've followed up.</li>
          <li>Mark a project &ldquo;Featured&rdquo; to have it appear on the homepage showcase.</li>
        </ul>
      </div>
    </div>
  );
}
