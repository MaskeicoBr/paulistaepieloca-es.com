import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Award,
  BadgeCheck,
  CheckCircle2,
  Fan,
  GraduationCap,
  HardHat,
  MapPin,
  Menu,
  MessageCircle,
  Radar,
  Radio,
  ShieldCheck,
  Timer,
  Triangle,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import {
  ADDRESS,
  CATALOG,
  MAPS_LINK,
  NR_BADGES,
  PHONE_1_LABEL,
  PHONE_2_LABEL,
  WHATSAPP_2,
  waLink,
  type CatalogItem,
} from "@/components/site/data";

import logo from "@/assets/logo-paulista.png";
import heroImg from "@/assets/hero-tripe.jpg";
import detectorImg from "@/assets/detector-gases-real.webp.asset.json";
import exaustorImg from "@/assets/exaustor.jpg";
import episImg from "@/assets/epis.jpg";

const TITLE =
  "Paulista EPI & Equipamentos | Locação de Detector de Gases, Tripé, Exaustor e Venda de EPIs em Paulista - PE";
const DESCRIPTION =
  "Locação de detector de gases, tripé para espaço confinado, exaustor e insuflador e venda de EPIs em Paulista - PE. Treinamentos de NRs com certificado incluso.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Paulista EPI & Equipamentos",
          description: DESCRIPTION,
          telephone: ["+5581981761731", "+5581983645203"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "R. Trinta e Seis, Maranguape I",
            addressLocality: "Paulista",
            addressRegion: "PE",
            postalCode: "53441-165",
            addressCountry: "BR",
          },
          areaServed: "Paulista - PE e Região Metropolitana do Recife",
        }),
      },
    ],
  }),
});

const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#produtos", label: "Produtos e Serviços" },
  { href: "#treinamentos", label: "Treinamentos" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#localizacao", label: "Localização" },
  { href: "#contato", label: "Contato" },
];

