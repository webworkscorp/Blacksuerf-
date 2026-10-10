import React from 'react';
import { useLanguage } from '../constants.tsx';

const PhotoShowcase: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="gallery" className="py-24 bg-brand-gray border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden h-[360px] md:h-[460px] bg-gray-200 shadow-sm">
            <img
              src="https://i.imgur.com/fHJiwl2.jpeg"
              alt="Black Shack Surf School Costa Rica"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="relative overflow-hidden h-[360px] md:h-[460px] bg-gray-200 shadow-sm">
            <img
              src="https://i.imgur.com/bdOAJC5.jpeg"
              alt="Black Shack Surf School Instructores"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhotoShowcase;
