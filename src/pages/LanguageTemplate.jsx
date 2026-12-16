import AnimatedText from '@/components/ui/AnimatedText';
import { useEffect } from "react";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesColumnIncreasing,
  ChartNoAxesCombined,
  GraduationCap,
  MessagesSquare,
  Mic,
  Plane,
  MessageCircle,
  Monitor,
  Star,
  Trophy,
  UsersRound,
} from "lucide-react";
import { NavLink, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import FAQ from "../sections/Home/FAQ";
import WhatsAppLink from "../components/WhatsAppLink";
import pais from "../config/pais.js";
import TeacherCard from "../components/TeacherCard";
import { getTeachersByLanguage } from "../data/teachers";

const languagePrograms = {
  ingles: {
    name: "inglés",
    flag: "🇬🇧",
    intro:
      "Programa de Inglés con enfoque de interacción: práctica guiada con profesores y aplicación del idioma en situaciones reales.",
    levels: "Inicial · Básico · Intermedio · Avanzado",
    image: "/images/languages/programs/english.webp",
    flagImage: "/images/languages/flags/english.webp",
  },
  frances: {
    name: "francés",
    flag: "🇫🇷",
    intro:
      "Aprende francés con práctica guiada, interacción y aplicación en situaciones cotidianas.",
    levels: "Inicial · Básico · Intermedio",
    image: "/images/languages/programs/french.webp",
    flagImage: "/images/languages/flags/french.webp",
  },
  portugues: {
    name: "portugués",
    flag: "🇧🇷",
    intro:
      "Comunícate en portugués con confianza a través de práctica guiada y situaciones de la vida real.",
    levels: "Inicial · Básico · Intermedio",
    image: "/images/languages/programs/portuguese.webp",
    flagImage: "/images/languages/flags/portuguese.webp",
  },
  aleman: {
    name: "alemán",
    flag: "🇩🇪",
    intro:
      "Construye una base sólida en alemán con estructura, práctica guiada e interacción.",
    levels: "Inicial · Básico · Intermedio",
    image: "/images/languages/programs/german.webp",
    flagImage: "/images/languages/flags/german.webp",
  },
  italiano: {
    name: "italiano",
    flag: "🇮🇹",
    intro:
      "Acércate al italiano a través de la práctica, la interacción y su cultura.",
    levels: "Inicial · Básico",
    image: "/images/languages/programs/italian.webp",
    flagImage: "/images/languages/flags/italian.webp",
  },
};

const highlights = [
  { label: "Método práctico y conversacional", icon: UsersRound },
  { label: "Profesores expertos", icon: ChartNoAxesColumnIncreasing },
  { label: "Resultados reales en tu vida", icon: Star },
];
const goals = [
  ["Crecer profesionalmente", BriefcaseBusiness],
  ["Vivir en otro país", Plane],
  ["Estudiar", GraduationCap],
  ["Viajar", Plane],
  ["Comunicarte con confianza", MessageCircle],
  ["Desarrollo personal", MessageCircle],
];
const methodologySteps = [
  [
    "Comprendes",
    "Bases sólidas de gramática y vocabulario en contextos reales.",
    BookOpen,
  ],
  ["Practicas", "Conversación constante y actividades dinámicas.", Mic],
  [
    "Aplicas",
    "Usas lo aprendido en situaciones de tu vida real.",
    MessagesSquare,
  ],
  [
    "Consolidas",
    "Refuerzas tu aprendizaje con retroalimentación continua.",
    ChartNoAxesCombined,
  ],
  [
    "Avanzas",
    "Alcanzas tus objetivos con el acompañamiento de nuestros profesores.",
    Trophy,
  ],
];
const todasModalidades = [
  [
    "Presencial",
    "/images/modalities/in-person.webp",
    UsersRound,
    "Asiste a clases en una sede, practica en persona con tu docente y comparte el proceso con otros estudiantes.",
  ],
  [
    "Virtual",
    "/images/modalities/online.webp",
    Monitor,
    "Conéctate a clases en vivo desde donde estés e interactúa con tu docente y compañeros en línea.",
  ],
  [
    "Híbrida",
    "/images/modalities/hybrid.webp",
    Building2,
    "Combina clases presenciales y virtuales para adaptar tu aprendizaje a tus horarios y necesidades.",
  ],
];
// Sin sede (pais.soloOnline) solo se ofrece la modalidad virtual.
const modalities = pais.soloOnline ? todasModalidades.filter(([titulo]) => titulo === "Virtual") : todasModalidades;
const communityVideos = [
  {
    title: "Comunidad que te impulsa",
    url: "https://www.instagram.com/reel/C9Qq_FTJ8rK/",
    embedUrl: "https://www.instagram.com/reel/C9Qq_FTJ8rK/embed",
  },
  {
    title: "Actividades en la vida real",
    url: "https://www.instagram.com/reel/DexwLDIuTBz/",
    embedUrl: "https://www.instagram.com/reel/DexwLDIuTBz/embed",
  },
];
function LanguageTemplate() {
  const { language } = useParams();
  const program = languagePrograms[language?.toLowerCase()];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [language]);

  if (!program)
    return (
      <>
        <Navbar />
        <main className="grid min-h-[60vh] place-items-center px-6 text-center">
          <div>
            <h1 className="text-4xl font-semibold text-[#071026]">
              <AnimatedText>Idioma no encontrado</AnimatedText>
            </h1>
            <NavLink
              className="mt-6 inline-flex rounded-xl bg-[#e83e33] px-5 py-3 font-semibold text-white"
              to="/idiomas"
            >
              Ver todos los idiomas
            </NavLink>
          </div>
        </main>
        <Footer />
      </>
    );

  const whatsappMessage = `Hola, quiero información sobre el curso de ${program.name}.`;
  const languageTeachers = getTeachersByLanguage(language?.toLowerCase());

  return (
    <>
      <Navbar />
      <main
        className="language-template language-template--enter bg-[#f7f4f3] text-[#071026]"
        key={program.name}
      >
        <section className="overflow-hidden px-[6%] py-14 lg:px-[10%] lg:py-20">
          <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <div className="max-w-[590px]">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#f13d35]">
                IDIOMAS
              </p>
              <h1 className="mt-4 text-4xl font-bold italic leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                <AnimatedText per="line">{`Aprende ${program.name} para\nusarlo donde realmente\nimporta.`}</AnimatedText>
              </h1>
              <p className="mt-6 max-w-[530px] text-base leading-[1.55] text-[#183454] sm:text-lg">
                {program.intro}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WhatsAppLink
                  className="language-action inline-flex items-center justify-center gap-3 rounded-xl bg-[#f13d35] px-6 py-4 text-base font-bold text-white shadow-[0_8px_18px_rgb(241_61_53_/_22%)]"
                  message={whatsappMessage}
                  rel="noreferrer"
                  target="_blank"
                >
                  Escríbenos por WhatsApp
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </WhatsAppLink>
                <NavLink
                  className="language-action inline-flex items-center justify-center rounded-xl border-2 border-[#f13d35] px-6 py-3.5 text-base font-bold text-[#f13d35]"
                  to="/prueba-de-nivel"
                >
                  Haz tu prueba de nivel
                </NavLink>
              </div>

              <div className="mt-6 grid gap-2 sm:grid-cols-3">
                {highlights.map(({ label, icon: Icon }) => (
                  <div
                    className="group flex min-h-[62px] items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-[0_5px_15px_rgb(23_35_58_/_8%)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_22px_rgb(23_35_58_/_14%)] motion-reduce:transform-none"
                    key={label}
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#fff0eb] text-[#8c281f] transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-[11px] leading-[1.25] text-[#71809a]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-[#e8e4e2]">
              <img
                src={program.image}
                alt={`Programa de ${program.name}`}
                className="block h-auto w-full rounded-[2rem]"
              />
              <div className="absolute bottom-6 right-5 flex flex-row items-center gap-3 rounded-[8px] bg-white px-4 py-3 text-[#101820] shadow-[0_6px_16px_rgb(0_0_0_/_16%)] sm:bottom-8 sm:right-8">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#e6e9ed] bg-[#fff9f7] text-3xl leading-none"
                  aria-label={`Bandera de ${program.name}`}
                >
                  {program.flagImage ? (
                    <img
                      src={program.flagImage}
                      alt={`Bandera de ${program.name}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    program.flag
                  )}
                </span>
                <span className="w-[145px] text-sm font-semibold leading-[1.15] sm:text-base">
                  Un mundo de oportunidades
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-white px-[6%] py-14 lg:px-[10%] lg:py-20">
          <div className="mx-auto max-w-[1280px]">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
              LAS PERSONAS DETRÁS DE TU APRENDIZAJE
            </p>
            <h2 className="mt-5 max-w-[1100px] text-3xl font-bold italic leading-[1.02] tracking-[-0.05em] text-[#101820] sm:text-5xl lg:text-6xl">
              <AnimatedText>¿Para qué quieres aprender un idioma?</AnimatedText>
            </h2>
            <p className="mt-6 max-w-[760px] text-base font-medium leading-7 text-[#294d78] sm:text-lg">
              Estas categorías te ayudan a orientar tu búsqueda.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
              {goals.map(([label, Icon]) => (
                <div
                  className="group relative flex min-h-[104px] min-w-0 items-center gap-3 overflow-hidden rounded-2xl border-2 border-[#ead3cb] bg-white px-4 py-4 shadow-[0_8px_20px_rgb(23_35_58_/_8%)] transition duration-500 hover:-translate-y-1 hover:border-[#e83e33] hover:shadow-[0_18px_30px_rgb(232_62_51_/_18%)] sm:min-h-[112px] sm:gap-4 sm:px-5"
                  key={label}
                >
                  <span
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#fff0eb] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff0eb] text-[#8b2b20] transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#f13d35] group-hover:text-white sm:h-14 sm:w-14">
                    <Icon
                      className="h-6 w-6 transition-transform duration-500 group-hover:scale-110 sm:h-7 sm:w-7"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="relative min-w-0 flex-1 text-base font-medium leading-tight text-[#071026] transition-colors duration-300 group-hover:text-[#e83e33] sm:text-lg lg:text-base xl:text-lg">
                    {label}
                  </span>
                  <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#fff0eb] text-[#8b2b20] transition duration-500 group-hover:bg-[#f13d35] group-hover:text-white">
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-45"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#f7f4f3] px-[6%] py-14 lg:px-[3.55%] lg:py-20">
          <div className="mx-auto max-w-[1340px]">
            <h2 className="text-4xl font-bold italic leading-[1.05] tracking-[-0.045em] text-[#101820] sm:text-5xl lg:text-6xl">
              <AnimatedText>Así aprendes en Towers</AnimatedText>
            </h2>
            <p className="mt-3 max-w-[760px] text-base leading-6 text-[#183454] sm:text-lg">
              <AnimatedText>Interacción, cuatro habilidades, grupos semipersonalizados y
              aplicación en situaciones cotidianas.</AnimatedText>
            </p>

            <div className="mt-8 grid snap-x snap-mandatory gap-3 overflow-x-auto pb-4 sm:grid-cols-2 lg:grid-cols-5 lg:justify-items-center lg:overflow-visible lg:pb-0">
              {methodologySteps.map(([title, description, Icon], index) => (
                <article
                  className="flex min-h-[296px] w-full max-w-[258px] snap-start flex-col rounded-xl border border-[#d9dfe8] bg-white px-3.5 py-4 text-[#111827] shadow-[0_5px_8px_rgb(0_0_0_/_18%)] transition-transform duration-300 hover:-translate-y-1 sm:max-w-[270px] lg:max-w-[230px] lg:min-h-[310px]"
                  key={title}
                >
                  <span className="self-start text-left text-sm font-semibold text-[#9ca3af]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col items-center justify-center text-center">
                    <Icon
                      className="h-20 w-20 shrink-0 text-[#ff2d4d] lg:h-14 lg:w-14 xl:h-16 xl:w-16"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 w-full break-words text-xl font-extrabold leading-tight tracking-[-0.045em] sm:text-[22px] lg:text-lg xl:text-xl">
                      {title}
                    </h3>
                    <p className="mt-2 w-full break-words text-sm leading-5 text-[#263244] lg:text-[13px] xl:text-sm">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <NavLink
              className="language-action mx-auto mt-5 flex w-full max-w-[785px] items-center justify-center rounded-xl bg-[#f33d34] px-5 py-3.5 text-xl font-bold text-white shadow-sm"
              to="/metodologia"
            >
              Conocer nuestra metodología
              <ArrowRight className="ml-2 h-6 w-6" aria-hidden="true" />
            </NavLink>
          </div>
        </section>

        <div className="relative z-10 mx-auto max-w-[1340px]">
          
          <h2 className="mt-5 text-4xl font-bold italic leading-[1.05] tracking-[-0.045em] text-[#101820] sm:text-5xl lg:text-6xl">
            <AnimatedText>Cómo puedes estudiar</AnimatedText>
          </h2>

          <div className={`mt-8 grid gap-5 ${pais.soloOnline ? "mx-auto max-w-[420px]" : "lg:grid-cols-3"}`}>
            {modalities.map(([title, image, Icon, description], index) => (
              <article
                className="language-modality-card group overflow-hidden rounded-xl border border-white/40 bg-white/95 shadow-[0_10px_25px_rgb(0_0_0_/_22%)]"
                style={{ "--card-delay": `${index * 120}ms` }}
                key={title}
              >
                <div className="relative flex h-[180px] items-center justify-center overflow-hidden bg-[#183454]">
                  <img
                    className="absolute inset-0 z-0 h-full w-full object-cover opacity-75"
                    src={image}
                    alt=""
                  />
                  <span className="absolute bottom-0 left-7 z-30 grid h-[82px] w-[102px] translate-y-0 place-items-center rounded-t-2xl bg-white text-[#f13d35] shadow-[0_-5px_15px_rgb(0_0_0_/_12%)]">
                    <Icon
                      className="h-11 w-11"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <div className="px-7 pb-6 pt-12">
                  <h3 className="text-2xl font-bold text-[#071026]">{title}</h3>
                  <p className="mt-4 min-h-[58px] text-base leading-6 text-[#4b5563]">
                    {description}
                  </p>
                  <NavLink
                    className="mt-5 flex items-center justify-center rounded-xl bg-[#08244a] px-5 py-3 text-lg font-bold text-white"
                    to="/modalidades"
                  >
                    Ver Modalidad 
                  </NavLink>
                </div>
              </article>
            ))}
          </div>
        </div>

        <section className="bg-[#f7f4f3] px-[6%] py-14 lg:px-[8%] lg:py-20">
          <div className="mx-auto max-w-[1180px]">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#071026]">
              LAS PERSONAS DETRÁS DE TU APRENDIZAJE
            </p>
            <h2 className="mt-5 max-w-[1100px] text-4xl font-bold italic leading-[1.02] tracking-[-0.05em] text-[#101820] sm:text-5xl lg:text-6xl">
              <AnimatedText>Conoce quién va a acompañar tu aprendizaje</AnimatedText>
            </h2>

            <div
              className={`mt-10 grid gap-6 ${
                languageTeachers.length === 1
                  ? 'mx-auto w-full max-w-[380px] grid-cols-1'
                  : languageTeachers.length === 2
                    ? 'mx-auto w-full max-w-[780px] md:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {languageTeachers.length > 0 ? languageTeachers.map((teacher) => (
                <TeacherCard key={teacher.id} teacher={teacher} />
              )) : (
                <p className="text-base leading-7 text-[#294d78]">{pais.docentes.mensajeVacio || `Pronto compartiremos los perfiles de docentes de ${program.name}.`}</p>
              )}
            </div>
          </div>
        </section>
        <section className="overflow-hidden bg-white px-[6%] py-14 lg:px-[8%] lg:py-20">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="max-w-[540px]">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#f13d35]">
                IDIOMAS
              </p>
              <h2 className="mt-5 text-5xl font-bold italic leading-[1.02] tracking-[-0.05em] text-[#101820] sm:text-6xl">
                <AnimatedText>La práctica continúa fuera del salón</AnimatedText>
              </h2>
              <p className="mt-7 max-w-[500px] text-lg leading-7 text-[#294d78]">
                Club y comunidad, actividades e interacción entre estudiantes.
              </p>
              <NavLink
                className="language-action mt-8 inline-flex items-center gap-5 rounded-xl bg-[#f13d35] px-8 py-4 text-lg font-bold text-white shadow-[0_8px_18px_rgb(241_61_53_/_22%)]"
                to="/experiencia-towers"
              >
                Descubrir Experiencia Towers
                <ArrowRight className="h-6 w-6" aria-hidden="true" />
              </NavLink>
            </div>

            <div className="grid items-start gap-5 sm:grid-cols-2">
              {communityVideos.map(({ title, url, embedUrl }) => (
                <article className="min-w-0 overflow-hidden rounded-[1.5rem] bg-white p-3 shadow-[0_12px_30px_rgb(23_35_58_/_12%)]" key={url}>
                  <h3 className="mb-3 px-2 text-xl font-bold text-[#071026]">
                    {title}
                  </h3>
                  <iframe
                    className="h-[540px] w-full rounded-xl bg-[#f7f4f3]"
                    src={embedUrl}
                    title={`Video de Instagram: ${title}`}
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                  <a
                    className="mt-3 block text-center text-sm font-semibold text-[#183454] underline-offset-4 hover:text-[#f13d35] hover:underline"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver en Instagram
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FAQ />
      <Footer />
    </>
  );
}

export default LanguageTemplate;
