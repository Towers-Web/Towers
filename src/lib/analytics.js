const id = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim()
export const analyticsAvailable = import.meta.env.PROD && /^G-[A-Z0-9]+$/.test(id)
let enabled = false
let lastPage
let onPublicPage = false

export function setAnalyticsConsent(accepted) {
  if (!analyticsAvailable) return
  enabled = accepted
  if (!accepted) {
    window['ga-disable-' + id] = true
    lastPage = undefined
  }
}

function loadTag() {
  window['ga-disable-' + id] = false
  if (window.gtag) return

  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: window.location.origin + '/',
    page_referrer: '',
  })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.append(script)
}

const publicPages = new Set([
  '/', '/idiomas', '/modalidades', '/metodologia', '/experiencia-towers',
  '/experiencia-towers/comunidad', '/experiencia-towers/membresia', '/empresas',
  '/nosotros', '/prueba-de-nivel', '/contacto', '/clase-gratis',
  '/clase-introductoria', '/politica-de-cookies', '/politica-de-privacidad',
  '/terminos-y-condiciones', '/politica-de-reembolsos', '/derechos-de-imagen',
  '/cumplimiento-legal',
])
const publicSections = { idiomas: '/idiomas/idioma', docentes: '/docentes/perfil', campaigns: '/campaigns/campana' }

export function trackPage(pathname) {
  if (!enabled || lastPage === pathname) return
  lastPage = pathname
  const section = pathname.match(/^\/(idiomas|docentes|campaigns)\/[^/]+\/?$/)?.[1]
  const page = pathname.replace(/\/$/, '') || '/'
  onPublicPage = Boolean(section && page !== '/campaigns/new') || publicPages.has(page)
  if (!onPublicPage) {
    window['ga-disable-' + id] = true
    return
  }
  loadTag()
  publish('page_view', section ? publicSections[section] : page)
}

function publish(event, page, parameters = {}) {
  window.gtag('event', event, {
    page_location: window.location.origin + page,
    page_title: 'Towers · ' + page,
    page_referrer: '',
    ...parameters,
  })
}

export function trackLead(type) {
  if (!enabled || !onPublicPage) return
  const page = type === 'empresa' ? '/empresas' : '/contacto'
  publish('generate_lead', page, { lead_type: type })
}
