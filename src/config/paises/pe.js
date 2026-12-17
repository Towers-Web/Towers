// Configuración de Perú (VITE_PAIS='pe').
// REGLA: aquí nunca se inventan datos. Lo que no se sepa va como la cadena visible '[POR DEFINIR]'.
// La lista completa de pendientes está en docs/PAISES.md.
//
// Perú usa las mismas fotos y textos de Colombia; solo cambian contacto, moneda y legales.
// Datos entregados por Towers Perú (diciembre de 2026). Sin sede física: solo la dirección corta.
import { crearLegalPeru } from '../legal/pe.js'
import co from './co.js'

const DIRECCION = 'Av. César Canevaro, San Juan de Miraflores, Lima'
const CORREO = 'directoracomercial.peru@towers.edu.co'

export default {
  codigo: 'pe',
  nombre: 'Perú',
  idioma: 'es-PE',
  localidad: 'es-PE',
  tituloSitio: 'Towers | Centro Activo de Idiomas',

  // Perú no tiene sede: solo clases online en vivo.
  soloOnline: true,

  moneda: { codigo: 'PEN', simbolo: 'S/', nombre: 'soles' },
  indicativo: '+51',

  empresa: {
    razonSocial: 'TOWERS PERU S.A.C.',
    identificacionFiscal: '20616838629', // RUC
    domicilioLegal: DIRECCION, // texto corto a propósito: es un domicilio particular
  },

  contacto: {
    correoGeneral: CORREO, // todavía no hay correo general en Perú
    telefonos: [{ value: '+51 907 648 424', href: 'tel:+51907648424' }],
    correos: [{ value: CORREO, href: `mailto:${CORREO}` }],
  },

  whatsapp: { numero: '51907648424' }, // número comercial de Perú (el único por ahora)
  ejemplos: {
    whatsappPanel: 'Ejemplo para Perú: 51 seguido del número de 9 dígitos.',
    whatsappPanelPlaceholder: '51XXXXXXXXX',
    telefonoEmpresas: 'Ej. +51 9XX XXX XXX',
  },

  redes: [], // Las redes de Perú se están creando; con la lista vacía no se muestran.

  footer: {
    logoMinisterio: null, // el logo del Ministerio de Educación de Colombia no aplica en Perú
    tituloSedes: 'Dónde estamos',
    sedes: [{ value: DIRECCION }],
  },

  // Sin sede física: la sección de la portada cuenta que Towers viene de Colombia (sin mapa ni foto).
  sedePrincipal: {
    etiqueta: 'Towers en Perú',
    ciudad: 'Lima',
    direccion: DIRECCION,
    mostrarMapa: false,
    tituloMapa: '',
    titulo: 'De Colombia a Lima',
    texto: 'Towers es un centro de idiomas de origen colombiano que ahora abre en Perú. Tus clases son en vivo con nuestros docentes de Colombia, así que el equipo académico puede escribirte desde un número +57.',
  },

  ciudades: [
    {
      city: 'Lima',
      sedes: [
        {
          id: 'lima',
          name: 'Towers Perú',
          address: DIRECCION,
          phones: [{ label: 'Cel.', number: '+51 907 648 424' }],
          images: [], // sin foto de sede: no hay sede física
        },
      ],
    },
  ],

  textos: {
    modalidadesPresencial: 'En Perú estudias online en vivo, desde donde estés, con los mismos docentes y la misma metodología de Towers en Colombia.',
    faqModalidades: 'En Perú, TOWERS ofrece clases online en vivo, además de programas para empresas. La disponibilidad puede variar según el idioma o programa, por lo que conviene consultar con un asesor.',
    testimoniosModalidades: 'En Perú estudias online en vivo, desde donde estés, con los mismos docentes y la misma metodología de Towers en Colombia.',
  },

  aliados: [], // Perú no tiene aliados todavía. Con la lista vacía la sección se oculta.

  pruebaNivel: co.pruebaNivel, // el mismo enlace de Colombia

  // Perú no tiene docentes propios: las clases las dan los docentes de Colombia, por eso se muestran los mismos.
  docentes: { mostrar: true, mensajeVacio: null },
  asesores: [], // Los asesores son de Colombia. Con la lista vacía la sección se oculta.

  rutasLegales: [
    ['Términos y condiciones', '/terminos-y-condiciones'],
    ['Política de privacidad', '/politica-de-privacidad'],
    ['Política de cookies', '/politica-de-cookies'],
    ['Política de reembolsos', '/politica-de-reembolsos'],
    ['Derechos de imagen', '/derechos-de-imagen'],
    ['Cumplimiento legal', '/cumplimiento-legal'],
    ['Libro de Reclamaciones', '/libro-de-reclamaciones'],
  ],
  libroReclamaciones: { habilitado: true, ruta: '/libro-de-reclamaciones' },
  crearLegal: crearLegalPeru,

  supabase: {
    variableUrl: 'VITE_SUPABASE_URL_PE',
    variableClave: 'VITE_SUPABASE_ANON_KEY_PE',
    claveSesion: 'towers-admin-session-pe',
    // Mientras no exista la base de datos de Perú, los formularios no envían nada y muestran este aviso.
    mensajeFormularioNoDisponible: `Este formulario todavía no está activo en Perú. Escríbenos por WhatsApp al +51 907 648 424 o a ${CORREO}.`,
  },
}
