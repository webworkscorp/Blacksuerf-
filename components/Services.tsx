import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage, BRAND } from '../constants.tsx';
import { trackPurchaseConversion } from '../utils/analytics.ts';

const LoopingVideo: React.FC<{ src: string; className?: string }> = ({ src, className }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, [src]);

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
};

const Services: React.FC = () => {
  const { t, lang } = useLanguage();

  const getWhatsAppBookingUrl = (lessonTitle: string, price: string, unit: string) => {
    const text = lang === 'es'
      ? `Hola Ronald! 👋 Me gustaría reservar la sesión: *${lessonTitle}* (${price} ${unit}).`
      : `Hi Ronald! 👋 I would like to book the session: *${lessonTitle}* (${price} ${unit}).`;
    return `${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-brand-gray border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h4 className="text-brand-accent font-bold uppercase tracking-[0.25em] text-xs mb-3">
            {t.services.tag}
          </h4>
          <h2 className="text-4xl md:text-5xl font-display font-black text-brand-dark tracking-tight">
            {t.services.title}
          </h2>
        </div>

        {/* 3 Brief & Focused Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 items-stretch">
          {t.services.pricing.map((plan) => {
            const isFeatured = plan.featured;
            const bookingUrl = getWhatsAppBookingUrl(plan.title, plan.price, plan.unit);

            return (
              <div 
                key={plan.id}
                className={`relative p-8 md:p-10 flex flex-col justify-between transition-all duration-300 ${
                  isFeatured 
                    ? 'bg-brand-dark text-white shadow-2xl border-2 border-brand-teal ring-4 ring-brand-teal/20 md:-translate-y-2' 
                    : 'bg-white text-brand-dark shadow-sm hover:shadow-lg border border-gray-200'
                }`}
              >
                {/* Featured Badge */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-teal text-brand-dark text-[10px] font-black uppercase tracking-[0.25em] py-1 px-4 shadow-sm flex items-center gap-1.5">
                    <Sparkles size={12} className="text-brand-dark" />
                    {lang === 'es' ? 'Más Popular' : 'Most Popular'}
                  </div>
                )}

                <div>
                  <span className={`text-[11px] font-bold uppercase tracking-[0.25em] block mb-2 ${
                    isFeatured ? 'text-brand-light' : 'text-brand-accent'
                  }`}>
                    {plan.duration}
                  </span>

                  <h3 className={`text-2xl font-display font-bold tracking-tight mb-8 ${
                    isFeatured ? 'text-white' : 'text-brand-dark'
                  }`}>
                    {plan.title}
                  </h3>

                  {/* Price */}
                  <div className="mb-8">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-5xl md:text-6xl font-display font-black tracking-tight ${
                        isFeatured ? 'text-brand-light' : 'text-brand-dark'
                      }`}>
                        {plan.price}
                      </span>
                      <span className={`text-sm font-bold uppercase tracking-wider ${
                        isFeatured ? 'text-gray-300' : 'text-gray-500'
                      }`}>
                        / {plan.unit}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Direct Action */}
                <div>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      const numericPrice = Number(plan.price.replace(/[^0-9.]/g, ''));
                      trackPurchaseConversion({
                        value: Number.isFinite(numericPrice) && numericPrice > 0 ? numericPrice : undefined,
                        currency: 'USD',
                        lessonLevel: plan.level,
                      });
                    }}
                    className={`w-full py-4 px-6 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] transition-all duration-300 group ${
                      isFeatured
                        ? 'bg-brand-light text-brand-dark hover:bg-white active:scale-95'
                        : 'bg-brand-dark text-white hover:bg-brand-accent active:scale-95'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inclusions summary strip */}
        <div className="bg-white p-6 md:p-8 mb-20 border border-gray-200 shadow-sm flex flex-wrap justify-center items-center gap-8 md:gap-14">
          {t.services.inclusions.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="text-brand-accent">
                {item.icon}
              </div>
              <span className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Galería Visual (Sin animaciones) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          <div className="relative overflow-hidden h-[380px] md:h-72">
            <img 
              src="https://i.imgur.com/v0QXl3G.jpeg" 
              alt="Surf Action 1" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-brand-dark/10 pointer-events-none"></div>
          </div>
          
          <div className="relative overflow-hidden h-[380px] md:h-72">
            <img 
              src="https://i.imgur.com/G1mKgjW.jpeg" 
              alt="Surf Action 2" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-brand-dark/10 pointer-events-none"></div>
          </div>

          <div className="relative overflow-hidden h-[380px] md:h-72">
            <img 
              src="https://i.imgur.com/63IhmRS.jpeg" 
              alt="Surf Class 3" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-brand-dark/10 pointer-events-none"></div>
          </div>
        </div>

        {/* Modalidades y Niveles (4 Cards Limpias y Profesionales) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.services.items.map((service, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="text-brand-dark bg-brand-gray p-4 w-fit mb-6">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-3 uppercase tracking-tighter">
                  {service.name}
                </h3>
                <p className="text-gray-500 text-sm font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Videos de Acción (2 Videos en bucle, limpios, sin sonido y sin exceso de texto) */}
        <div className="pt-12 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden h-[340px] md:h-[420px] bg-black">
              <LoopingVideo
                src="/videos/lesson-video-1.mp4"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden h-[340px] md:h-[420px] bg-black">
              <LoopingVideo
                src="/videos/lesson-video-2.mp4"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
