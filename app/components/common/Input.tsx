// Input.tsx
// Small input component with label and error display
import React from 'react';

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string | null;
};

const Input: React.FC<Props> = ({ label, error, className = '', ...props }) => (
  <div>
    {label && <label className="block text-sm font-medium mb-1">{label}</label>}
    <input
      className={`w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-(--md-sys-color-primary) ${className}`}
      {...props}
    />
    {error && <div className="text-red-600 text-sm mt-1">{error}</div>}
  </div>
);

export default Input;
