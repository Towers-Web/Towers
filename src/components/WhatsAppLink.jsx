import pais from '../config/pais.js'

// Enlace a WhatsApp del país activo.
// Si el número del país todavía no está definido (Perú), no arma un enlace wa.me roto:
// muestra un botón desactivado con el texto «WhatsApp [POR DEFINIR]».
function WhatsAppLink({ message, className = '', children, ...props }) {
  const url = pais.whatsapp.url(message)

  if (!url) {
    return (
      <span
        className={`${className} pointer-events-none cursor-not-allowed opacity-60`}
        role="link"
        aria-disabled="true"
      >
        {pais.whatsapp.textoDesactivado}
      </span>
    )
  }

  return (
    <a className={className} href={url} {...props}>
      {children}
    </a>
  )
}

export default WhatsAppLink
