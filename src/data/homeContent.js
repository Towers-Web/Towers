import pais from '../config/pais.js'

export const defaultHomeContent = {
  announcementText: '',
  announcementActive: false,
  hero: {
    titleLine1: 'Aprende un idioma',
    titleLine2: 'para usarlo donde',
    titleLine3: 'realmente importa.',
    description: 'Aprende inglés y otros idiomas a través de clases interactivas, profesores preparados y experiencias que llevan el idioma a situaciones reales.',
    primaryCta: 'Encuentra tu programa',
    secondaryCta: 'Regístrate para tu clase gratuita',
    levelTestCta: 'Descubre tu nivel gratis',
    mediaType: 'image',
    image: '/images/home/hero.webp',
    imageAlt: 'El mejor lugar para aprender y crecer, con una estudiante y el Big Ben',
    videoUrl: '',
  },
  faqs: [
    { icon: 'ⓘ', question: '¿Cómo sé qué nivel de idioma tengo?', answer: 'Puedes comenzar con una prueba de nivel para identificar tu punto de partida y orientarte hacia el programa más adecuado. El proceso exacto de evaluación y entrega de resultados debe confirmarse con TOWERS.' },
    { icon: '♡', question: '¿Qué idiomas puedo estudiar en TOWERS?', answer: 'En TOWERS puedes estudiar inglés, francés, portugués y alemán. También puedes consultar con un asesor la disponibilidad del programa de italiano.' },
    { icon: '⚷', question: '¿Qué modalidades de estudio están disponibles?', answer: (pais.textos.faqModalidades || 'TOWERS cuenta con opciones presencial, online e híbrida, además de programas empresariales. La disponibilidad puede variar según el idioma o programa, por lo que conviene consultar con un asesor.') },
    { icon: '♙', question: '¿Cómo funciona la metodología de TOWERS?', answer: 'El enfoque se basa en la interacción y en el desarrollo de las cuatro habilidades: escucha, habla, lectura y escritura. Practicarás el idioma en diferentes situaciones, no solo teoría.' },
    { icon: '✎', question: '¿Cómo puedo matricularme?', answer: 'Puedes iniciar el proceso hablando con un asesor por WhatsApp. El equipo te orientará sobre el programa, modalidad, disponibilidad y proceso de matrícula. El pago se gestiona posteriormente según las opciones disponibles.' },
  ],
  communitySlides: [
    { id: 'community-1', image: '/images/classroom/DSC06683.webp', title: 'Aprendizaje acompañado', description: 'Cada estudiante cuenta con orientación durante su proceso y oportunidades para practicar lo aprendido. Así, cada clase se convierte en un espacio para participar, resolver dudas y ganar confianza.' },
    { id: 'community-2', image: '/images/classroom/DSC06700.webp', title: 'Práctica en el aula', description: 'Las actividades guiadas conectan los temas de clase con situaciones cotidianas. Escuchar, conversar y trabajar con el idioma ayuda a construir el aprendizaje con práctica constante.' },
    { id: 'community-3', image: '/images/classroom/DSC06667.webp', title: 'Una comunidad que aprende', description: 'En Towers, aprender también significa compartir el aula con otras personas, participar y descubrir nuevas formas de comunicarse. Cada encuentro suma experiencias al camino de aprender un idioma.' },
  ],
}
