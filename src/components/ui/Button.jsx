// Generic button primitive with the three site-wide variants.
// Prefer this over raw btn-* classes when the element needs onClick/type/disabled.
export default function Button({
  as: Component = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const variants = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
  };
  return (
    <Component className={`${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </Component>
  );
}
