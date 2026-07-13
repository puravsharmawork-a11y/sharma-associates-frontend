import { Quote } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection.jsx';

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <AnimatedSection delay={(index % 3) * 0.1} className="card-surface p-8 flex flex-col gap-6 h-full">
      <Quote size={22} className="text-bronze" />
      <p className="text-charcoal leading-relaxed flex-1">&ldquo;{testimonial.message}&rdquo;</p>
      <div className="flex items-center gap-3 pt-4 border-t border-charcoal/10">
        {testimonial.photo ? (
          <img src={testimonial.photo} alt={testimonial.name} className="h-11 w-11 rounded-full object-cover" />
        ) : (
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sand font-display text-sm font-semibold text-ink">
            {testimonial.name.charAt(0)}
          </span>
        )}
        <div>
          <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
          <p className="text-xs text-graphite">{testimonial.role}</p>
        </div>
      </div>
    </AnimatedSection>
  );
}
