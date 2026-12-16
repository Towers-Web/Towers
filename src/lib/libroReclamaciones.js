import pais from '../config/pais.js'

// Registra un reclamo o queja en la Supabase de Perú mediante la función registrar_reclamo.
// La tabla está cerrada: la página solo puede llamar a esa función.

const recortar = (valor) => String(valor ?? '').trim()

export async function registrarReclamo(form) {
  if (!pais.supabase.configurado) {
    throw new Error(pais.supabase.mensajeFormularioNoDisponible || 'El Libro de Reclamaciones no está disponible por ahora. Escríbenos por WhatsApp o por correo.')
  }

  const esMenor = Boolean(form.esMenor)
  const montoTexto = recortar(form.monto)
  const monto = montoTexto === '' || Number.isNaN(Number(montoTexto)) ? null : Number(montoTexto)

  const datos = {
    nombre: recortar(form.nombre),
    tipo_documento: recortar(form.tipoDocumento),
    documento: recortar(form.documento),
    domicilio: recortar(form.domicilio),
    telefono: recortar(form.telefono),
    correo: recortar(form.correo),
    es_menor: esMenor,
    nombre_representante: esMenor ? recortar(form.nombrePadre) : null,
    documento_representante: esMenor ? recortar(form.documentoPadre) : null,
    tipo_bien: recortar(form.tipoBien),
    monto,
    descripcion_bien: recortar(form.descripcionBien),
    tipo_reclamo: recortar(form.tipoReclamo),
    detalle: recortar(form.detalle),
    pedido: recortar(form.pedido),
    acepta_privacidad: Boolean(form.privacidad),
  }

  const clave = pais.supabase.clave
  const mensajeGenerico = `No pudimos registrar tu reclamo. Escríbenos por WhatsApp o a ${pais.contacto.correoGeneral} y lo registramos por ti.`

  let respuesta
  try {
    respuesta = await fetch(`${pais.supabase.url}/rest/v1/rpc/registrar_reclamo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: clave, Authorization: `Bearer ${clave}` },
      body: JSON.stringify({ datos }),
    })
  } catch {
    throw new Error(mensajeGenerico)
  }

  const resultado = await respuesta.json().catch(() => null)
  if (!respuesta.ok) {
    throw new Error((resultado && typeof resultado.message === 'string' && resultado.message) || mensajeGenerico)
  }

  const fila = Array.isArray(resultado) ? resultado[0] : resultado
  if (!fila || !fila.numero) throw new Error(mensajeGenerico)
  return { numero: fila.numero, creadoEn: fila.creado_en }
}
