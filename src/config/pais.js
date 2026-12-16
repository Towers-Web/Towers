// País activo del sitio. Se elige con la variable de entorno VITE_PAIS: 'co' (por defecto) o 'pe'.
// Una sola base de código; todo lo que cambia entre países vive en src/config/paises/<codigo>.js.
// Más detalles en docs/PAISES.md.
import co from './paises/co.js'
import pe from './paises/pe.js'

export const POR_DEFINIR = '[POR DEFINIR]'

const paises = { co, pe }

const codigoPedido = String(import.meta.env.VITE_PAIS || 'co').trim().toLowerCase()
const base = paises[codigoPedido] || co

if (!paises[codigoPedido] && import.meta.env.DEV) {
  console.warn(`VITE_PAIS="${codigoPedido}" no existe; se usa Colombia (co). Opciones: ${Object.keys(paises).join(', ')}.`)
}

// Vite solo reemplaza las variables escritas completas, por eso se leen una por una (nunca con claves dinámicas).
const entorno = import.meta.env
const valoresSupabase = {
  co: { url: entorno.VITE_SUPABASE_URL, clave: entorno.VITE_SUPABASE_ANON_KEY },
  pe: { url: entorno.VITE_SUPABASE_URL_PE, clave: entorno.VITE_SUPABASE_ANON_KEY_PE },
}
const supabaseActivo = valoresSupabase[base.codigo]
const supabaseUrl = supabaseActivo.url ? String(supabaseActivo.url).replace(/\/$/, '') : undefined
const supabaseClave = supabaseActivo.clave || undefined

export function esPorDefinir(valor) {
  return typeof valor === 'string' && valor.includes(POR_DEFINIR)
}

const numeroWhatsapp = base.whatsapp.numero
const whatsappDisponible = /^\d{8,15}$/.test(numeroWhatsapp || '')

const pais = {
  ...base,
  esColombia: base.codigo === 'co',
  esPeru: base.codigo === 'pe',
  whatsapp: {
    numero: numeroWhatsapp,
    disponible: whatsappDisponible,
    textoDesactivado: `WhatsApp ${POR_DEFINIR}`,
    // Devuelve el enlace wa.me con el mensaje, o null si el número del país aún no está definido.
    url(mensaje) {
      if (!whatsappDisponible) return null
      return mensaje
        ? `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensaje)}`
        : `https://wa.me/${numeroWhatsapp}`
    },
  },
  supabase: {
    ...base.supabase,
    url: supabaseUrl,
    clave: supabaseClave,
    configurado: Boolean(supabaseUrl && supabaseClave),
  },
  // Muestra un precio con la moneda del país (por ahora el sitio no publica precios; queda listo para usarlo).
  formatearPrecio(valor) {
    return new Intl.NumberFormat(base.localidad, {
      style: 'currency',
      currency: base.moneda.codigo,
      maximumFractionDigits: 0,
    }).format(valor)
  },
}

pais.legal = base.crearLegal(pais)

export function usePais() {
  return pais
}

export default pais
