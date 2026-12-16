import { trackLead } from './analytics'
import pais from '../config/pais.js'

const supabaseUrl = pais.supabase.url
const anonKey = pais.supabase.clave
// En Perú, mientras no exista la base de datos, los formularios avisan y no envían nada.
const formularioNoDisponible = pais.supabase.mensajeFormularioNoDisponible

export async function requestFreeClass(payload) {
  if (!supabaseUrl || !anonKey) throw new Error(formularioNoDisponible || 'El acceso a la clase no está configurado. Contacta con Towers.')
  const response = await fetch(`${supabaseUrl}/functions/v1/free-class`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    body: JSON.stringify({ action: 'register', ...payload }),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || 'No se pudo registrar tu solicitud.')
  trackLead('clase_gratis')
  return result
}

export async function redeemFreeClass(token) {
  if (!supabaseUrl || !anonKey) throw new Error(formularioNoDisponible || 'El acceso a la clase no está configurado.')
  const response = await fetch(`${supabaseUrl}/functions/v1/free-class`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    body: JSON.stringify({ action: 'access', token }),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || 'Este enlace no es válido o ya venció.')
  return result
}
