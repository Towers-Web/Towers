import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import pais from '../config/pais.js'
import { registrarReclamo } from '../lib/libroReclamaciones.js'

// Libro de Reclamaciones virtual (solo Perú).
// BORRADOR para revisión de un abogado. Base: Ley 29571 (Código de Protección y Defensa del Consumidor)
// y D.S. 011-2011-PCM con sus modificaciones. Al enviar, el reclamo se guarda en la Supabase de Perú
// mediante la función registrar_reclamo (ver supabase/peru/libro-reclamaciones.sql) y se muestra la constancia.

const tiposDocumento = ['DNI', 'Carné de extranjería', 'Pasaporte', 'Otro']

const estadoInicial = {
  nombre: '',
  tipoDocumento: 'DNI',
  documento: '',
  domicilio: '',
  telefono: '',
  correo: '',
  esMenor: false,
  nombrePadre: '',
  documentoPadre: '',
  tipoBien: 'Servicio',
  monto: '',
  descripcionBien: '',
  tipoReclamo: 'Reclamo',
  detalle: '',
  pedido: '',
  privacidad: false,
}

function Campo({ etiqueta, children, ancho = '' }) {
  return (
    <label className={`block ${ancho}`}>
      <span className="mb-1.5 block text-sm font-semibold text-[#111827]">{etiqueta}</span>
      {children}
    </label>
  )
}

const claseEntrada = 'w-full rounded-lg border border-[#cfd6df] bg-white px-3 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#e83e33] focus:ring-2 focus:ring-[#e83e33]/20'

