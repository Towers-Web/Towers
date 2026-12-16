# Un sitio, dos países (Colombia y Perú)

Una sola base de código. El país se elige con la variable de entorno `VITE_PAIS`:

| Valor | País |
|---|---|
| `co` (o vacío) | Colombia (por defecto; el sitio queda igual que antes) |
| `pe` | Perú (datos reales desde el 16-dic-2026; lo legal sigue en borrador) |

Ejemplo (en `.env.local`, que no se sube): `VITE_PAIS=pe`. Después hay que reiniciar `vite` o volver a construir.
Si el valor no existe, se usa Colombia.

## Qué va en cada archivo

| Archivo | Para qué sirve |
|---|---|
| `src/config/pais.js` | Elige el país activo, arma el objeto `pais` (WhatsApp, Supabase, textos legales, `formatearPrecio`) y exporta `usePais()` y `esPorDefinir()`. |
| `src/config/paises/co.js` | Todos los datos de Colombia (nombre, ciudad, sedes, teléfonos, correos, WhatsApp, redes, moneda COP, aliados, enlaces de prueba de nivel, rutas legales, variables de Supabase). |
| `src/config/paises/pe.js` | Lo mismo para Perú, con `[POR DEFINIR]` donde no se sabe el dato. Moneda PEN (S/), indicativo +51. |
| `src/config/legal/co.js` | Textos legales de Colombia (los de siempre). |
| `src/config/legal/pe.js` | Textos legales de Perú: BORRADOR para revisión de un abogado (Ley 29733 y D.S. 016-2024-JUS, Ley 29571, D.S. 011-2011-PCM). |
| `src/components/WhatsAppLink.jsx` | Enlace a WhatsApp. Si el número del país es `[POR DEFINIR]`, muestra un botón desactivado «WhatsApp [POR DEFINIR]» y no arma ningún enlace `wa.me`. |
| `src/pages/LibroReclamaciones.jsx` | Libro de Reclamaciones virtual (solo Perú, ruta `/libro-de-reclamaciones`). Guarda en la Supabase de Perú y muestra la constancia imprimible (ver más abajo). |
| `src/lib/supabase.js`, `enterpriseLead.js`, `freeClass.js` | Leen la URL y la clave de Supabase desde `pais.supabase`. |
| `.env.example` | Nombres de las variables (sin valores). |

Cosas que usan la configuración: Footer, portada (ubicación, aliados), modalidades (sedes y textos), prueba de nivel,
empresas, páginas de idiomas, docentes (`src/data/teachers.js`), páginas legales, panel de campañas (ejemplo de WhatsApp), título del sitio.

### Supabase

