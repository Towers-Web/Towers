import AnimatedText from '@/components/ui/AnimatedText'
import pais from '../config/pais.js'

// Equipo de asesores: foto y nombre. La lista vive en src/config/paises/<codigo>.js.
function AdvisorsSection() {
  const asesores = pais.asesores ?? []
  if (asesores.length === 0) return null

  return (
    <section className="bg-[#f7f4f3] px-[6%] py-14 lg:px-[8%] lg:py-20" aria-labelledby="asesores-titulo">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#f13d35]">
          Nuestro equipo
        </p>
        <h2 id="asesores-titulo" className="mt-5 max-w-[900px] text-4xl font-bold italic leading-[1.02] tracking-[-0.05em] text-[#101820] sm:text-5xl lg:text-6xl">
          <AnimatedText>Conoce a nuestros asesores</AnimatedText>
        </h2>
        <p className="mt-5 max-w-[560px] text-lg leading-7 text-[#294d78]">
          Te orientan para elegir el idioma, la modalidad y el horario que mejor se ajustan a ti.
        </p>

        <ul className="m-0 mt-10 flex list-none flex-wrap justify-center gap-4 p-0 lg:gap-5">
          {asesores.map((asesor) => (
            <li key={asesor.nombre} className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(20%-1rem)]">
              <figure className="group m-0 flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9dfe8] bg-white shadow-[0_10px_24px_rgb(23_35_58_/_10%)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_34px_rgb(23_35_58_/_18%)]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    src={asesor.foto}
                    alt={`Foto de ${asesor.nombre}`}
                    width="800"
                    height="800"
                    loading="lazy"
                  />
                </div>
                <figcaption className="flex grow flex-col items-center justify-center px-3 py-4 text-center">
                  <span className="text-base font-bold leading-tight tracking-[-0.02em] text-[#101820] sm:text-lg">{asesor.nombre}</span>
                  <span className="mt-3 h-[3px] w-8 rounded-full bg-[#f13d35] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default AdvisorsSection