function LibroReclamaciones() {
  const [form, setForm] = useState(estadoInicial)
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [constancia, setConstancia] = useState(null)

  if (!pais.libroReclamaciones.habilitado) return <Navigate to="/" replace />

  const aviso = pais.legal.aviso
  const fecha = new Date().toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' })
  function actualizar(evento) {
    const { name, value, type, checked } = evento.target
    setForm((actual) => ({ ...actual, [name]: type === 'checkbox' ? checked : value }))
    setMensaje('')
  }

  async function enviar(evento) {
    evento.preventDefault()
    if (enviando) return
    setEnviando(true)
    setMensaje('')
    try {
      const { numero, creadoEn } = await registrarReclamo(form)
      // Se guarda una copia de lo escrito para la constancia, porque el formulario se limpia.
      setConstancia({ numero, creadoEn: creadoEn || new Date().toISOString(), datos: { ...form } })
      window.scrollTo({ top: 0 })
    } catch (error) {
      setMensaje(error.message || 'No pudimos registrar tu reclamo. Intenta de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  function registrarOtro() {
    setConstancia(null)
    setForm(estadoInicial)
    setMensaje('')
    window.scrollTo({ top: 0 })
  }

  if (constancia) {
    const { numero, creadoEn, datos } = constancia
    const fechaHora = new Date(creadoEn).toLocaleString('es-PE', {
      timeZone: 'America/Lima',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
    const titulo = datos.tipoReclamo === 'Queja' ? 'Queja registrada' : 'Reclamo registrado'
    const montoTexto = datos.monto !== '' && !Number.isNaN(Number(datos.monto)) ? `S/ ${Number(datos.monto).toFixed(2)}` : 'No indicado'
    const filas = [
      ['Nombre completo', datos.nombre],
      ['Documento', `${datos.tipoDocumento} ${datos.documento}`],
      ['Domicilio', datos.domicilio],
      ['Teléfono', datos.telefono],
      ['Correo electrónico', datos.correo],
      ...(datos.esMenor ? [['Padre, madre o representante', `${datos.nombrePadre} (${datos.documentoPadre})`]] : []),
    ]

    return (
      <>
        <div className="print:hidden"><Navbar /></div>
        <main className="bg-[#f8fafc] px-[6%] py-12 text-[#111827] sm:py-16 print:bg-white print:p-0">
          <div className="mx-auto max-w-5xl">
            <article className="rounded-[2rem] border border-[#e7e9ed] bg-white p-6 shadow-[0_12px_26px_rgb(15_23_42_/_06%)] sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e83e33]">Towers</p>
              <h1 className="mt-3 text-3xl font-bold tracking-[-0.05em] sm:text-5xl">{titulo}</h1>
              <p className="mt-4 text-base leading-7 text-[#4b5563]">
                Guarda este número: lo necesitas para cualquier consulta sobre tu {datos.tipoReclamo === 'Queja' ? 'queja' : 'reclamo'}.
              </p>

              <div className="mt-6 grid gap-3 rounded-2xl bg-[#fff8f5] p-5 text-sm leading-6 text-[#374151] sm:grid-cols-2">
                <p className="sm:col-span-2 text-base"><strong>Hoja de reclamación N.°:</strong> {numero}</p>
                <p><strong>Fecha y hora:</strong> {fechaHora} (hora de Lima)</p>
                <p><strong>Razón social del proveedor:</strong> {pais.empresa.razonSocial}</p>
                <p><strong>RUC:</strong> {pais.empresa.identificacionFiscal}</p>
                <p><strong>Dirección del proveedor:</strong> {pais.empresa.domicilioLegal}</p>
              </div>

              <section className="mt-8">
                <h2 className="text-xl font-semibold sm:text-2xl">1. Identificación del consumidor reclamante</h2>
                <dl className="mt-3 grid gap-3 text-sm leading-6 text-[#374151] sm:grid-cols-2">
                  {filas.map(([etiqueta, valor]) => (
                    <div key={etiqueta}>
                      <dt className="font-semibold text-[#111827]">{etiqueta}</dt>
                      <dd className="break-words">{valor}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="mt-8">
                <h2 className="text-xl font-semibold sm:text-2xl">2. Identificación del bien contratado</h2>
                <dl className="mt-3 grid gap-3 text-sm leading-6 text-[#374151] sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-[#111827]">Tipo</dt>
                    <dd>{datos.tipoBien}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#111827]">Monto reclamado</dt>
                    <dd>{montoTexto}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-semibold text-[#111827]">Descripción</dt>
                    <dd className="whitespace-pre-line break-words">{datos.descripcionBien}</dd>
                  </div>
                </dl>
              </section>

              <section className="mt-8">
                <h2 className="text-xl font-semibold sm:text-2xl">3. Detalle de la reclamación y pedido del consumidor</h2>
                <dl className="mt-3 grid gap-3 text-sm leading-6 text-[#374151]">
                  <div>
                    <dt className="font-semibold text-[#111827]">Tipo</dt>
                    <dd>{datos.tipoReclamo}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#111827]">Detalle</dt>
                    <dd className="whitespace-pre-line break-words">{datos.detalle}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#111827]">Pedido del consumidor</dt>
                    <dd className="whitespace-pre-line break-words">{datos.pedido}</dd>
                  </div>
                </dl>
              </section>

              <div className="mt-8 space-y-3 rounded-2xl bg-[#fff8f5] p-5 text-sm leading-6 text-[#374151]">
                <p><strong>Plazo de respuesta:</strong> Towers responderá en un plazo máximo de 15 días hábiles, contados desde hoy.</p>
                <p>Guarda el número de tu hoja de reclamación: <strong>{numero}</strong>.</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 print:hidden">
                <button type="button" onClick={() => window.print()} className="rounded-lg bg-[#e83e33] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_18px_rgb(232_62_51_/_18%)] transition hover:bg-[#cf3028]">
                  Imprimir o guardar en PDF
                </button>
                <button type="button" onClick={registrarOtro} className="rounded-lg border border-[#cfd6df] bg-white px-6 py-3 text-sm font-bold text-[#111827] transition hover:border-[#e83e33]">
                  Registrar otro reclamo
                </button>
              </div>
            </article>
          </div>
        </main>
        <div className="print:hidden"><Footer /></div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="bg-[#f8fafc] px-[6%] py-12 text-[#111827] sm:py-16">
        <div className="mx-auto max-w-5xl">
          <article className="rounded-[2rem] border border-[#e7e9ed] bg-white p-6 shadow-[0_12px_26px_rgb(15_23_42_/_06%)] sm:p-10">
            {aviso && (
              <p className="mb-6 rounded-xl border-2 border-[#e83e33] bg-[#fff5f5] px-4 py-3 text-sm font-bold uppercase tracking-[0.04em] text-[#b3261e]" role="note">
                {aviso}
              </p>
            )}
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e83e33]">Towers</p>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.05em] sm:text-5xl">Libro de Reclamaciones</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#4b5563]">
              Conforme al Código de Protección y Defensa del Consumidor (Ley 29571) y al D.S. 011-2011-PCM y sus modificaciones,
              ponemos a tu disposición nuestro Libro de Reclamaciones virtual.
            </p>

            <div className="mt-6 grid gap-3 rounded-2xl bg-[#fff8f5] p-5 text-sm leading-6 text-[#374151] sm:grid-cols-2">
              <p><strong>Hoja de reclamación N.°:</strong> se asigna al registrar el reclamo</p>
              <p><strong>Fecha:</strong> {fecha}</p>
              <p><strong>Razón social del proveedor:</strong> {pais.empresa.razonSocial}</p>
              <p><strong>RUC:</strong> {pais.empresa.identificacionFiscal}</p>
              <p className="sm:col-span-2"><strong>Dirección del proveedor:</strong> {pais.empresa.domicilioLegal}</p>
            </div>

            <form className="mt-8 space-y-8" onSubmit={enviar}>
              <fieldset className="grid gap-4 sm:grid-cols-2">
                <legend className="mb-3 text-xl font-semibold sm:text-2xl">1. Identificación del consumidor reclamante</legend>
                <Campo etiqueta="Nombre completo *" ancho="sm:col-span-2">
                  <input className={claseEntrada} name="nombre" value={form.nombre} onChange={actualizar} autoComplete="name" required />
                </Campo>
                <Campo etiqueta="Tipo de documento *">
                  <select className={claseEntrada} name="tipoDocumento" value={form.tipoDocumento} onChange={actualizar} required>
                    {tiposDocumento.map((tipo) => <option key={tipo} value={tipo}>{tipo}</option>)}
                  </select>
                </Campo>
                <Campo etiqueta="Número de documento *">
                  <input className={claseEntrada} name="documento" value={form.documento} onChange={actualizar} required />
                </Campo>
                <Campo etiqueta="Domicilio *" ancho="sm:col-span-2">
                  <input className={claseEntrada} name="domicilio" value={form.domicilio} onChange={actualizar} autoComplete="street-address" required />
                </Campo>
                <Campo etiqueta="Teléfono *">
                  <input className={claseEntrada} name="telefono" type="tel" value={form.telefono} onChange={actualizar} autoComplete="tel" required />
                </Campo>
                <Campo etiqueta="Correo electrónico *">
                  <input className={claseEntrada} name="correo" type="email" value={form.correo} onChange={actualizar} autoComplete="email" required />
                </Campo>
                <label className="flex items-center gap-2 text-sm font-medium text-[#374151] sm:col-span-2">
                  <input type="checkbox" name="esMenor" checked={form.esMenor} onChange={actualizar} />
                  El consumidor es menor de edad (completar los datos del padre, madre o representante)
                </label>
                {form.esMenor && (
                  <>
                    <Campo etiqueta="Nombre del padre, madre o representante *">
                      <input className={claseEntrada} name="nombrePadre" value={form.nombrePadre} onChange={actualizar} required />
                    </Campo>
                    <Campo etiqueta="Documento del padre, madre o representante *">
                      <input className={claseEntrada} name="documentoPadre" value={form.documentoPadre} onChange={actualizar} required />
                    </Campo>
                  </>
                )}
              </fieldset>

              <fieldset className="grid gap-4 sm:grid-cols-2">
                <legend className="mb-3 text-xl font-semibold sm:text-2xl">2. Identificación del bien contratado</legend>
                <Campo etiqueta="Tipo *">
                  <select className={claseEntrada} name="tipoBien" value={form.tipoBien} onChange={actualizar} required>
                    <option value="Producto">Producto</option>
                    <option value="Servicio">Servicio</option>
                  </select>
                </Campo>
                <Campo etiqueta="Monto reclamado (S/)">
                  <input className={claseEntrada} name="monto" type="number" min="0" step="0.01" inputMode="decimal" value={form.monto} onChange={actualizar} placeholder="0.00" />
                </Campo>
                <Campo etiqueta="Descripción del producto o servicio *" ancho="sm:col-span-2">
                  <textarea className={claseEntrada} name="descripcionBien" rows={3} value={form.descripcionBien} onChange={actualizar} required />
                </Campo>
              </fieldset>

              <fieldset className="grid gap-4">
                <legend className="mb-3 text-xl font-semibold sm:text-2xl">3. Detalle de la reclamación y pedido del consumidor</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ['Reclamo', 'Disconformidad relacionada con los productos o servicios.'],
                    ['Queja', 'Disconformidad no relacionada con los productos o servicios; o malestar o descontento respecto a la atención al público.'],
                  ].map(([valor, definicion]) => (
                    <label key={valor} className={`flex gap-3 rounded-xl border p-4 text-sm leading-6 ${form.tipoReclamo === valor ? 'border-[#e83e33] bg-[#fff5f5]' : 'border-[#dfe4ea]'}`}>
                      <input type="radio" name="tipoReclamo" value={valor} checked={form.tipoReclamo === valor} onChange={actualizar} />
                      <span><strong>{valor}:</strong> {definicion}</span>
                    </label>
                  ))}
                </div>
                <Campo etiqueta="Detalle *">
                  <textarea className={claseEntrada} name="detalle" rows={5} value={form.detalle} onChange={actualizar} required />
                </Campo>
                <Campo etiqueta="Pedido del consumidor *">
                  <textarea className={claseEntrada} name="pedido" rows={3} value={form.pedido} onChange={actualizar} required />
                </Campo>
                <p className="rounded-xl bg-[#f3f5f8] p-4 text-sm leading-6 text-[#4b5563]">
                  Observaciones y acciones adoptadas por el proveedor: este espacio lo completa Towers al responder tu reclamo.
                </p>
              </fieldset>

              <div className="space-y-3 rounded-2xl bg-[#fff8f5] p-5 text-sm leading-6 text-[#374151]">
                <p><strong>Plazo de respuesta:</strong> Towers responderá tu reclamo en un plazo máximo de 15 días hábiles, contados desde su recepción.</p>
                <p><strong>Constancia:</strong> al registrar tu reclamo verás en pantalla la constancia con el número de tu hoja de reclamación, que puedes imprimir o guardar en PDF. Además, te enviaremos una copia al correo electrónico que indiques.</p>
                <p>La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante Indecopi.</p>
                <p>El detalle del reclamo y el pedido corresponden a lo expresado por el consumidor.</p>
                <p>
                  Tus datos se tratarán conforme a nuestra{' '}
                  <Link className="font-semibold text-[#e83e33] underline underline-offset-4" to="/politica-de-privacidad">política de privacidad</Link>.
                </p>
              </div>

              <label className="flex items-start gap-2 text-sm font-medium text-[#374151]">
                <input className="mt-1" type="checkbox" name="privacidad" checked={form.privacidad} onChange={actualizar} required />
                He leído la política de privacidad y autorizo el tratamiento de mis datos para atender este reclamo o queja. *
              </label>

              <div>
                <button type="submit" disabled={enviando} className="rounded-lg bg-[#e83e33] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_18px_rgb(232_62_51_/_18%)] transition hover:bg-[#cf3028] disabled:cursor-not-allowed disabled:opacity-60">
                  {enviando ? 'Enviando…' : 'Enviar'}
                </button>
                {mensaje && (
                  <p className="mt-4 rounded-xl border border-[#f0d7d2] bg-[#fff5f5] px-4 py-3 text-sm font-semibold text-[#b3261e]" role="status">
                    {mensaje}
                  </p>
                )}
              </div>
            </form>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default LibroReclamaciones
