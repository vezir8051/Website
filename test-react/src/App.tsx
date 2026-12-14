import { useEffect, useState, type ReactNode } from "react";
import { Shader, Swirl, ChromaFlow, FlutedGlass, FilmGrain } from "shaders/react";
import { ArrowRight, Clock, Menu, Phone, X } from "lucide-react";

const EASE = "duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]";
const TEL = "tel:+41787833834";
const MAIL = "mailto:service@thermopartner.ch";
const NAV = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Kontakt", href: "#kontakt" },
];

const SERVICES = [
  { title: "Heizungsreparatur", img: "./reparatur.webp", text: "Bei Störungen prüfen wir die Ursache, erklären die Reparaturmöglichkeiten und besprechen das weitere Vorgehen." },
  { title: "Heizungswartung", img: "./wartung.webp", text: "Wir prüfen den Zustand Ihrer Heizung und besprechen die Wartungsarbeiten, die Ihre Anlage braucht." },
  { title: "Heizungsservice", img: "./service.webp", text: "Wir begleiten Sie bei Fragen zum Betrieb und zur Betreuung Ihrer Heizungsanlage." },
  { title: "Heizungsersatz", img: "./ersatz.webp", text: "Wir prüfen mit Ihnen die Möglichkeiten für einen Heizungsersatz und klären die nächsten Planungsschritte." },
  { title: "Wärmepumpen", img: "./waermepumpe.webp", text: "Wir klären, welche Anforderungen eine Wärmepumpe an Ihre Liegenschaft stellt und welche Schritte sinnvoll sind." },
  { title: "Heizungsnotfall", img: "./notfall.webp", text: "Heizung ausgefallen? Rufen Sie uns an. Wir besprechen die Dringlichkeit und wann wir bei Ihnen sein können." },
];

