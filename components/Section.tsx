import React from 'react';
import { SectionProps } from '../types';

export const Section: React.FC<SectionProps> = ({ id, className = '', children }) => {
  return (
    <section id={id} className={`py-24 md:py-32 relative ${className}`}>
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        {children}
      </div>
    </section>
  );
};