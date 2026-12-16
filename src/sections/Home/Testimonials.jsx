import AnimatedText from '@/components/ui/AnimatedText';
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  UserRoundCheck,
  UsersRound,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import pais from '../../config/pais.js'

const studyOptions = [
  {
    title: 'Clases grupales',
    description: 'Aprende en comunidad',
    path: '/modalidades',
    icon: UsersRound,
  },
  {
    title: 'Clases personalizadas',
    description: 'Un plan para ti',
    path: '/modalidades',
    icon: UserRoundCheck,
  },
  {
    title: 'Inglés empresarial',
    description: 'Impulsa tu negocio',
    path: '/experiencia-towers',
    icon: BriefcaseBusiness,
  },
]

function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white px-[5%] pb-20 pt-14 text-white sm:pb-24 sm:pt-16 lg:px-[7%]">
      <div
        className="absolute inset-x-0 bottom-[90px] top-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/testimonials/coliseo.webp')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-[90px] top-0 bg-[linear-gradient(90deg,rgb(3_24_58_/_88%)_0%,rgb(10_25_57_/_70%)_38%,rgb(136_20_35_/_72%)_72%,rgb(239_58_48_/_76%)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-14">
          <div className="max-w-[700px]">
            
            <h2 className="m-0 max-w-[620px] text-3xl font-bold italic leading-[1.02] tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl"><AnimatedText per="line">{"Una sola experiencia,\ndistintas formas."}</AnimatedText></h2>
            <p className="mt-5 max-w-[600px] text-base leading-[1.5] text-white/85 sm:text-lg">
              <AnimatedText>{pais.textos.testimoniosModalidades}</AnimatedText>
            </p>
            <NavLink
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#f33d35] px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_25px_rgb(0_0_0_/_15%)] transition hover:-translate-y-0.5 hover:bg-[#df3029] sm:max-w-[520px]"
              to="/modalidades"
            >
              Conocer cómo estudiar
              <ArrowRight className="ml-3 h-6 w-6" aria-hidden="true" />
            </NavLink>
          </div>

          <div className="rounded-[1.4rem] bg-white p-4 text-[#071026] shadow-[0_20px_50px_rgb(0_0_0_/_20%)] sm:p-5">
            <div className="space-y-3">
              {studyOptions.map(({ title, description, path, icon: Icon }) => (
                <NavLink
                  className="group flex items-center gap-4 rounded-xl p-2 transition hover:bg-[#fff1ee]"
                  key={title}
                  to={path}
                >
                  <span className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-[1.2rem] bg-[#fff0eb] text-[#7d2118]">
                    <Icon className="h-10 w-10" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <strong className="block text-xl font-bold leading-tight sm:text-2xl">
                      {title}
                    </strong>
                    <span className="mt-1 block text-base text-[#8a919b]">
                      {description}
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#fff0eb] text-[#7d2118] transition group-hover:bg-[#f33d35] group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </NavLink>
              ))}
            </div>
          </div>
        </div>

        <div className="group relative mt-10 flex translate-y-1/2 flex-col justify-between gap-4 rounded-[1.3rem] bg-white p-5 text-[#071026] shadow-[0_16px_35px_rgb(0_0_0_/_25%)] transition-shadow duration-300 hover:shadow-[0_22px_45px_rgb(0_0_0_/_30%)] sm:flex-row sm:items-center sm:p-6 lg:mt-12">
          <div>
            <h3 className="m-0 text-2xl font-bold italic tracking-[-0.04em] sm:text-3xl">
              ¿Buscas formación para tu equipo?
            </h3>
            <p className="mt-2 text-sm text-[#405878] sm:text-base">
              Proceso y propuesta diferenciados para empresas.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:min-w-[320px]">
            <NavLink
              className="group/button inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#f33d35] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_18px_rgb(243_61_53_/_20%)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#df3029] hover:shadow-[0_12px_24px_rgb(243_61_53_/_30%)] active:translate-y-0 active:scale-[0.98]"
              to="/empresas"
            >
              Towers para empresas
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/button:translate-x-1" aria-hidden="true" />
            </NavLink>
            <span className="text-center text-xs text-[#526174]">
              Para más información, entra a Towers para empresas
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
