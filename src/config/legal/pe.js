// Textos legales de Perú: BORRADOR para revisión de un abogado en Perú.
// Nada de aquí está validado legalmente. Todo lo que no se sabe va como [POR DEFINIR].
// Normas citadas: Ley 29733 (Protección de Datos Personales) y su reglamento (D.S. 016-2024-JUS),
// Ley 29571 (Código de Protección y Defensa del Consumidor) y D.S. 011-2011-PCM (Libro de Reclamaciones).
const PD = '[POR DEFINIR]'

export const AVISO_BORRADOR_PERU = 'BORRADOR – pendiente de revisión por un abogado en Perú'

export function crearLegalPeru(pais) {
  const correo = pais.contacto.correoGeneral
  const razonSocial = pais.empresa.razonSocial
  const ruc = pais.empresa.identificacionFiscal
  const domicilio = pais.empresa.domicilioLegal

  const paginas = {
    'terminos-y-condiciones': {
      title: 'Términos y condiciones',
      summary: 'Estas condiciones regulan el uso de nuestra web, la contratación de servicios educativos y el acceso a nuestras clases y programas, conforme al Código de Protección y Defensa del Consumidor (Ley 29571).',
      sections: [
        {
          heading: '1. Información del proveedor',
          body: [
            `Proveedor: ${razonSocial}. RUC: ${ruc}. Domicilio: ${domicilio}.`,
            'Towers Centro Activo de Idiomas ofrece servicios de educación, formación de idiomas y acompañamiento académico a través de su sitio web, llamadas, WhatsApp y atención presencial.',
            'Al utilizar nuestro sitio o registrarte en cualquiera de nuestros servicios, aceptas estas condiciones y el tratamiento de tus datos conforme a la política de privacidad.',
          ],
        },
        {
          heading: '2. Uso de la web',
          body: [
            'El usuario debe proporcionar información veraz al registrarse, inscribirse o contactar con Towers.',
            'No está permitido utilizar la web con fines fraudulentos, abusivos, de spam, de suplantación o para interferir con el funcionamiento del sitio.',
          ],
        },
        {
          heading: '3. Información y contratación',
          body: [
            'Antes de contratar, Towers informará de forma clara los programas, la duración, la modalidad, los horarios, el monto de matrícula y de las cuotas, y las demás condiciones económicas. Los precios se expresan en soles (S/). Montos: ' + PD + '.',
            'La confirmación de una inscripción depende de la disponibilidad de vacantes y de la aceptación de la propuesta por parte de Towers. Horarios y vacantes: ' + PD + '.',
          ],
        },
        {
          heading: '4. Pagos',
          body: [
            'Medios de pago aceptados, fechas de pago y comprobantes de pago (boleta o factura): ' + PD + '.',
          ],
        },
        {
          heading: '5. Desistimiento y reembolsos',
          body: [
            'Las condiciones para desistir de la contratación y para solicitar reembolsos se detallan en la política de reembolsos.',
            'Derecho de arrepentimiento en contrataciones a distancia: ' + PD + ' (el abogado debe confirmar si aplica y en qué plazo).',
          ],
        },
        {
          heading: '6. Propiedad intelectual',
          body: [
            'Todo el contenido del sitio (textos, imágenes, marcas, diseños, videos y materiales educativos) es propiedad de Towers o cuenta con la autorización correspondiente para su uso.',
            'Queda prohibida la reproducción o difusión no autorizada de materiales de Towers.',
          ],
        },
        {
          heading: '7. Limitación de responsabilidad',
          body: [
            'Towers busca ofrecer información útil y precisa, pero no garantiza la ausencia total de errores, interrupciones o cambios en la disponibilidad de contenido o servicios.',
            'Nada de lo dispuesto en estos términos limita los derechos irrenunciables que la Ley 29571 reconoce a los consumidores.',
          ],
        },
        {
          heading: '8. Libro de Reclamaciones',
          body: [
            'Conforme al Código de Protección y Defensa del Consumidor y al D.S. 011-2011-PCM, ponemos a tu disposición el Libro de Reclamaciones virtual en la página «Libro de Reclamaciones» de este sitio.',
            'Puedes acudir además a Indecopi, la autoridad nacional de protección del consumidor, cuando lo consideres necesario.',
          ],
        },
        {
          heading: '9. Ley aplicable y jurisdicción',
          body: [
            'Estas condiciones se rigen por las leyes de la República del Perú. Jurisdicción competente: ' + PD + '.',
          ],
        },
      ],
    },

    'politica-de-privacidad': {
      title: 'Política de privacidad',
      summary: 'Esta política explica qué datos personales recogemos, para qué los usamos, con quién los compartimos y cómo puedes ejercer tus derechos, conforme a la Ley 29733, Ley de Protección de Datos Personales, y su reglamento (D.S. 016-2024-JUS).',
      sections: [
        {
          heading: '1. Titular del banco de datos y responsable del tratamiento',
          body: [
            `Razón social: ${razonSocial}. RUC: ${ruc}. Domicilio: ${domicilio}. Correo de contacto: ${correo}.`,
            'Banco de datos personales: ' + PD + ' (nombre del banco de datos).',
            'Inscripción en el Registro Nacional de Protección de Datos Personales de la Autoridad Nacional de Protección de Datos Personales (ANPD): ' + PD + ' (código o número de inscripción).',
          ],
        },
        {
          heading: '2. Datos que tratamos',
          body: [
            'Recopilamos datos de identificación y contacto como nombre, documento de identidad, correo electrónico y teléfono o WhatsApp, además del idioma de interés, el objetivo de aprendizaje y otra información necesaria para atender tu consulta, inscripción o reclamo.',
            'Solo solicitamos los datos que son necesarios, pertinentes y no excesivos para cada finalidad.',
          ],
        },
        {
          heading: '3. Finalidades del tratamiento',
          body: [
            'Finalidades necesarias: responder consultas, gestionar inscripciones y matrículas, prestar el servicio educativo, coordinar la atención, comunicar información académica y atender solicitudes de soporte, reclamos y quejas.',
            'Finalidades adicionales (requieren tu consentimiento aparte y puedes negarte sin que afecte el servicio): envío de comunicaciones comerciales, promociones y encuestas. Detalle de finalidades y plazos: ' + PD + '.',
          ],
        },
        {
          heading: '4. Consentimiento',
          body: [
            'Tratamos tus datos personales con tu consentimiento previo, libre, expreso, inequívoco e informado, que otorgas al marcar las casillas de nuestros formularios, salvo los casos en que la ley permita el tratamiento sin consentimiento.',
            'Puedes revocar tu consentimiento en cualquier momento escribiendo a ' + correo + '. La revocación no tiene efecto retroactivo.',
            'Tratamiento de datos de menores de edad: se realiza con el consentimiento de su padre, madre o representante legal, según corresponda. Edades y reglas exactas: ' + PD + '.',
          ],
        },
        {
          heading: '5. Transferencias y flujo transfronterizo',
          body: [
            'Tus datos pueden ser tratados por proveedores tecnológicos y de comunicación que actúan por encargo de Towers (por ejemplo, alojamiento web, bases de datos y mensajería). Algunos pueden estar fuera del Perú; en ese caso exigimos un nivel adecuado de protección de los datos.',
            'Lista de encargados y destinatarios, y países de destino: ' + PD + '.',
            'No vendemos tus datos personales a terceros.',
          ],
        },
        {
          heading: '6. Plazo de conservación',
          body: [
            'Conservamos tus datos solo durante el tiempo necesario para cumplir las finalidades descritas y los plazos legales aplicables. Plazo de conservación: ' + PD + '.',
          ],
        },
        {
          heading: '7. Derechos ARCO y cómo ejercerlos',
          body: [
            'Como titular de datos personales puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO), además de los demás derechos que reconoce la Ley 29733 y su reglamento, como el de información y el de revocar tu consentimiento.',
            'Para ejercerlos, envía una solicitud a ' + correo + ' indicando tu nombre completo, el derecho que deseas ejercer, la descripción de tu pedido, una dirección o correo para responderte y una copia de tu documento de identidad.',
            'Plazo de respuesta: ' + PD + ' (según el reglamento vigente; el abogado debe confirmarlo).',
            'Si consideras que tu solicitud no fue atendida, puedes presentar una reclamación ante la Autoridad Nacional de Protección de Datos Personales (ANPD), del Ministerio de Justicia y Derechos Humanos.',
          ],
        },
        {
          heading: '8. Seguridad',
          body: [
            'Aplicamos medidas técnicas, organizativas y legales para proteger tus datos contra el acceso no autorizado, la pérdida o la alteración. Detalle de las medidas: ' + PD + '.',
          ],
        },
        {
          heading: '9. Cambios a esta política',
          body: [
            'Podemos actualizar esta política. La versión vigente estará siempre publicada en este sitio. Fecha de la última actualización: ' + PD + '.',
          ],
        },
      ],
    },

    'politica-de-cookies': {
      title: 'Política de cookies',
      summary: 'Utilizamos cookies para ofrecer una mejor experiencia, mejorar la seguridad y analizar el uso del sitio. Cuando Google Analytics está habilitado en el sitio, las cookies analíticas requieren tu autorización.',
      sections: [
        {
          heading: '1. ¿Qué son las cookies?',
          body: [
            'Las cookies son archivos pequeños que se almacenan en tu dispositivo cuando visitas una página web para recordar preferencias, mantener la sesión o facilitar la navegación.',
          ],
        },
        {
          heading: '2. Tipos de cookies que usamos',
          body: [
            'Cookies estrictamente necesarias: permiten que la web funcione correctamente y mantengan la seguridad básica del sitio.',
            'Cookies analíticas: con tu permiso, Google Analytics mide visitas a páginas públicas y solicitudes completadas. Puedes retirar ese permiso en cualquier momento.',
          ],
        },
        {
          heading: '3. Consentimiento',
          body: [
            'Las cookies estrictamente necesarias no requieren consentimiento según su finalidad esencial, pero las cookies de análisis, personalización o marketing sí requieren un consentimiento informado y revocable antes de su activación.',
            'Puedes cambiar tus preferencias desde esta página y borrar cookies desde la configuración de tu navegador.',
          ],
        },
        {
          heading: '4. Cómo gestionar tus preferencias',
          body: [
            'Si visitas la web, recibirás un aviso de cookies cuando sea necesario. Además, puedes eliminar cookies desde la configuración de tu navegador en cualquier momento.',
            'En caso de dudas, puedes escribirnos a ' + correo + '.',
          ],
        },
      ],
    },

    'politica-de-reembolsos': {
      title: 'Política de reembolsos',
      summary: 'Nuestra política de reembolsos busca ser clara y proporcional a la naturaleza de cada servicio, respetando los derechos que reconoce el Código de Protección y Defensa del Consumidor (Ley 29571).',
      sections: [
        {
          heading: '1. Cuándo procede un reembolso',
          body: [
            'Se evaluará un reembolso cuando exista un error de Towers, cuando Towers cancele o no preste el servicio contratado, o cuando la ley lo exija.',
            'Los pagos por matrícula, cursos o servicios podrán ser reembolsados según las condiciones de la contratación y la fecha de la solicitud.',
          ],
        },
        {
          heading: '2. Desistimiento antes de iniciar el programa',
          body: [
            'Plazo para desistir sin penalidad: ' + PD + '. Porcentaje o monto retenido por gastos administrativos, si lo hubiera: ' + PD + ' (en soles, S/).',
          ],
        },
        {
          heading: '3. Programas ya iniciados',
          body: [
            'Las clases ya impartidas o los servicios ya prestados no siempre serán objeto de reembolso. Condiciones y cálculo proporcional: ' + PD + '.',
          ],
        },
        {
          heading: '4. Formación corporativa',
          body: [
            'En programas para empresas, los reembolsos se sujetarán a lo establecido en la propuesta, contrato o acuerdo comercial firmado con Towers.',
          ],
        },
        {
          heading: '5. Cómo solicitarlo y plazo de devolución',
          body: [
            'Escríbenos a ' + correo + ' con tus datos y el comprobante de pago. También puedes registrar un reclamo en el Libro de Reclamaciones virtual de este sitio.',
            'Plazo de devolución: ' + PD + ' días hábiles. Medio de devolución: ' + PD + '.',
          ],
        },
      ],
    },

    'derechos-de-imagen': {
      title: 'Derechos de imagen',
      summary: 'Towers solo utiliza imágenes y materiales audiovisuales cuando cuenta con derecho para publicarlos, o cuando la imagen proviene de la propia institución, del propio participante o de materiales de uso autorizado.',
      sections: [
        {
          heading: '1. Criterio general',
          body: [
            'La imagen y la voz de una persona no pueden aprovecharse sin su autorización expresa (artículo 15 del Código Civil peruano). Antes de publicar fotografías, videos o testimonios, revisamos que exista consentimiento o documentación que autorice su uso.',
            'Tratándose de menores de edad, solicitamos la autorización de su padre, madre o representante legal.',
          ],
        },
        {
          heading: '2. Fuentes permitidas',
          body: [
            'Usamos materiales propios de Towers, imágenes generadas para la marca o fotografías tomadas con el debido consentimiento cuando se requiere la participación de personas.',
            'No utilizamos materiales de terceros sin verificar su titularidad, licencias o permisos de uso.',
          ],
        },
        {
          heading: '3. Solicitudes de uso o retiro',
          body: [
            'Si eres titular de una imagen o material audiovisual y consideras que se ha publicado sin tu consentimiento, puedes comunicarlo a ' + correo + ' para revisión y, si procede, eliminación o corrección.',
          ],
        },
      ],
    },

    'cumplimiento-legal': {
      title: 'Cumplimiento legal local',
      summary: 'Nuestra web y procesos se diseñan para ajustar su funcionamiento a la normativa aplicable en el Perú. Esta página es un borrador y debe ser completada por un abogado.',
      sections: [
        {
          heading: '1. Protección de datos personales',
          body: [
            'Aplicamos los principios de la Ley 29733, Ley de Protección de Datos Personales, y de su reglamento (D.S. 016-2024-JUS): legalidad, consentimiento, finalidad, proporcionalidad, calidad, seguridad y nivel de protección adecuado.',
            'Estado de la inscripción del banco de datos ante la ANPD: ' + PD + '.',
          ],
        },
        {
          heading: '2. Protección al consumidor',
          body: [
            'Respetamos el Código de Protección y Defensa del Consumidor (Ley 29571): información clara sobre precios y condiciones, atención de reclamos y Libro de Reclamaciones virtual (D.S. 011-2011-PCM y sus modificaciones).',
          ],
        },
        {
          heading: '3. Consentimiento y trazabilidad',
          body: [
            'Los formularios de la página incluyen casillas separadas para aceptar términos y privacidad, con registro de fecha y forma de aceptación en cada solicitud.',
            'Cuando se utilicen cookies no esenciales, estarán sujetas a consentimiento previo y a una opción de rechazo o configuración.',
          ],
        },
        {
          heading: '4. Otras obligaciones aplicables',
          body: [
            'Otras normas educativas, tributarias o de comercio electrónico que apliquen a Towers en el Perú: ' + PD + '.',
            'Esta página no sustituye el asesoramiento legal específico de un profesional competente.',
          ],
        },
      ],
    },
  }

  const orden = [
    'terminos-y-condiciones',
    'politica-de-privacidad',
    'politica-de-cookies',
    'politica-de-reembolsos',
    'derechos-de-imagen',
    'cumplimiento-legal',
  ]

  return {
    aviso: AVISO_BORRADOR_PERU,
    paginas,
    orden,
    enlacesExtra: [{ title: 'Libro de Reclamaciones', path: '/libro-de-reclamaciones' }],
  }
}
