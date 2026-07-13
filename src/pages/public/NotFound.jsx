import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-24">
      <span className="font-display text-7xl font-semibold text-ink/10">404</span>
      <h1 className="font-display text-2xl font-semibold mt-2">Page not found</h1>
      <p className="text-graphite mt-3 max-w-sm">The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="btn-outline mt-8">
        <ArrowLeft size={15} />
        Back to Home
      </Link>
    </section>
  );
}
