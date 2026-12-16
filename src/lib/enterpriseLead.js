import { trackLead } from './analytics'
import pais from '../config/pais.js'

const supabaseUrl = pais.supabase.url
const anonKey = pais.supabase.clave
// En Perú, mientras no exista la base de datos, los formularios avisan y no envían nada.
const formularioNoDisponible = pais.supabase.mensajeFormularioNoDisponible

export async function submitEnterpriseLead(form) {
  if (!supabaseUrl || !anonKey) {
    throw new Error(formularioNoDisponible || 'El registro de solicitudes empresariales no está configurado. Contacta con Towers.')
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/enterprise-lead`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
    body: JSON.stringify(form),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || 'No se pudo registrar la solicitud.')
  trackLead('empresa')
  return result
}
