import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Dumbbell, Lock, MessagesSquare, PlayCircle, Salad, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { OFFER } from "@/lib/offer";
import { Reveal } from "@/components/reveal";

const TITLE = "Landing Page Teste — transforme interesse em ação";
const DESCRIPTION =
  "Uma landing page pronta para apresentar seu produto, serviço ou comunidade com clareza e impacto.";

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
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const BENEFITS = [
  {
    icon: Dumbbell,
    title: "Conteúdo completo",
    text: "Apresente sua solução de forma simples, direta e fácil de entender.",
  },
  {
    icon: Salad,
    title: "Experiência organizada",
    text: "Conduza visitantes por uma jornada clara, sem excesso de informação.",
  },
  {
    icon: PlayCircle,
    title: "Demonstração prática",
    text: "Mostre o valor do que você oferece e ajude o público a tomar uma decisão.",
  },
  {
    icon: MessagesSquare,
    title: "Relacionamento próximo",
    text: "Crie conexão com sua audiência e incentive o próximo passo.",
  },
];

const FAQ = [
  {
    q: "Para quem é esta página?",
    a: "Para quem quer apresentar um produto, serviço, comunidade ou oferta de maneira profissional.",
  },
  {
    q: "Posso trocar os textos?",
    a: "Sim. Todos os textos foram organizados para você adaptar à sua marca e ao seu público.",
  },
  {
    q: "Posso adicionar minhas imagens?",
    a: "Sim. A estrutura está pronta para receber as imagens e os conteúdos da sua oferta.",
  },
  {
    q: "Como começo?",
    a: "Personalize a identidade visual, os textos e o botão de ação para publicar sua própria oferta.",
  },
];

const MARQUEE = ["Clareza", "Conexão", "Resultado", "Estratégia", "Ação", "Sua marca"];

function ActionButton({ label = "Quero começar" }: { label?: string }) {
  return (
    <Button asChild variant="hero" size="xl" className="group w-full sm:w-auto">
      <a href="#contato">
        {label}
        <ArrowRight className="size-5! transition-transform group-hover:translate-x-1" />
      </a>
    </Button>
  );
}

