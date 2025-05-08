import React from 'react';

interface LinkProps {
  href: string;
  label: string;
  className?: string;
}

export const Link: React.FC<LinkProps> = ({ href, label, className }) => {
  return (
    <a
      href={href}
      className={`text-indigo-900 hover:text-indigo-700 font-medium transition-colors ${className || ''}`}
    >
      {label}
    </a>
  );
};

export default { Link };