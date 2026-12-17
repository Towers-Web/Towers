// Configuración de Colombia (país por defecto, VITE_PAIS='co').
// Cada valor es el texto, número, URL y ruta que el sitio ya tenía antes de separar los países.
// No cambiar aquí sin avisar: Colombia debe verse igual que siempre.
import { crearLegalColombia } from '../legal/co.js'

export default {
  codigo: 'co',
  nombre: 'Colombia',
  idioma: 'es',
  localidad: 'es-CO',
  tituloSitio: 'Towers | Centro Activo de Idiomas',

  // Moneda e indicativo
  // Modalidades: Colombia tiene sedes, así que ofrece presencial, online e híbrida.
  soloOnline: false,

  moneda: { codigo: 'COP', simbolo: '$', nombre: 'pesos colombianos' },
  indicativo: '+57',

  // Empresa (no hay razón social ni NIT propios en el código actual)
  empresa: { razonSocial: null, identificacionFiscal: null, domicilioLegal: null },

  // Contacto
  contacto: {
    correoGeneral: 'info@towers.edu.co',
    telefonos: [{ value: '+57 324 275 5119', href: 'tel:+573242755119' }],
    correos: [
      { value: 'info@towers.edu.co', href: 'mailto:info@towers.edu.co' },
      {
        label: 'Atención académica:',
        value: 'academico@towers.edu.co',
        href: 'mailto:academico@towers.edu.co',
      },
    ],
  },

  // WhatsApp (número internacional sin +)
  whatsapp: { numero: '573242755119' }, // Cúcuta (sede principal). Antes apuntaba al celular de Usaquén, Bogotá.
  // Ejemplos que se muestran en formularios del panel y de empresas
  ejemplos: {
    whatsappPanel: 'Ejemplo para Colombia: 573001234567.',
    whatsappPanelPlaceholder: '573001234567',
    telefonoEmpresas: 'Ej. +57 311 421-0000',
  },

  // Redes sociales (el icono se resuelve en el Footer por su clave)
  redes: [
    { etiqueta: 'Facebook', href: 'https://www.facebook.com/towersidiomas', icono: 'facebook' },
    { etiqueta: 'Instagram', href: 'https://www.instagram.com/towersidiomas/', icono: 'instagram' },
    { etiqueta: 'TikTok', href: 'https://www.tiktok.com/@towersidiomas', icono: 'tiktok' },
  ],

  // Pie de página
  footer: {
    logoMinisterio: { src: '/images/brand/mineducacion-logo.png', alt: 'Ministerio de Educación Nacional' },
    sedes: [
      {
        value: 'Cúcuta – La Playa',
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Av. 0 #16 90, La Playa, Cúcuta, Norte de Santander')}`,
        external: true,
      },
      {
        value: 'Bogotá – Usaquén',
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Cl. 161 #21-92, Usaquén, Bogotá, Cundinamarca')}`,
        external: true,
      },
      {
        value: 'Bogotá – Kennedy',
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Ac. 26 Sur #71D-77, Kennedy, Bogotá')}`,
        external: true,
      },
      {
        value: 'Bogotá – Engativá (Titán Plaza)',
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Av Cl 80 #70F - 65, Bogotá')}`,
        external: true,
      },
    ],
  },

  // Sede principal (sección «Visítanos» de la portada)
  sedePrincipal: {
    ciudad: 'Cúcuta',
    direccion: 'Av. 0 #16 90, La Playa, Cúcuta, Norte de Santander',
    mostrarMapa: true,
    tituloMapa: 'Mapa de la sede Towers en La Playa, Cúcuta',
    titulo: 'Estamos en Cúcuta',
    texto: 'Te esperamos en nuestra sede de La Playa para orientarte sobre nuestros cursos y ayudarte a encontrar la mejor forma de aprender un idioma.',
  },

  // Sedes por ciudad (página de modalidades). Cambia las rutas de images para actualizar las fotos.
  ciudades: [
    {
      city: 'Cúcuta',
      sedes: [
        {
          id: 'cucuta',
          name: 'Towers La Playa',
          address: 'Av. 0 #16 90, la playa, Cúcuta, Norte de Santander',
          phones: [{ label: 'Cel.', number: '324 275 5119' }],
          images: ['/images/locations/cucuta.webp'],
        },
      ],
    },
    {
      city: 'Bogotá',
      sedes: [
        {
          id: 'bogota-usaquen',
          name: 'Towers Usaquén',
          address: 'Cl. 161 #21-92, Usaquén, Bogotá, Cundinamarca',
          phones: [
            { label: 'Tel.', number: '(601) 432 3390' },
            { label: 'Cel.', number: '301 349 0020' },
          ],
          images: ['/images/locations/usaquen.webp'],
        },
        {
          id: 'bogota-kennedy',
          name: 'Towers Kennedy',
          address: 'Ac. 26 Sur #71D-77, Kennedy, Bogotá',
          phones: [
            { label: 'Tel.', number: '(601) 529 4993' },
            { label: 'Cel.', number: '314 235 5540' },
          ],
          images: ['/images/locations/kennedy.webp'],
        },
        {
          id: 'bogota-engativa-titan-plaza',
          name: 'Towers Engativá Titán Plaza',
          address: 'Av Cl 80 #70F - 65, Bogotá',
          phones: [],
          images: ['/images/locations/engativa.webp'],
        },
      ],
    },
  ],

  // Textos que mencionan la ciudad o el país
  textos: {
    modalidadesPresencial: 'Puedes estudiar presencialmente en nuestra sede en Cúcuta, online en vivo desde donde estés, o combinando ambas. La metodología, los profesores y el enfoque de interacción se mantienen igual.',
    testimoniosModalidades: 'Puedes estudiar presencialmente en la sede de Cúcuta, online en vivo desde donde estés, o combinando ambas. La metodología, los profesores y el enfoque de interacción se mantienen igual.',
  },

  // Empresas aliadas (la sección se oculta si la lista está vacía)
  aliados: [
    { name: 'Convenio empresarial', logo: '/images/partners/enterprise-convenio.webp' },
    { name: 'Oxford University Press', logo: '/images/Logo-empresarial.png' },
    { name: 'Oxford Placement Test', logo: '/images/Logo-empresarial2.png' },
    { name: 'Addi', logo: '/images/partners/addi.webp' },
    { name: 'Sistecrédito', logo: '/images/partners/sistecredito.webp', crop: true },
    { name: 'Universidad del Sinú', logo: '/images/partners/universidad.webp', crop: true },
    { name: 'CENS', logo: '/images/partners/cens.webp', logoClassName: 'h-[72px] w-[72px] object-contain' },
    { name: 'Clínica Machicado', logo: '/images/partners/clinica.svg' },
  ],

  // Prueba de nivel (enlaces de admin.towers.com.co)
  pruebaNivel: {
    ingles: 'https://admin.towers.com.co/quiz/link/placement_test',
    frances: 'https://admin.towers.com.co/quiz/link/test_de_niveau',
    aleman: 'https://admin.towers.com.co/quiz/link/einstufungstest',
    portugues: 'https://admin.towers.com.co/quiz/link/teste_de_nivelamento',
    italiano: 'https://admin.towers.com.co/quiz/link/test_di_collocamento',
  },

  // Docentes (la lista vive en src/data/teachers.js)
  docentes: { mostrar: true, mensajeVacio: null },

  // Asesores que se muestran en Inicio y Nosotros.
  asesores: [
    { nombre: 'Brayan Sarmiento', foto: '/images/asesores/brayan-sarmiento.webp' },
    { nombre: 'Paula Maldonado', foto: '/images/asesores/paula-maldonado.webp' },
    { nombre: 'Sharith Gómez', foto: '/images/asesores/sharith-gomez.webp' },
    { nombre: 'Suneidy Sánchez', foto: '/images/asesores/suneidy-sanchez.webp' },
    { nombre: 'Vanessa Parra', foto: '/images/asesores/vanessa-parra.webp' },
  ],

  // Rutas legales que aparecen en el pie de página
  rutasLegales: [
    ['Términos y condiciones', '/terminos-y-condiciones'],
    ['Política de privacidad', '/politica-de-privacidad'],
    ['Política de cookies', '/politica-de-cookies'],
    ['Política de reembolsos', '/politica-de-reembolsos'],
    ['Derechos de imagen', '/derechos-de-imagen'],
    ['Cumplimiento legal', '/cumplimiento-legal'],
  ],
  libroReclamaciones: { habilitado: false },
  crearLegal: crearLegalColombia,

  // Supabase: solo los NOMBRES de las variables de entorno (las claves nunca van en el código)
  supabase: {
    variableUrl: 'VITE_SUPABASE_URL',
    variableClave: 'VITE_SUPABASE_ANON_KEY',
    claveSesion: 'towers-admin-session',
    mensajeFormularioNoDisponible: null, // null = mensajes originales de cada formulario
  },
}
