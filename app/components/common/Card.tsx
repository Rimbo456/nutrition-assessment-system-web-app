// Card.tsx
// Simple card wrapper used across the app
import React from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
};

const Card: React.FC<Props> = ({ children, className = '' }) => (
  <div className={`rounded-lg border border-gray-200 bg-(--md-sys-color-surface) text-(--md-sys-color-on-surface) p-4 shadow-sm ${className}`}>
    {children}
  </div>
);

export default Card;
