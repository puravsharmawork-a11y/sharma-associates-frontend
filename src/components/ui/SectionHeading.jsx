import AnimatedSection from './AnimatedSection.jsx';

// Standard section header used across the public site: small mono eyebrow,
// large display title, optional supporting description.
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  return (
    <AnimatedSection className={`flex flex-col gap-4 max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-balance">
        {title}
      </h2>
      {description && <p className="text-graphite leading-relaxed">{description}</p>}
    </AnimatedSection>
  );
}
