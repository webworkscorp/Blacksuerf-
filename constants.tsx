
import React, { createContext, useContext } from 'react';
import { 
  Users, 
  Target, 
  Award, 
  BookOpen,
  Waves,
  Truck,
  Apple,
  MapPin,
  Clock,
  Mail
} from 'lucide-react';

export type Language = 'es' | 'en';

export const BRAND = {
  name: "Blackshack Surf School CR",
  location: "Playa Cocles, Puerto Viejo, Limón, Costa Rica 70403",
  whatsapp: "https://wa.me/50671069930",
  whatsappNumber: "+506 7106 9930",
  email: "info@blackshacksurfschool.com",
  hours: "7:00 am - 5:00 pm",
  facebookUrl: "https://www.facebook.com/share/1AVTfrWCW2/?mibextid=wwXIfr",
  instagram: "@blackshack_surf_school.cr",
  instagramUrl: "https://instagram.com/blackshack_surf_school.cr"
};

export const TRANSLATIONS = {
  es: {
    nav: [
      { label: 'Sobre Ronald', href: '#about' },
      { label: 'Clases y Playas', href: '#services' },
      { label: 'Testimonios', href: '#trust' },
      { label: 'Blog', href: '/blog.html' },
      { label: 'Reservar', href: '#booking' },
    ],
    hero: {
      title: "BIENVENIDO A VIVIR EL",
      titleAccent: "REGALO DEL SURF.",
      description: "Instrucción técnica y experiencia cultural con surfistas locales de cuarta generación en el Caribe sur de Costa Rica.",
      cta: "RESERVAR CLASE"
    },
    about: {
      tag: "Sobre la Escuela",
      title: "Ronald Brown & Equipo: Pasión, Herencia y Técnica.",
      description: "Blackshack es una escuela profesional dirigida por Ronald Brown, surfista de cuarta generación con más de 30 años de experiencia, respaldado por un equipo de instructores profesionales con su misma trayectoria, experiencia y pasión por el surf. No se trata de un solo instructor: detrás hay un equipo completo de profesionales locales calificados con la misma experiencia en el mar, garantizando seguridad, técnica y atención personalizada en cada sesión.",
      philosophyTitle: "Nuestra Filosofía y Metas",
      philosophy: "nuestra filosofía y metas en blackshack surfschool es compartir el conocimiento y amor por esta disciplina que nos llena tanto de buenas vibras y armonia de vida conectados con la naturaleza en un entorno con la natural trasmitiendo una conexión en armonía con el mar y su biología para preservar y proteger los océanos en conjunción con el amor al surfing",
      stats: [
        { value: "30+", label: "Años de experiencia" },
        { value: "4ta", label: "Generación surfista" }
      ],
      features: [
        { title: "Equipo de Profesionales", desc: "Varios instructores altamente calificados con la misma experiencia y pasión por la enseñanza en el agua." },
        { title: "Conexión y Respeto", desc: "Profundo conocimiento de corrientes, biodiversidad marina y cultura de Puerto Viejo." }
      ]
    },
    services: {
      tag: "Tarifas Profesionales",
      title: "Planes y Lecciones de Surf",
      description: "Instrucción técnica en Playa Cocles, Punta Uva y spots según las condiciones del mar. Grupos reducidos con un máximo de 3 alumnos por instructor para garantizar tu seguridad y evolución rápida.",
      pricing: [
        {
          id: "beginner",
          level: "Principiante",
          title: "Lecciones Principiantes",
          price: "$65",
          unit: "por persona",
          duration: "Sesión 2 Horas",
          tag: "Principiante",
          featured: false,
          description: "Ideal para iniciarse desde cero.",
          features: [],
          cta: "Reservar"
        },
        {
          id: "intermediate",
          level: "Intermedio",
          title: "Lecciones Intermedias",
          price: "$75",
          unit: "por persona",
          duration: "Sesión 2 Horas",
          tag: "Más Popular",
          featured: true,
          description: "Transición al line-up y olas abiertas.",
          features: [],
          cta: "Reservar"
        },
        {
          id: "advanced",
          level: "Avanzado",
          title: "Lecciones Avanzadas",
          price: "$80",
          unit: "por persona",
          duration: "Sesión 2 Horas",
          tag: "Avanzado",
          featured: false,
          description: "Coaching técnico y alto rendimiento.",
          features: [],
          cta: "Reservar"
        }
      ],
      inclusions: [
        { label: "Tabla y Leash Profesional", icon: <Waves size={18} /> },
        { label: "Instrucción Técnica Certificada", icon: <Award size={18} /> },
        { label: "Transporte Cercano Incluido", icon: <Truck size={18} /> },
        { label: "Máx 3 Alumnos por Instructor", icon: <Users size={18} /> }
      ],
      items: [
        {
          name: "Principiantes",
          description: "No necesitas saber nadar. Te enseñamos seguridad, técnica en arena y te ponemos de pie en tu primera sesión.",
          icon: <BookOpen className="w-8 h-8" />
        },
        {
          name: "Intermedios",
          description: "Mejora tu lectura de olas y técnica de remada con un guía que ha viajado por las mejores olas del mundo.",
          icon: <Target className="w-8 h-8" />
        },
        {
          name: "Grupos Grandes",
          description: "Capacidad para grupos de hasta 20 personas, manteniendo la calidad con múltiples instructores locales.",
          icon: <Users className="w-8 h-8" />
        },
        {
          name: "Privadas",
          description: "Atención 1 a 1 con Ronald o nuestro equipo senior para una progresión acelerada y segura.",
          icon: <Award className="w-8 h-8" />
        }
      ]
    },
    process: {
      steps: [
        { step: "01", title: "Contacto", text: "WhatsApp o Email. Abierto todos los días de 7:00 am a 5:00 pm." },
        { step: "02", title: "Logística", text: "Elegimos la playa (Cocles, Punta Uva...) según el mar y tu nivel." },
        { step: "03", title: "Transporte", text: "Coordinamos tu recogida en hoteles cercanos para tu comodidad." },
        { step: "04", title: "Conexión", text: "Surfea bajo una filosofía de bienestar y respeto por el océano." }
      ]
    },
    trust: {
      title: "Por qué elegir Blackshack",
      points: [
        "Liderada por Ronald Brown, surfista de élite nativo",
        "Enfoque en seguridad y cultura local caribeña",
        "Instructores certificados (máx 3 alumnos/guía)",
        "Equipo profesional (tabla y leash incluidos)",
        "Comunicación excelente en español e inglés"
      ],
      badgeTitle: "Instrucción Profesional",
      badgeDesc: "Más de 30 años de experiencia técnica en el agua.",
      testimonials: [
        { author: "Edgar Arias", text: "Profesional y comprometido con los estudiantes. Muy recomendable." },
        { author: "Birgit S.", text: "Me ayudó a mejorar mis habilidades y volveré el próximo año." },
        { author: "Christine Ha", text: "Reconfortante para principiantes, comunicación excelente en inglés." }
      ]
    },
    booking: {
      tag: "Reserva tu sesión",
      title: "¿Surfeamos hoy?",
      labelName: "Nombre",
      labelLevel: "Nivel",
      labelDetails: "Detalles breves",
      placeholderName: "Escribe tu nombre",
      placeholderDetails: "Dinos cuántos son y en qué hotel se hospedan...",
      levels: ["Principiante ($65 / persona)", "Intermedio ($75 / persona)", "Avanzado ($80 / persona)", "Clase Privada 1 a 1", "Grupo Grande (+4 personas)"],
      cta: "ENVIAR RESERVA",
      successTitle: "¡Casi listo!",
      successDesc: "Hemos preparado tu mensaje. Revisa tu WhatsApp y presiona 'Enviar'.",
      back: "VOLVER AL FORMULARIO"
    },
    footer: {
      desc: "Blackshack Surf School: Instrucción técnica, experiencia cultural y conexión con el océano en Puerto Viejo.",
      contact: "Contacto & Horarios"
    }
  },
  en: {
    nav: [
      { label: 'About Ronald', href: '#about' },
      { label: 'Classes & Spots', href: '#services' },
      { label: 'Testimonials', href: '#trust' },
      { label: 'Blog', href: '/blog.html' },
      { label: 'Book now', href: '#booking' },
    ],
    hero: {
      title: "WELCOME TO THE",
      titleAccent: "GIFT OF SURFING.",
      description: "Technical instruction and cultural experience with 4th generation local surfers in the South Caribbean of Costa Rica.",
      cta: "BOOK A LESSON"
    },
    about: {
      tag: "About the School",
      title: "Ronald Brown & Team: Passion, Heritage & Technique.",
      description: "Blackshack is a professional school led by Ronald Brown, a Puerto Viejo native with 30+ years of experience and a 4th-generation surfer, backed by an elite team of qualified local instructors sharing that same extensive background and passion. Beyond Ronald, our full team of certified coaches brings deep knowledge of the ocean, safety, technique, and personalized guidance to every session.",
      philosophyTitle: "Our Philosophy & Goals",
      philosophy: "Our philosophy and goals at Blackshack Surf School is to share the knowledge and love for this discipline that fills us with good vibes and harmony of life connected with nature in a natural setting, transmitting a harmonious connection with the sea and its biology to preserve and protect the oceans in conjunction with the love of surfing.",
      stats: [
        { value: "30+", label: "Years of Experience" },
        { value: "4th", label: "Gen Surfers" }
      ],
      features: [
        { title: "Team of Professionals", desc: "A qualified team of local instructors sharing decades of oceanic experience and passion." },
        { title: "Connection & Respect", desc: "Deep knowledge of Caribbean currents, marine biology, and Puerto Viejo culture." }
      ]
    },
    services: {
      tag: "Professional Rates",
      title: "Surf Plans & Lessons",
      description: "Technical coaching at Playa Cocles, Punta Uva, and local breaks according to ocean conditions. Small groups with a maximum of 3 students per instructor for safety and rapid progression.",
      pricing: [
        {
          id: "beginner",
          level: "Beginner",
          title: "Beginner Lessons",
          price: "$65",
          unit: "per person",
          duration: "2-Hour Session",
          tag: "Beginner",
          featured: false,
          description: "Ideal for starting from scratch.",
          features: [],
          cta: "Book"
        },
        {
          id: "intermediate",
          level: "Intermediate",
          title: "Intermediate Lessons",
          price: "$75",
          unit: "per person",
          duration: "2-Hour Session",
          tag: "Most Popular",
          featured: true,
          description: "Transition to lineup & open faces.",
          features: [],
          cta: "Book"
        },
        {
          id: "advanced",
          level: "Advanced",
          title: "Advanced Lessons",
          price: "$80",
          unit: "per person",
          duration: "2-Hour Session",
          tag: "Advanced",
          featured: false,
          description: "Technical coaching & high performance.",
          features: [],
          cta: "Book"
        }
      ],
      inclusions: [
        { label: "Pro Board & Leash Included", icon: <Waves size={18} /> },
        { label: "Certified Technical Coaching", icon: <Award size={18} /> },
        { label: "Nearby Hotel Transport Included", icon: <Truck size={18} /> },
        { label: "Max 3 Students Per Guide", icon: <Users size={18} /> }
      ],
      items: [
        {
          name: "Beginners",
          description: "No swimming skills required. We teach safety, sand technique, and get you standing on your first session.",
          icon: <BookOpen className="w-8 h-8" />
        },
        {
          name: "Intermediates",
          description: "Improve your wave reading and paddling technique with a guide who has traveled the world's best waves.",
          icon: <Target className="w-8 h-8" />
        },
        {
          name: "Large Groups",
          description: "Capacity for groups up to 20 people, maintaining quality with multiple local instructors.",
          icon: <Users className="w-8 h-8" />
        },
        {
          name: "Private Lessons",
          description: "1-on-1 attention with Ronald or our senior team for fast and safe progression.",
          icon: <Award className="w-8 h-8" />
        }
      ]
    },
    process: {
      steps: [
        { step: "01", title: "Contact", text: "WhatsApp or Email. Open daily from 7:00 am to 5:00 pm." },
        { step: "02", title: "Logistics", text: "We pick the spot (Cocles, Punta Uva...) based on conditions and your level." },
        { step: "03", title: "Transport", text: "We coordinate pickup at nearby hotels for your convenience." },
        { step: "04", title: "Connection", text: "Surf under a philosophy of wellness and respect for the ocean." }
      ]
    },
    trust: {
      title: "Why choose Blackshack",
      points: [
        "Led by Ronald Brown, elite native surfer",
        "Focus on safety and local Caribbean culture",
        "Certified instructors (max 3 students/guide)",
        "Professional gear (board and leash included)",
        "Excellent communication in Spanish and English"
      ],
      badgeTitle: "Professional Coaching",
      badgeDesc: "Over 30 years of technical experience in the water.",
      testimonials: [
        { author: "Edgar Arias", text: "Professional and committed to students. Highly recommended." },
        { author: "Birgit S.", text: "He helped me improve my skills and I will return next year." },
        { author: "Christine Ha", text: "Reassuring for beginners, excellent communication in English." }
      ]
    },
    booking: {
      tag: "Book your session",
      title: "Shall we surf today?",
      labelName: "Name",
      labelLevel: "Level",
      labelDetails: "Short details",
      placeholderName: "Enter your name",
      placeholderDetails: "Tell us group size and where you are staying...",
      levels: ["Beginner ($65 / person)", "Intermediate ($75 / person)", "Advanced ($80 / person)", "Private 1-on-1 Lesson", "Large Group (+4 people)"],
      cta: "SEND BOOKING",
      successTitle: "Almost ready!",
      successDesc: "We've prepared your message. Check your WhatsApp and press 'Send'.",
      back: "BACK TO FORM"
    },
    footer: {
      desc: "Blackshack Surf School: Technical instruction, cultural experience, and connection with the ocean in Puerto Viejo.",
      contact: "Contact & Hours"
    }
  }
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof TRANSLATIONS.es;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
