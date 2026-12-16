import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import pais from './config/pais.js'

// index.html no puede leer la configuración; el título y el idioma del país se ponen al cargar.
// (En Colombia son los mismos valores que ya tiene index.html.)
document.title = pais.tituloSitio
document.documentElement.lang = pais.idioma

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
