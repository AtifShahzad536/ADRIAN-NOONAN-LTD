import React from 'react';
import './SectionHeading.css';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}) => {
  return (
    <div
      className={[
        'section-heading',
        `section-heading--${align}`,
        light ? 'section-heading--light' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow && <span className="eyebrow section-heading__eyebrow">{eyebrow}</span>}
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
};