function Index() {
  return (
    <main className="overflow-x-hidden pb-20 md:pb-0">
      <section className="grain relative flex min-h-[88svh] flex-col overflow-hidden md:min-h-[92svh]">
        <div aria-hidden="true" className="hero-backdrop" />
        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-10 md:py-7">
          <a
            href="#topo"
            className="group flex items-center gap-3"
            aria-label="Landing Page Teste — início"
          >
            <span className="flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
              <Zap className="size-5" fill="currentColor" />
            </span>
            <span className="font-display text-lg tracking-wide md:text-xl">
              Landing Page Teste
            </span>
          </a>
          <nav className="flex items-center gap-6">
            <a
              href="#beneficios"
              className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            >
              O que você recebe
            </a>
            <a
              href="#duvidas"
              className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
            >
              Dúvidas
            </a>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:text-sm"
            >
              Fale conosco <ArrowRight className="size-4" />
            </a>
          </nav>
        </header>

        <div
          id="topo"
          className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-16 md:px-10 md:py-20"
        >
          <div className="max-w-4xl">
            <p className="animate-rise mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase backdrop-blur sm:text-xs">
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />{" "}
              Uma nova experiência
            </p>
            <h1
              className="animate-rise font-display text-[clamp(5rem,17vw,10.5rem)] leading-[0.78] tracking-[-0.04em] md:text-[10rem]"
              style={{ animationDelay: "0.1s" }}
            >
              Sua <span className="text-shine">Marca</span>
            </h1>
            <div
              className="animate-rise mt-8 flex max-w-2xl flex-col gap-7 md:mt-10 md:flex-row md:items-end md:justify-between"
              style={{ animationDelay: "0.25s" }}
            >
              <p className="max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
                Uma presença digital forte para apresentar sua oferta e transformar atenção em ação.
              </p>
              <div className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-center">
                <ActionButton />
                <span className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                  <Lock className="size-4 text-primary/80" /> Simples, seguro e objetivo
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pb-6 text-[10px] font-medium tracking-[0.18em] text-muted-foreground/70 uppercase md:px-10 md:pb-8">
          <span>Uma presença feita para crescer</span>
          <span className="hidden sm:inline">{OFFER.creator}</span>
        </div>
      </section>

      <div className="border-y border-white/10 bg-blue-gradient overflow-hidden py-3.5 text-primary-foreground">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((word, index) => (
            <span
              key={index}
              className="font-display flex items-center gap-8 text-xl tracking-wide md:text-2xl"
            >
              {word} <span className="text-primary-foreground/55">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:grid-cols-[1.05fr_0.95fr] md:items-end md:gap-16 md:px-10 md:py-28">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            <span className="h-px w-8 bg-primary" /> Sua próxima etapa
          </p>
          <h2 className="font-display max-w-2xl text-5xl leading-[0.92] tracking-tight sm:text-6xl md:text-7xl">
            Chega de comunicar <span className="text-outline">no escuro</span>
          </h2>
        </Reveal>
        <Reveal className="md:pb-1">
          <p className="text-lg leading-8 text-muted-foreground">
            Uma boa oferta merece uma página que explique seu valor, crie confiança e facilite a
            decisão de quem chegou até você.
          </p>
          <p className="mt-4 border-l border-primary/40 pl-4 text-base leading-7 text-foreground/85">
            Personalize esta estrutura com a sua identidade, a sua mensagem e o próximo passo da sua
            audiência.
          </p>
        </Reveal>
      </section>

      <section
        id="beneficios"
        className="scroll-mt-10 border-y border-border/70 bg-card/55 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <span className="h-px w-8 bg-primary" /> O que você recebe
            </p>
            <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="font-display text-5xl leading-[0.9] tracking-tight sm:text-6xl md:text-7xl">
                Tudo em um só lugar
              </h2>
              <p className="max-w-sm text-sm leading-6 text-muted-foreground md:text-right">
                Cada detalhe pensado para deixar sua mensagem mais clara e a próxima ação mais
                fácil.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14">
            {BENEFITS.map((benefit, index) => (
              <article
                key={benefit.title}
                className="group rounded-2xl border border-border/80 bg-background/65 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-card hover:shadow-[0_18px_50px_-32px_var(--primary)] md:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                    <benefit.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-display text-3xl text-foreground/20 transition-colors group-hover:text-primary/60">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-display mt-7 text-2xl tracking-wide md:text-3xl">
                  {benefit.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground md:text-base">
                  {benefit.text}
                </p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="contato" className="scroll-mt-8 px-5 py-20 md:px-10 md:py-28">
        <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary/25 bg-card px-6 py-14 text-center shadow-glow md:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-spotlight opacity-80"
          />
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              <Zap className="size-3.5" /> Pronto para começar?
            </p>
            <h2 className="font-display mt-6 text-6xl leading-[0.9] tracking-tight sm:text-7xl md:text-8xl">
              Sua oferta
            </h2>
            <p className="mx-auto mt-5 max-w-md leading-7 text-muted-foreground">
              Troque este conteúdo pela sua proposta e direcione seus visitantes para o próximo
              passo.
            </p>
            <div className="mt-8 flex justify-center">
              <ActionButton label="Quero saber mais" />
            </div>
            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Lock className="size-3.5 text-primary/80" /> Comunicação clara e profissional
            </p>
          </div>
        </Reveal>
      </section>

      <section id="duvidas" className="scroll-mt-10 mx-auto max-w-3xl px-5 pb-24 md:px-10">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            <span className="h-px w-8 bg-primary" /> Respostas rápidas
          </p>
          <h2 className="font-display text-5xl tracking-tight sm:text-6xl">Dúvidas</h2>
          <Accordion type="single" collapsible className="mt-7 border-t border-border/80">
            {FAQ.map((item) => (
              <AccordionItem key={item.q} value={item.q} className="border-border/80">
                <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline sm:text-lg">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-5 text-base leading-7 text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      <footer className="border-t border-border/80 px-5 py-8 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <a
            href="#topo"
            className="font-display text-xl tracking-wide transition-colors hover:text-primary"
          >
            Landing Page Teste
          </a>
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} · Feito para apresentar o melhor da sua marca.
          </span>
          <span className="hidden text-xs text-muted-foreground md:inline">{OFFER.creator}</span>
        </div>
      </footer>
    </main>
  );
}