function useZurichTime() {
  const fmt = () =>
    new Intl.DateTimeFormat("de-CH", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Zurich" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function RollText({ children, h = "h-[20px]" }: { children: string; h?: string }) {
  return (
    <span className={`relative block overflow-hidden ${h}`}>
      <span className={`flex flex-col transition-transform ${EASE} group-hover:-translate-y-1/2`}>
        <span className={`${h} leading-[20px]`}>{children}</span>
        <span className={`${h} leading-[20px]`} aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}

function BrandButton({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="group inline-flex w-fit items-center gap-3 rounded-full bg-brand py-2 pl-5 pr-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-hover sm:pl-6 sm:text-[14px]"
    >
      <RollText>{children}</RollText>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white sm:h-8 sm:w-8">
        <ArrowRight size={16} className={`text-brand transition-transform ${EASE} group-hover:-rotate-45`} aria-hidden="true" />
      </span>
    </a>
  );
}

function Badge({ n, children, border }: { n: number; children: ReactNode; border: string }) {
  return (
    <div className="mb-6 flex items-center gap-3 px-5 sm:mb-8 sm:px-8 lg:px-12">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-[11px] font-semibold text-white sm:h-7 sm:w-7 sm:text-[12px]">
        {n}
      </span>
      <span className={`rounded-full border ${border} px-3 py-1 text-[12px] font-medium text-gray-900 sm:px-4 sm:py-1.5 sm:text-[13px]`}>
        {children}
      </span>
    </div>
  );
}

function Hero() {
  const time = useZurichTime();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col bg-[#EFEFEF]">
      <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
        <Shader className="h-full w-full">
          <Swirl colorA="#ffffff" colorB="#f0f0f0" detail={1.7} />
          <ChromaFlow baseColor="#ffffff" downColor="#1347ae" leftColor="#1347ae" rightColor="#1347ae" upColor="#1347ae" momentum={13} radius={3.5} />
          <FlutedGlass aberration={0.61} angle={31} frequency={8} highlight={0.12} highlightSoftness={0} lightAngle={-90} refraction={4} shape="rounded" softness={1} speed={0.15} />
          <FilmGrain strength={0.05} />
        </Shader>
      </div>

      <header className="relative z-20 mx-auto w-full max-w-[1440px] p-3 sm:p-4">
        <nav className="flex items-center justify-between rounded-full bg-white p-2 sm:p-2.5" aria-label="Hauptnavigation">
          <div className="flex items-center gap-10">
            <a href="#top" className="flex h-12 items-center rounded-full pl-4 sm:h-14" aria-label="ThermoPartner Startseite">
              <img src="./logo.svg" alt="ThermoPartner" width="98" height="56" className="h-11 w-auto sm:h-12" />
            </a>
            <ul className="hidden items-center gap-8 md:flex">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[16px] font-medium text-gray-900 transition-colors duration-300 hover:text-gray-500">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <span className="hidden text-[15px] text-gray-600 lg:inline">Erreichbar Mo–Fr, 7–17 Uhr</span>
            <span className="flex items-center gap-2 text-[15px] text-gray-600">
              <Clock size={16} aria-hidden="true" /> {time} in Zürich
            </span>
            <a href={TEL} className="group flex items-center gap-3 rounded-full bg-gray-900 py-2.5 pl-6 pr-2.5 text-[15px] font-medium text-white">
              <RollText>Jetzt anrufen</RollText>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                <ArrowRight size={16} className={`text-gray-900 transition-transform ${EASE} group-hover:-rotate-45`} aria-hidden="true" />
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-[15px] font-medium text-white md:hidden"
          >
            {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            {open ? "Schliessen" : "Menü"}
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 flex items-end md:hidden ${open ? "" : "pointer-events-none invisible delay-500"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          aria-label="Menü schliessen"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`relative mx-3 mb-3 w-full rounded-2xl bg-white p-6 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "translate-y-0" : "translate-y-[calc(100%+24px)]"}`}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-[13px] text-gray-600">
            <Clock size={14} aria-hidden="true" /> {time} in Zürich · Mo–Fr, 7–17 Uhr
          </span>
          <ul className="mt-6 space-y-2">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="text-[28px] font-medium text-gray-900 sm:text-[32px]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={TEL} tabIndex={open ? 0 : -1} className="mt-8 flex items-center justify-between rounded-full bg-brand py-2 pl-6 pr-2 text-[15px] font-medium text-white">
            +41 78 783 38 34 anrufen
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
              <ArrowRight size={16} className="text-brand" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      <div className="flex-1" />

      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <p className="mb-5 text-[13px] tracking-wide text-gray-900 sm:mb-8 sm:text-[14px]">ThermoPartner GmbH, Zürich</p>
        <h1 className="text-[clamp(1.75rem,7vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900 sm:text-[clamp(2.5rem,5vw,4.2rem)]">
          Heizungsservice in Zürich:
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          Reparatur, Wartung und Ersatz
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          aus einer Hand.
        </h1>
        <div className="mt-8 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:gap-5">
          <BrandButton href={MAIL}>Anfrage senden</BrandButton>
          <a
            href={TEL}
            className="inline-flex w-fit items-center gap-2.5 rounded-[4px] bg-white px-3 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
          >
            <Phone className="h-5 w-5 text-brand sm:h-6 sm:w-6" aria-hidden="true" />
            <span className="text-[13px] font-medium text-gray-900 sm:text-[14px]">+41 78 783 38 34</span>
            <span className="rounded bg-gray-900 px-1.5 py-0.5 text-[10px] text-white sm:px-2 sm:text-[11px]">Mo–Fr 7–17</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  const small = <img src="./anspruch.webp" alt="Techniker prüft eine Heizungsanlage" className="aspect-[438/346] w-full rounded-xl object-cover sm:rounded-2xl" />;
  const large = <img src="./hero.webp" alt="Moderne Heizungsanlage im Keller" className="aspect-[3/2] w-full rounded-xl object-cover sm:rounded-2xl" />;
  return (
    <section id="ueber-uns" className="overflow-hidden bg-white pb-12 pt-16 sm:pb-16 sm:pt-20 lg:pb-24 lg:pt-32">
      <div className="mx-auto max-w-[1440px]">
        <Badge n={1} border="border-gray-200">Über ThermoPartner</Badge>
        <h2 className="mb-12 px-5 text-[clamp(1.5rem,4vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-gray-900 sm:mb-16 sm:px-8 lg:mb-28 lg:px-12">
          Ein neues Heizungsunternehmen aus Zürich.
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          Woran Sie uns messen können, sagen wir vorher.
        </h2>

        <div className="space-y-8 px-5 sm:px-8 lg:hidden">
          <p className="text-[15px] font-medium leading-[1.6] text-gray-900 sm:text-[17px]">
            Vor Beginn besprechen wir den Arbeitsumfang und die voraussichtlichen Kosten. Bei Störungen suchen wir zuerst die Ursache, bevor wir etwas ersetzen.
          </p>
          <BrandButton href="#leistungen">Unsere Leistungen</BrandButton>
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <div className="sm:w-[45%]">{small}</div>
            <div className="sm:w-[55%]">{large}</div>
          </div>
        </div>

        <div className="hidden grid-cols-[26%_1fr_48%] items-end gap-6 px-12 lg:grid xl:gap-8">
          <div className="self-end">{small}</div>
          <div className="flex justify-end self-start">
            <div className="space-y-8">
              <p className="whitespace-nowrap text-[16px] font-medium leading-[1.65] text-gray-900 xl:text-[18px]">
                Vor Beginn besprechen wir
                <br />
                Arbeitsumfang und Kosten.
                <br />
                Bei Störungen suchen wir
                <br />
                zuerst die Ursache.
              </p>
              <BrandButton href="#leistungen">Unsere Leistungen</BrandButton>
            </div>
          </div>
          <div className="self-end">{large}</div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="leistungen" className="bg-[#F5F5F5] pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-[1440px]">
        <Badge n={2} border="border-gray-300">Was wir machen</Badge>
        <h2 className="mb-10 px-5 text-[clamp(1.75rem,7vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900 sm:mb-14 sm:px-8 sm:text-[clamp(2.5rem,5vw,4.2rem)] lg:mb-16 lg:px-12">
          Unsere Leistungen
        </h2>
        <ul className="grid grid-cols-1 gap-5 px-5 sm:gap-6 sm:px-8 md:grid-cols-2 lg:gap-7 lg:px-12">
          {SERVICES.map((s, i) => {
            const dark = i % 2 === 1;
            const notfall = s.title === "Heizungsnotfall";
            const label = notfall ? "Jetzt anrufen" : "Anfrage senden";
            return (
              <li key={s.title}>
                <a href={notfall ? TEL : MAIL} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-300">
                    <img src={s.img} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                    <span
                      className={`absolute bottom-4 left-4 flex h-9 w-9 items-center justify-end overflow-hidden rounded-full pr-[11px] transition-all duration-300 ease-in-out group-hover:w-[160px] group-focus-visible:w-[160px] ${dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
                    >
                      <span className="absolute left-4 whitespace-nowrap text-[13px] font-medium opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {label}
                      </span>
                      <ArrowRight size={14} className="shrink-0 -rotate-45 transition-transform duration-300 group-hover:rotate-0" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-4 text-[13px] leading-relaxed text-gray-600 sm:text-[14px]">{s.text}</p>
                  <h3 className="mt-1 text-[14px] font-semibold text-gray-900 sm:text-[15px]">{s.title}</h3>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="kontakt" className="bg-gray-900 text-white">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:grid-cols-3 sm:px-8 lg:px-12">
        <div>
          <p className="text-[13px] text-gray-400">Telefon</p>
          <a href={TEL} className="mt-1 block text-[18px] font-medium hover:text-gray-300">+41 78 783 38 34</a>
        </div>
        <div>
          <p className="text-[13px] text-gray-400">E-Mail</p>
          <a href={MAIL} className="mt-1 block text-[18px] font-medium hover:text-gray-300">service@thermopartner.ch</a>
        </div>
        <div>
          <p className="text-[13px] text-gray-400">Adresse</p>
          <p className="mt-1 text-[18px] font-medium">Roswiesenstrasse 149, 8051 Zürich</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Services />
      </main>
      <Footer />
    </>
  );
}
