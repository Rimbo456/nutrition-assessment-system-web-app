// Button.tsx
// Reusable button with variants. Uses Tailwind and theme CSS variables.
import React from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode;
  variant?: Variant;
};

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'bg-(--md-sys-color-primary) text-(--md-sys-color-on-primary) hover:opacity-95',
  secondary: 'bg-(--md-sys-color-secondary) text-(--md-sys-color-on-secondary) hover:opacity-95',
  ghost: 'bg-transparent text-(--md-sys-color-primary) hover:bg-(--md-sys-color-primary)/10',
};

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const classes = `inline-flex items-center justify-center px-4 py-2 rounded shadow-sm font-medium transition ${VARIANT_CLASSES[variant]} ${className}`;
  // Use inline style fallback for browsers where Tailwind arbitrary var syntax may not resolve
  const style = variant === 'primary' ? { backgroundColor: 'var(--md-sys-color-primary)', color: 'var(--md-sys-color-on-primary)' } : undefined;

  return (
    <button className={classes} style={style} {...props}>
      {children}
    </button>
  );
};

export default Button;
