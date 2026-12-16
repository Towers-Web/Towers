import { Link, Navigate, useLocation } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import pais, { esPorDefinir } from '../config/pais.js'

// Los textos legales salen de src/config/legal/<país>.js (Colombia: los de siempre; Perú: borrador para abogado).
const { paginas: legalPages, orden: legalOrder, aviso: avisoLegal, enlacesExtra } = pais.legal

function LegalPage({ onCookieSettings }) {
  const location = useLocation()
  const slug = location.pathname.replace(/^\//, '') || 'terminos-y-condiciones'
  const page = legalPages[slug]

  if (!page) {
    return <Navigate to="/" replace />
  }

  return (
    <>
      <Navbar />
      <main className="bg-[#f8fafc] px-[6%] py-12 text-[#111827] sm:py-16">
        <div className="mx-auto max-w-5xl">
          <nav className="mb-8 flex flex-wrap gap-2 text-sm text-[#4b5563]" aria-label="Políticas legales">
            {legalOrder.map((key) => (
              <Link
                key={key}
                className={`rounded-full border px-3 py-1.5 transition hover:border-[#e83e33] hover:text-[#e83e33] ${slug === key ? 'border-[#e83e33] bg-[#fff5f5] text-[#e83e33]' : 'border-[#dfe4ea] bg-white'}`}
                to={`/${key}`}
              >
                {legalPages[key].title}
              </Link>
            ))}
            {enlacesExtra.map(({ title, path }) => (
              <Link
                key={path}
                className="rounded-full border border-[#dfe4ea] bg-white px-3 py-1.5 transition hover:border-[#e83e33] hover:text-[#e83e33]"
                to={path}
              >
                {title}
              </Link>
            ))}
          </nav>

          <article className="rounded-[2rem] border border-[#e7e9ed] bg-white p-6 shadow-[0_12px_26px_rgb(15_23_42_/_06%)] sm:p-10">
            {avisoLegal && (
              <p className="mb-6 rounded-xl border-2 border-[#e83e33] bg-[#fff5f5] px-4 py-3 text-sm font-bold uppercase tracking-[0.04em] text-[#b3261e]" role="note">
                {avisoLegal}
              </p>
            )}
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e83e33]">Towers</p>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.05em] sm:text-5xl">{page.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#4b5563]">{page.summary}</p>

            <div className="mt-8 space-y-8">
              {page.sections.map(({ heading, body }) => (
                <section key={heading} className="border-t border-[#eef2f6] pt-6 first:border-t-0 first:pt-0">
                  <h2 className="text-xl font-semibold text-[#111827] sm:text-2xl">{heading}</h2>
                  <div className="mt-3 space-y-3 text-base leading-7 text-[#374151]">
                    {body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {slug === 'politica-de-cookies' && onCookieSettings && (
              <button type="button" className="mt-8 rounded-lg border border-[#dfe4ea] px-4 py-2 text-sm font-semibold hover:border-[#e83e33]" onClick={onCookieSettings}>
                Configurar cookies
              </button>
            )}

            <div className="mt-10 rounded-2xl bg-[#fff8f5] p-5 text-sm leading-6 text-[#374151]">
              <strong className="block text-[#111827]">Contacto</strong>
              Si tienes dudas relacionadas con estas políticas, escríbenos a {esPorDefinir(pais.contacto.correoGeneral)
                ? <strong>{pais.contacto.correoGeneral}</strong>
                : <a className="font-semibold text-[#e83e33] underline underline-offset-4" href={`mailto:${pais.contacto.correoGeneral}`}>{pais.contacto.correoGeneral}</a>} o contáctanos por WhatsApp para atender tu caso.
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default LegalPage
