// ErrorMessage.tsx
// Simple error message block
import React from 'react';

const ErrorMessage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-red-50 border border-red-200 text-red-800 px-3 py-2 rounded">{children}</div>
);

export default ErrorMessage;