- Colombia: `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (igual que antes).
- Perú: `VITE_SUPABASE_URL_PE` y `VITE_SUPABASE_ANON_KEY_PE`.
- Si faltan, no revienta: Perú usa el contenido fijo de la portada y los formularios muestran
  «Formulario disponible pronto [POR DEFINIR]» sin enviar nada. El panel de administración avisa que falta configurar.
- Las claves nunca van en el código ni en el repositorio.

### Título del sitio y `index.html`

`index.html` no puede leer la configuración. Se dejó el título original y `src/main.jsx` pone el título y el idioma del país
al cargar (`pais.tituloSitio`, `pais.idioma`). Para Perú el título sigue siendo «Towers | Centro Activo de Idiomas» (por confirmar).

## Cómo añadir un país

1. Copia `src/config/paises/pe.js` a `src/config/paises/<codigo>.js` y llena los datos (lo que no se sepa, `[POR DEFINIR]`).
2. Crea `src/config/legal/<codigo>.js` con una función `crearLegal<Pais>(pais)` que devuelva `{ aviso, paginas, orden, enlacesExtra }`.
3. Importa el país en `src/config/pais.js` (objeto `paises`) y añade sus dos variables de Supabase en `valoresSupabase`.
4. Añade las variables nuevas a `.env.example`.
5. Si el país necesita páginas propias (como el Libro de Reclamaciones), regístralas en `src/App.jsx` con una condición de la configuración.
6. Fotos: pon las imágenes propias del país en `/images/<codigo>/...` y cambia las rutas en su archivo de configuración.

## Perú: lista completa de `[POR DEFINIR]`

### `src/config/paises/pe.js` (lleno el 16-dic-2026)
Datos entregados por Towers Perú (diciembre de 2026). Decisión de Towers: mismas fotos y textos que Colombia.
- Empresa: TOWERS PERU S.A.C., RUC 20616838629. Domicilio y «Dónde estamos»: solo «Av. César Canevaro, San Juan de
  Miraflores, Lima» (es un domicilio particular: sin dirección completa, sin mapa y sin foto).
- Teléfono y WhatsApp: +51 907 648 424. Correo: directoracomercial.peru@towers.edu.co (todavía no hay correo general).
- Prueba de nivel: los mismos enlaces de Colombia. Docentes: los de Colombia (son quienes dan las clases).
- Portada: en lugar de «Visítanos» sale «Towers en Perú / De Colombia a Lima» (origen colombiano y aviso del +57).
- Pendiente: redes (lista vacía, no se muestran), aliados (ninguno, la sección se oculta) y base de datos de Perú
  (los formularios muestran un aviso con el WhatsApp y el correo, y no envían nada).
- Pendiente de decisión: los textos compartidos que hablan de clases presenciales (portada, idiomas, modalidades,
  preguntas frecuentes) siguen iguales a Colombia aunque en Perú no hay sede.

### `src/config/legal/pe.js` (BORRADOR para abogado)

Términos y condiciones: montos de matrícula y cuotas; horarios y vacantes; medios de pago, fechas y comprobantes;
derecho de arrepentimiento en contratación a distancia; jurisdicción competente.
Política de privacidad: nombre del banco de datos; número de inscripción en el Registro Nacional de Protección de Datos Personales (ANPD);
detalle de finalidades; edades y reglas para menores; lista de encargados, destinatarios y países; plazo de conservación;
plazo de respuesta a derechos ARCO; medidas de seguridad; fecha de última actualización.
Política de reembolsos: plazo de desistimiento sin penalidad; monto o porcentaje retenido (S/); condiciones de programas ya iniciados;
plazo y medio de devolución.
Cumplimiento legal: estado de la inscripción del banco de datos; otras normas aplicables.
Además, todos los datos de la empresa (razón social, RUC, domicilio) y el correo vienen de `pe.js`.

### `src/pages/LibroReclamaciones.jsx`

- Número correlativo de la hoja de reclamación (`[POR DEFINIR]`, se asigna al registrar).
- Razón social, RUC y dirección del proveedor (vienen de `empresa` en `pe.js`).
- Guarda los reclamos en la Supabase de Perú con `supabase/peru/libro-reclamaciones.sql` (tabla cerrada; la página solo
  puede llamar a la función `registrar_reclamo`) y muestra la constancia imprimible con el número de hoja
  (`src/lib/libroReclamaciones.js`). Proyecto: uno NUEVO solo para Perú en la cuenta de Supabase de Towers, región São Paulo.
- Copia al consumidor: MANUAL por ahora. Cada día hábil el equipo de Perú abre la tabla
  `libro_reclamaciones` en el Table Editor, filtra `constancia_enviada_en` vacío, manda desde
  directoracomercial.peru@towers.edu.co la copia de la hoja de reclamación al `correo` del consumidor y llena
  `constancia_enviada_en`. Al responder, llena `respuesta`, `respondido_en` y pasa `estado` a `respondido` (plazo: 15 días hábiles).
- Aviso semanal: una tarea programada llama `POST <url>/rest/v1/rpc/ping` con la anon key de Perú para que el plan gratis no se pause.
- El plazo de respuesta (15 días hábiles) lo debe confirmar el abogado contra la norma vigente.

## Lo que no cambia con el país (por ahora)

- Videos de YouTube e Instagram (`Experience.jsx`, `ClassExperience.jsx`, `LanguageTemplate.jsx`) y las fotos de personas/aulas: son los de Colombia.
- Textos generales de los programas (idiomas ofrecidos, metodología, FAQ): iguales en los dos países.
- `supabase/` (SQL, funciones y script de Google): siguen siendo los de Colombia; Perú necesita su propio proyecto de Supabase.
