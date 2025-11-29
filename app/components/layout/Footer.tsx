// Footer.tsx
// Simple footer shared across the app
import React from 'react';

const Footer: React.FC = () => (
  <footer className="w-full border-t border-gray-200 mt-8 py-4 text-center text-sm text-gray-600">
    © {new Date().getFullYear()} Nutrition Assessment System
  </footer>
);

export default Footer;
