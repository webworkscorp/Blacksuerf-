export interface GoogleReviewItem {
  id: number;
  author: string;
  avatar: string;
  isLocalGuide?: boolean;
  reviewsCount?: number;
  rating: number;
  date: { es: string; en: string };
  category: 'beginner' | 'family' | 'intermediate' | 'private' | 'group';
  tag: { es: string; en: string };
  text: { es: string; en: string };
  photo?: string;
  photoCaption?: { es: string; en: string };
  helpfulCount: number;
}

export const GOOGLE_REVIEWS_DATA: GoogleReviewItem[] = [
  {
    id: 1,
    author: "Sarah Jenkins",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 38,
    rating: 5,
    date: { es: "Hace 1 semana", en: "1 week ago" },
    category: "beginner",
    tag: { es: "Lección Principiante en Cocles", en: "Beginner Lesson in Cocles" },
    text: {
      es: "¡Increíble experiencia! Nunca antes me había subido a una tabla de surf y gracias a Ronald y su equipo logré ponerme de pie en mi primera ola. Su paciencia, técnica en la arena y calma en el agua te hacen sentir 100% segura. Totalmente recomendado en Puerto Viejo.",
      en: "Incredible experience! I had never stood on a surfboard before, and thanks to Ronald and his crew I stood up on my very first wave. His patience, sand theory, and calm energy in the water made me feel 100% safe. Highly recommended in Puerto Viejo!"
    },
    photo: "https://i.imgur.com/63IhmRS.jpeg",
    photoCaption: { es: "Primera ola en Playa Cocles", en: "First wave at Playa Cocles" },
    helpfulCount: 14
  },
  {
    id: 2,
    author: "Markus Weber",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 22,
    rating: 5,
    date: { es: "Hace 2 semanas", en: "2 weeks ago" },
    category: "intermediate",
    tag: { es: "Coaching Intermedio", en: "Intermediate Coaching" },
    text: {
      es: "Llevo 3 años surfeando pero estaba atascado en la transición a olas verdes. Ronald es un surfista local de 4ta generación con un conocimiento enciclopédico de las corrientes y picos de Cocles. En 2 horas mejoré mi lectura y mi remada como en ningún otro curso.",
      en: "I've been surfing for 3 years but was stuck on the transition to green waves. Ronald is a 4th-generation local surfer with encyclopedic knowledge of Cocles reef and sandbars. In 2 hours my wave reading and paddling improved more than ever."
    },
    helpfulCount: 9
  },
  {
    id: 3,
    author: "Camila Rodríguez & Familia",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: false,
    reviewsCount: 7,
    rating: 5,
    date: { es: "Hace 3 semanas", en: "3 weeks ago" },
    category: "family",
    tag: { es: "Clase Familiar con Niños", en: "Family Lesson with Kids" },
    text: {
      es: "Vinimos desde San José con nuestros dos hijos (8 y 11 años). Los instructores de BlackShack tuvieron un trato dulce, profesional y extremadamente seguro. Los chicos salieron del agua con una sonrisa de oreja a oreja. El transporte desde nuestro hotel funcionó puntual.",
      en: "We came from San José with our two kids (ages 8 and 11). The BlackShack coaches were gentle, professional, and took safety as top priority. The kids stepped out of the water smiling ear to ear. Hotel pickup was right on time."
    },
    photo: "https://i.imgur.com/fHJiwl2.jpeg",
    photoCaption: { es: "Nuestra familia lista en la playa", en: "Our family ready on the beach" },
    helpfulCount: 18
  },
  {
    id: 4,
    author: "David Miller",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 45,
    rating: 5,
    date: { es: "Hace 1 mes", en: "1 month ago" },
    category: "beginner",
    tag: { es: "Primera Vez en Costa Rica", en: "First Time in Costa Rica" },
    text: {
      es: "El mejor dinero invertido en todo nuestro viaje por el Caribe sur. Ronald explica no solo cómo surfear sino la biología marina y el respeto al océano. Las tablas son de alta gama y están en estado impecable. Si estás en Puerto Viejo, no busques otra escuela.",
      en: "Best money spent on our entire South Caribbean trip. Ronald explains not only how to surf, but marine biology and deep respect for the ocean. The boards are high quality and well maintained. If you're in Puerto Viejo, look no further."
    },
    helpfulCount: 11
  },
  {
    id: 5,
    author: "Elena & Lucas Bouchard",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: false,
    reviewsCount: 14,
    rating: 5,
    date: { es: "Hace 1 mes", en: "1 month ago" },
    category: "private",
    tag: { es: "Sesión en Pareja", en: "Couples Session" },
    text: {
      es: "Reservamos por WhatsApp de forma muy sencilla. Ronald nos atendió personalmente en Playa Cocles. Ambos éramos principiantes y terminamos surfeando olas completas. Las fotos y videos que nos mostraron después fueron un detalle genial. ¡Pura Vida!",
      en: "We booked easily over WhatsApp. Ronald welcomed us personally at Playa Cocles. Both of us were complete beginners and ended up riding full waves all session. The video feedback afterwards was brilliant. Pura Vida!"
    },
    photo: "https://i.imgur.com/bdOAJC5.jpeg",
    photoCaption: { es: "Instrucción técnica en el agua", en: "Technical instruction in the water" },
    helpfulCount: 8
  },
  {
    id: 6,
    author: "Mateo Silveira",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 19,
    rating: 5,
    date: { es: "Hace 1 mes", en: "1 month ago" },
    category: "intermediate",
    tag: { es: "Coaching Avanzado & Lectura", en: "Advanced Coaching & Reading" },
    text: {
      es: "Ronald es una leyenda en la costa de Talamanca. Verlo leer las olas y explicar la física de las rompientes es fascinante. Me corrigió la posición de los pies y cómo generar velocidad en la pared. Clases con pedagogía real.",
      en: "Ronald is a true legend on the Talamanca coast. Watching him read waves and break down the mechanics of the break is fascinating. He fixed my foot placement and speed generation on the open face. Genuine pedagogy."
    },
    helpfulCount: 12
  },
  {
    id: 7,
    author: "Jessica Vance",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 29,
    rating: 5,
    date: { es: "Hace 2 meses", en: "2 months ago" },
    category: "private",
    tag: { es: "Clase Privada 1 a 1", en: "Private 1-on-1 Lesson" },
    text: {
      es: "Hice la clase privada de 2 horas. Valió cada centavo. La atención fue 100% personalizada y Ronald estuvo empujándome en las olas ideales y dándome feedback inmediato. Me sentí completamente cuidada y segura.",
      en: "Took the 2-hour private lesson. Worth every penny. The attention was 100% dedicated, and Ronald caught the best peaks with me and gave instant feedback. Felt completely supported and safe throughout."
    },
    helpfulCount: 7
  },
  {
    id: 8,
    author: "Tobias Lindqvist",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: false,
    reviewsCount: 11,
    rating: 5,
    date: { es: "Hace 2 meses", en: "2 months ago" },
    category: "group",
    tag: { es: "Grupo de 5 Amigos", en: "Group of 5 Friends" },
    text: {
      es: "Éramos un grupo de 5 y nos asignaron 2 instructores para mantener el ratio pequeño. El nivel de atención fue excepcional, todos logramos pararnos y disfrutar al máximo. Buena vibra caribeña combinada con seriedad profesional.",
      en: "We were a group of 5 and they assigned 2 coaches to keep the student-to-guide ratio small. The level of care was outstanding; all five of us stood up and had a blast. Authentic Caribbean vibe combined with serious professionalism."
    },
    photo: "https://i.imgur.com/G1mKgjW.jpeg",
    photoCaption: { es: "Sesión en Playa Cocles", en: "Playa Cocles session" },
    helpfulCount: 16
  },
  {
    id: 9,
    author: "Sofía Calderón M.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: false,
    reviewsCount: 5,
    rating: 5,
    date: { es: "Hace 2 meses", en: "2 months ago" },
    category: "beginner",
    tag: { es: "Superando el Miedo al Mar", en: "Overcoming Ocean Fear" },
    text: {
      es: "Tenía mucho miedo a las olas y me daba pena intentarlo. Ronald y su equipo tienen una empatía enorme. Me explicaron las corrientes de Cocles, practicamos en la arena y cuando entramos al agua todo fluyó natural. ¡Fue el momento más lindo de mis vacaciones!",
      en: "I was terrified of waves and embarrassed to try. Ronald and his team have tremendous empathy. They explained Cocles currents, we practiced in the sand, and when we hit the water everything felt natural. Best highlight of my trip!"
    },
    helpfulCount: 21
  },
  {
    id: 10,
    author: "Michael Chang",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 52,
    rating: 5,
    date: { es: "Hace 3 meses", en: "3 months ago" },
    category: "beginner",
    tag: { es: "Principiante Adulto", en: "Adult Beginner" },
    text: {
      es: "Tengo 46 años y nunca había surfeado. Ronald es un maestro paciente que sabe descomponer los movimientos para que cualquier persona entienda la biomecánica. Las instalaciones y el transporte desde Punta Uva fueron impecables.",
      en: "I'm 46 and had never surfed. Ronald is a patient instructor who breaks down the biomechanics so anyone can understand. The gear and hotel transfer from Punta Uva were seamless."
    },
    helpfulCount: 10
  },
  {
    id: 11,
    author: "Laura & Ben Cooper",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 16,
    rating: 5,
    date: { es: "Hace 3 meses", en: "3 months ago" },
    category: "private",
    tag: { es: "Paquete de 3 Días", en: "3-Day Surf Package" },
    text: {
      es: "Reservamos 3 sesiones durante nuestra estancia en Puerto Viejo. Al tercer día ya estábamos tomando olas verdes sin ayuda. El equipo completo de BlackShack es súper cálido y respetuoso. Volveremos el próximo año sin duda.",
      en: "We booked 3 sessions during our stay in Puerto Viejo. By day three we were catching green waves unassisted. The entire BlackShack crew is warm, authentic, and respectful. We'll be back next year for sure."
    },
    photo: "https://i.imgur.com/44U7b4h.jpeg",
    photoCaption: { es: "Surfeando en Cocles", en: "Surfing in Cocles" },
    helpfulCount: 13
  },
  {
    id: 12,
    author: "Guillermo Fonseca R.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: false,
    reviewsCount: 8,
    rating: 5,
    date: { es: "Hace 3 meses", en: "3 months ago" },
    category: "intermediate",
    tag: { es: "Nivel Intermedio Nacional", en: "Intermediate National Surfer" },
    text: {
      es: "Es la segunda vez que entreno con Ronald en Cocles. Lo que más destaco es que no te empuja a cualquier ola comercial, te enseña a leer el mar por ti mismo. Gran profesional costarricense.",
      en: "Second time training with Ronald at Cocles. What stands out is he doesn't just push you on commercial whitewash—he teaches you how to read the ocean yourself. Outstanding Costa Rican pro."
    },
    helpfulCount: 6
  },
  {
    id: 13,
    author: "Hannah Schmidt",
    avatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 31,
    rating: 5,
    date: { es: "Hace 4 meses", en: "4 months ago" },
    category: "beginner",
    tag: { es: "Turista en Solitario", en: "Solo Traveler" },
    text: {
      es: "Como viajera sola en Costa Rica, busco lugares donde me sienta respetada y cuidada. BlackShack fue una experiencia de 10 estrellas. Ronald habla inglés y español fluido, y toda la vibra fue de pura armonía y alegría.",
      en: "As a solo female traveler in Costa Rica, I always look for reputable schools where I feel safe and respected. BlackShack was a 10-star experience. Ronald speaks fluent English and Spanish, and the vibe was pure harmony and joy."
    },
    helpfulCount: 15
  },
  {
    id: 14,
    author: "Carlos Méndez & Sobrinos",
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: false,
    reviewsCount: 12,
    rating: 5,
    date: { es: "Hace 4 meses", en: "4 months ago" },
    category: "family",
    tag: { es: "Clase para Adolescentes", en: "Teenagers Surf Class" },
    text: {
      es: "Llevé a mis dos sobrinos de 14 y 16 años. Los instructores conectaron con ellos al instante. Mucha energía positiva, disciplina en el mar y una lección que no van a olvidar. Todo el equipo y los transportes de primera.",
      en: "Brought my two nephews (14 and 16). The instructors connected with them instantly. Great positive energy, ocean discipline, and an unforgettable lesson. Gear and logistics were first class."
    },
    photo: "https://i.imgur.com/Vb90GjM.jpeg",
    photoCaption: { es: "Acción en el agua con el equipo", en: "Water action with the team" },
    helpfulCount: 9
  },
  {
    id: 15,
    author: "Emma Watson G.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 24,
    rating: 5,
    date: { es: "Hace 4 meses", en: "4 months ago" },
    category: "beginner",
    tag: { es: "Primera Lección de Surf", en: "First Surf Lesson" },
    text: {
      es: "¡Completamente enamorada del surf después de esta clase! Ronald te hace sentir en casa y te transmite su amor por el océano y la naturaleza caribeña. Nunca pensé que lograría pararme tantas veces.",
      en: "Completely in love with surfing after this lesson! Ronald makes you feel right at home and shares his passion for the ocean and Caribbean ecology. Never thought I'd stand up so many times!"
    },
    helpfulCount: 11
  },
  {
    id: 16,
    author: "Diego Morales",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: false,
    reviewsCount: 9,
    rating: 5,
    date: { es: "Hace 5 meses", en: "5 months ago" },
    category: "intermediate",
    tag: { es: "Perfeccionamiento Técnico", en: "Technical Refinement" },
    text: {
      es: "Lo mejor de BlackShack es el ratio: éramos solo 2 personas con el instructor. Eso te garantiza que cada ola es analizada y corregida. Se nota que Ronald lleva toda la vida en este mar.",
      en: "Best part about BlackShack is the ratio: just 2 of us with the instructor. That guarantees every wave is analyzed and coached. You can tell Ronald has spent his entire life in this sea."
    },
    helpfulCount: 7
  },
  {
    id: 17,
    author: "Chloe & Arthur Dubois",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 37,
    rating: 5,
    date: { es: "Hace 5 meses", en: "5 months ago" },
    category: "private",
    tag: { es: "Luna de Miel en Puerto Viejo", en: "Honeymoon in Puerto Viejo" },
    text: {
      es: "Durante nuestra luna de miel en Costa Rica, queríamos una clase de surf auténtica y no comercial. BlackShack superó todas las expectativas. Ronald es genuino, amable y un instructor de clase mundial.",
      en: "During our honeymoon in Costa Rica, we wanted an authentic, non-commercial surf lesson. BlackShack exceeded all expectations. Ronald is genuine, kind, and a world-class surf instructor."
    },
    helpfulCount: 14
  },
  {
    id: 18,
    author: "Robert Hayes",
    avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 63,
    rating: 5,
    date: { es: "Hace 5 meses", en: "5 months ago" },
    category: "beginner",
    tag: { es: "Lección en Playa Cocles", en: "Playa Cocles Lesson" },
    text: {
      es: "Excelente equipo y tablas seguras. El enfoque en la seguridad marina y las corrientes locales es lo que hace que BlackShack destaque sobre las demás escuelas. Ronald Brown es un profesional con mayúsculas.",
      en: "Outstanding equipment and safe boards. The strong emphasis on ocean safety and local currents sets BlackShack apart from other schools. Ronald Brown is a consummate professional."
    },
    helpfulCount: 8
  },
  {
    id: 19,
    author: "Valeria Mora C.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: false,
    reviewsCount: 6,
    rating: 5,
    date: { es: "Hace 6 meses", en: "6 months ago" },
    category: "beginner",
    tag: { es: "Amor por el Océano", en: "Love for the Ocean" },
    text: {
      es: "La filosofía de Ronald sobre proteger los océanos y entender la biología del mar mientras aprendes a surfear me conmovió. No es solo una clase de surf, es una experiencia transformadora en Puerto Viejo.",
      en: "Ronald's philosophy of protecting the oceans and understanding marine biology while learning to surf deeply touched me. It's not just a surf class, it's a transformative Puerto Viejo experience."
    },
    helpfulCount: 19
  },
  {
    id: 20,
    author: "Patrick O'Connor",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80",
    isLocalGuide: true,
    reviewsCount: 41,
    rating: 5,
    date: { es: "Hace 6 meses", en: "6 months ago" },
    category: "group",
    tag: { es: "Grupo de Surfistas", en: "Surfers Group" },
    text: {
      es: "Lecciones de primera calidad en Playa Cocles. Ronald y su equipo te llevan al spot adecuado según la marea. Tablas excelentes, transporte impecable y la mejor vibra tica.",
      en: "Top-notch lessons at Playa Cocles. Ronald and his crew take you to the right break according to the tide. Excellent boards, punctual transport, and the best Tico vibes."
    },
    photo: "https://i.imgur.com/v0QXl3G.jpeg",
    photoCaption: { es: "Condiciones perfectas en Cocles", en: "Perfect conditions at Cocles" },
    helpfulCount: 17
  }
];