const ICONS: Record<CatalogItem["icon"], typeof Radar> = {
  detector: Radar,
  tripe: Triangle,
  exaustor: Fan,
  treinamento: GraduationCap,
  equipamentos: Wrench,
  epi: HardHat,
};

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 lg:px-8">
        <a href="#inicio" className="flex min-w-0 items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-graphite p-1">
            <img src={logo} alt="Logotipo Paulista EPI & Equipamentos" width={48} height={48} />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg leading-none font-bold tracking-wide text-foreground uppercase">
              Paulista <span className="text-primary">EPI</span>
            </span>
            <span className="block truncate text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              &amp; Equipamentos
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <Button variant="cta" size="sm" asChild>
            <a
              href={waLink("Olá! Gostaria de solicitar um orçamento.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar Orçamento
            </a>
          </Button>
        </nav>

        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-md border border-border text-foreground lg:hidden"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 py-3 lg:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-2 py-2.5 text-sm font-medium text-foreground hover:bg-surface-2"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-surface pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-graphite uppercase">
            <ShieldCheck className="size-3.5 text-primary" /> RECIFE E TODA REGIÃO METROPOLITANA
          </span>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-foreground uppercase sm:text-5xl lg:text-6xl">
            Locação e venda de <span className="text-primary">equipamentos</span> e EPIs para
            segurança do trabalho
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Detector de gases, tripé de resgate em espaço confinado, exaustor, insuflador, filtrante
            de ar mandado, rádio comunicação Motorola e EPIs em geral — com equipamentos calibrados,
            entrega ágil e treinamentos de NRs com certificado.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="cta" size="xl" asChild>
              <a
                href={waLink("Olá! Gostaria de solicitar um orçamento.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle /> Solicitar Orçamento
              </a>
            </Button>
            <Button variant="steel" size="xl" asChild>
              <a
                href={waLink("Olá! Gostaria de solicitar um orçamento.", WHATSAPP_2)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar por outro número
              </a>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              ["Locação", "Imediata"],
              ["Equipamentos", "Calibrados"],
              ["Treinamentos", "Com certificado"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] tracking-wide text-muted-foreground uppercase">
                  {label}
                </dt>
                <dd className="font-display text-lg font-bold text-graphite uppercase">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
            <img
              src={heroImg}
              alt="Profissional de segurança ao lado de tripé de resgate em espaço confinado"
              width={1400}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 hidden items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-[var(--shadow-card)] sm:flex">
            <BadgeCheck className="size-6 text-primary" />
            <div>
              <p className="font-display text-sm font-bold text-foreground uppercase">
                Equipamentos certificados
              </p>
              <p className="text-xs text-muted-foreground">Calibração e inspeção documentadas</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Sobre() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1fr_1fr] lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            Sobre a empresa
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            Paulista EPI &amp; Equipamentos
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Somos uma empresa especializada em locação e venda de equipamentos de segurança do
            trabalho e EPIs, atuando em Paulista - PE e região. Atendemos indústrias, construtoras,
            prestadoras de serviço e equipes de manutenção que precisam de equipamentos confiáveis
            para cumprir as Normas Regulamentadoras sem travar a operação.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Trabalhamos com equipe experiente, preços competitivos e atendimento personalizado: você
            fala direto com quem entende do equipamento, recebe o orçamento rápido pelo WhatsApp e
            conta com suporte técnico durante todo o período de locação.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Equipe técnica experiente",
              "Preços competitivos",
              "Agilidade na locação",
              "Equipamentos calibrados e certificados",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-graphite">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="grid grid-cols-2 gap-4 self-center">
          <img
            src={detectorImg.url}
            alt="Detector de gases portátil para locação"
            loading="lazy"
            width={1000}
            height={1000}
            className="col-span-1 h-48 w-full rounded-xl border border-border object-cover"
          />
          <img
            src={exaustorImg}
            alt="Exaustor e insuflador para espaço confinado"
            loading="lazy"
            width={1024}
            height={768}
            className="col-span-1 h-48 w-full rounded-xl border border-border object-cover"
          />
          <img
            src={episImg}
            alt="Capacete, óculos de proteção, luvas e protetor auricular"
            loading="lazy"
            width={1024}
            height={768}
            className="col-span-2 h-56 w-full rounded-xl border border-border object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Produtos() {
  return (
    <section id="produtos" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Catálogo</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            Produtos e Serviços
          </h2>
          <p className="mt-4 text-muted-foreground">
            Locação e venda para espaço confinado, trabalho em altura e proteção individual. Peça o
            orçamento do item que você precisa direto pelo WhatsApp.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOG.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal
                as="article"
                key={item.id}
                delay={index * 60}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-colors hover:border-primary"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/10">
                    <Icon className="size-6 text-primary" strokeWidth={1.75} />
                  </span>
                  {item.badge && (
                    <span className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-graphite uppercase">
                      {item.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 font-display text-xl leading-tight font-bold text-foreground uppercase">
                  {item.name}
                </h3>
                {item.image && (
                  <img
                    src={item.image}
                    alt={`Foto de ${item.name}`}
                    loading="lazy"
                    width={800}
                    height={600}
                    className="mt-4 h-48 w-full rounded-xl border border-border bg-surface-2 object-contain"
                  />
                )}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <Button variant="cta" className="mt-6 w-full" asChild>
                  <a href={waLink(item.message)} target="_blank" rel="noopener noreferrer">
                    Solicitar Orçamento
                  </a>
                </Button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Treinamentos() {
  return (
    <section id="treinamentos" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal className="overflow-hidden rounded-3xl border border-border bg-surface-2 p-8 lg:p-12">
          <div className="h-1 w-24 hazard-line rounded-full" />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
                Treinamentos de NRs com Certificado
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                Oferecemos treinamentos em todas as Normas Regulamentadoras (NRs) aplicáveis à sua
                empresa, com certificado incluso em todos os cursos. Turmas iniciais, reciclagens e
                capacitações in company, conduzidas por instrutores da área.
              </p>
              <Button variant="cta" size="lg" className="mt-8" asChild>
                <a
                  href={waLink(
                    "Olá! Gostaria de consultar os treinamentos de NRs disponíveis.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GraduationCap /> Consultar Treinamentos Disponíveis
                </a>
              </Button>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:content-start">
              {NR_BADGES.map((nr) => (
                <li
                  key={nr.code}
                  className="rounded-xl border border-border bg-card px-4 py-3 shadow-sm"
                >
                  <p className="font-display text-base font-bold text-primary">{nr.code}</p>
                  <p className="text-xs text-muted-foreground">{nr.label}</p>
                </li>
              ))}
              <li className="rounded-xl border border-dashed border-steel/50 bg-card px-4 py-3 text-xs text-muted-foreground sm:col-span-2">
                Estes são apenas exemplos — atendemos <strong>todas as NRs</strong> aplicáveis à sua
                operação.
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const DIFERENCIAIS = [
  {
    icon: Timer,
    title: "Locação Rápida e Prática",
    text: "Equipamentos disponíveis para locação imediata, com processo simples e entrega ágil.",
  },
  {
    icon: ShieldCheck,
    title: "Equipamentos Confiáveis",
    text: "Detector de gases, tripés e exaustores calibrados, revisados e prontos para uso.",
  },
  {
    icon: Award,
    title: "Treinamentos com Certificado",
    text: "Capacitação completa em NRs, com certificação inclusa em todos os cursos.",
  },
  {
    icon: Radio,
    title: "Atendimento Direto",
    text: "Orçamento rápido via WhatsApp, com dois canais de contato sempre disponíveis.",
  },
];

function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            Diferenciais
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            Por que escolher a Paulista EPI &amp; Equipamentos
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIFERENCIAIS.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 70}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <item.icon className="size-7 text-primary" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-lg font-bold text-foreground uppercase">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Localizacao() {
  return (
    <section id="localizacao" className="bg-background py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1fr_1.3fr] lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            Localização
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            Onde estamos
          </h2>
          <p className="mt-5 flex items-start gap-3 text-muted-foreground">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
            {ADDRESS}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Atendemos Paulista, Recife, Olinda, Igarassu, Abreu e Lima e toda a Região Metropolitana.
          </p>
          <Button variant="steel" className="mt-6" asChild>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
              <MapPin /> Abrir no Google Maps
            </a>
          </Button>
        </Reveal>
        <Reveal delay={100} className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
          <iframe
            title="Mapa da localização da Paulista EPI & Equipamentos"
            src="https://www.google.com/maps?q=R.+Trinta+e+Seis,+Maranguape+I,+Paulista+-+PE,+53441-165&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full border-0"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Contato() {
  return (
    <section id="contato" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Contato</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            Solicite seu orçamento
          </h2>
          <p className="mt-4 text-muted-foreground">
            Envie os dados do que você precisa e responderemos pelo WhatsApp com preço e
            disponibilidade.
          </p>
          <div className="mt-6 grid gap-3">
            {[
              { label: PHONE_1_LABEL, number: undefined },
              { label: PHONE_2_LABEL, number: WHATSAPP_2 },
            ].map((phone) => (
              <a
                key={phone.label}
                href={waLink("Olá! Gostaria de solicitar um orçamento.", phone.number)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 font-semibold text-graphite transition-colors hover:border-primary"
              >
                <MessageCircle className="size-5 text-primary" />
                WhatsApp {phone.label}
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal
          delay={100}
          className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] lg:p-8"
        >
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <span className="inline-grid h-20 w-20 place-items-center rounded-xl bg-graphite p-2">
            <img
              src={logo}
              alt="Logotipo Paulista EPI & Equipamentos"
              loading="lazy"
              width={80}
              height={80}
            />
          </span>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Locação e venda de equipamentos de segurança do trabalho, detecção de gases e EPIs em
            Paulista - PE.
          </p>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold tracking-wide text-foreground uppercase">
            Navegação
          </h3>
          <ul className="mt-3 space-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold tracking-wide text-foreground uppercase">
            Contato
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>WhatsApp: {PHONE_1_LABEL}</li>
            <li>WhatsApp: {PHONE_2_LABEL}</li>
            <li>{ADDRESS}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-border px-4 pt-6 lg:px-8">
        <p className="text-xs text-muted-foreground">
          © Paulista EPI &amp; Equipamentos — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Produtos />
        <Treinamentos />
        <Diferenciais />
        <Localizacao />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
