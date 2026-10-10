
import React, { useState, useRef } from 'react';
import { 
  CheckCircle, 
  Star, 
  ExternalLink, 
  ThumbsUp, 
  ChevronLeft, 
  ChevronRight,
  BadgeCheck
} from 'lucide-react';
import { useLanguage } from '../constants.tsx';
import { GOOGLE_REVIEWS_DATA } from '../data/reviews.ts';

const GoogleIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

const StarRating: React.FC<{ rating: number; size?: number }> = ({ rating, size = 16 }) => (
  <div className="flex items-center gap-0.5 text-[#FABB05]">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={size}
        className={i < rating ? "fill-[#FABB05] text-[#FABB05]" : "text-gray-300"}
      />
    ))}
  </div>
);

const Trust: React.FC = () => {
  const { t, lang } = useLanguage();
  const [helpfulVotes, setHelpfulVotes] = useState<Record<number, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=BlackShack+SurfSchool.CR+Playa+Cocles+Puerto+Viejo+Costa+Rica";

  const scrollReviews = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = Math.max(340, scrollContainerRef.current.clientWidth * 0.75);
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const toggleHelpful = (id: number) => {
    setHelpfulVotes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="trust" className="py-24 md:py-32 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Superior: Por qué elegir Blackshack */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-light/30 border border-brand-teal/40 rounded-full mb-6 text-brand-dark text-xs font-bold uppercase tracking-wider">
              <BadgeCheck size={16} className="text-brand-dark" />
              {lang === 'es' ? 'Excelencia Comprobada en Cocles' : 'Proven Excellence in Cocles'}
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-black text-brand-dark mb-8 tracking-tight">
              {t.trust.title}
            </h2>
            
            <ul className="space-y-5">
              {t.trust.points.map((point, index) => (
                <li key={index} className="flex items-center gap-4 text-base md:text-lg text-gray-700">
                  <div className="bg-emerald-50 text-emerald-600 p-1.5 rounded-full shrink-0 border border-emerald-100">
                    <CheckCircle size={22} />
                  </div>
                  <span className="font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
            <div className="relative overflow-hidden shadow-md aspect-square">
              <img 
                src="https://i.imgur.com/44U7b4h.jpeg" 
                alt="Professional Surf Action Puerto Viejo" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-brand-dark/10"></div>
            </div>
            <div className="relative overflow-hidden shadow-md aspect-square mt-8">
              <img 
                src="https://i.imgur.com/Vb90GjM.jpeg" 
                alt="Surfer in action Blackshack" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-brand-dark/10"></div>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECCIÓN DE RESEÑAS DE GOOGLE (FLECHAS A LOS LADOS, SIN DESLIZADOR) */}
        {/* ======================================================== */}
        <div className="pt-10 border-t border-gray-150">
          
          {/* Encabezado limpio: Solo logo de Google y nombre de la empresa */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl shadow-2xs shrink-0">
                <GoogleIcon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-display font-black text-brand-dark tracking-tight">
                  BlackShack SurfSchool.CR
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1 font-bold text-brand-dark text-sm">
                    <span>4.9</span>
                    <StarRating rating={5} size={15} />
                  </div>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs font-semibold text-gray-500">
                    {lang === 'es' ? '76 opiniones en Google' : '76 Google reviews'}
                  </span>
                </div>
              </div>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-gray-600 hover:text-brand-dark bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors group self-start sm:self-auto"
            >
              <span>{lang === 'es' ? 'Ver en Google Maps' : 'View on Google Maps'}</span>
              <ExternalLink size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Carrusel con flechas a los lados (izquierda y derecha) */}
          <div className="relative group/carousel px-1 sm:px-2">
            {/* Flecha Izquierda a un lado */}
            <button
              type="button"
              onClick={() => scrollReviews('left')}
              aria-label={lang === 'es' ? 'Anterior opinión' : 'Previous review'}
              className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full border border-gray-250 bg-white/95 hover:bg-brand-dark hover:text-white hover:border-brand-dark transition-all flex items-center justify-center text-gray-800 shadow-lg cursor-pointer active:scale-95"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Flecha Derecha al otro lado */}
            <button
              type="button"
              onClick={() => scrollReviews('right')}
              aria-label={lang === 'es' ? 'Siguiente opinión' : 'Next review'}
              className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full border border-gray-250 bg-white/95 hover:bg-brand-dark hover:text-white hover:border-brand-dark transition-all flex items-center justify-center text-gray-800 shadow-lg cursor-pointer active:scale-95"
            >
              <ChevronRight size={22} />
            </button>

            {/* Contenedor horizontal sin deslizador visible */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto py-2 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              {GOOGLE_REVIEWS_DATA.map(review => {
                const hasVoted = helpfulVotes[review.id];
                const helpfulTotal = review.helpfulCount + (hasVoted ? 1 : 0);

                return (
                  <div
                    key={review.id}
                    className="w-[290px] sm:w-[340px] md:w-[370px] shrink-0 snap-start bg-white p-6 border border-gray-200 hover:border-brand-teal/50 transition-colors shadow-2xs hover:shadow-md flex flex-col justify-between rounded-none"
                  >
                    <div>
                      {/* Header de la reseña: Nombre y logo de Google (sin fotos de perfil ni etiquetas) */}
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <h4 className="text-base font-bold text-brand-dark">
                          {review.author}
                        </h4>

                        <div className="p-1.5 bg-gray-50 rounded-full shrink-0" title="Google Review">
                          <GoogleIcon className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Calificación en estrellas y fecha */}
                      <div className="flex items-center justify-between mb-3 text-xs">
                        <StarRating rating={review.rating} size={15} />
                        <span className="text-gray-400 font-medium">
                          {lang === 'es' ? review.date.es : review.date.en}
                        </span>
                      </div>

                      {/* Tag de la experiencia */}
                      <div className="mb-3">
                        <span className="inline-block px-2.5 py-0.5 bg-brand-gray text-brand-dark text-[11px] font-bold uppercase tracking-wider border border-gray-100">
                          {lang === 'es' ? review.tag.es : review.tag.en}
                        </span>
                      </div>

                      {/* Texto de la reseña (Solo texto) */}
                      <p className="text-gray-600 text-sm font-light leading-relaxed">
                        "{lang === 'es' ? review.text.es : review.text.en}"
                      </p>
                    </div>

                    {/* Footer de la tarjeta: Botón Útil */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 mt-5">
                      <button
                        type="button"
                        onClick={() => toggleHelpful(review.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded transition-all cursor-pointer ${
                          hasVoted 
                            ? 'bg-brand-teal/20 text-brand-dark font-bold' 
                            : 'hover:bg-gray-100 text-gray-500'
                        }`}
                      >
                        <ThumbsUp size={13} className={hasVoted ? 'fill-brand-dark text-brand-dark' : ''} />
                        <span>{lang === 'es' ? 'Útil' : 'Helpful'}</span>
                        <span className="font-mono text-[11px]">({helpfulTotal})</span>
                      </button>

                      <span className="text-[11px] text-gray-400">
                        Google Maps
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Trust;

