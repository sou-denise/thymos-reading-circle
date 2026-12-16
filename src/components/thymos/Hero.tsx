import { ArrowDown, BookOpen } from "lucide-react";

const heroFacts = [
  { value: "06", label: "meses de jornada" },
  { value: "06", label: "livros na curadoria" },
  { value: "12", label: "encontros ao vivo" },
] as const;

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="editorial-grid overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="hero-enter lg:col-span-8">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              Círculo de leitura · edição 2027
            </p>

            <h1
              id="hero-title"
              className="mt-9 font-display text-[clamp(4.4rem,14.5vw,11.5rem)] font-light leading-[0.77] tracking-[-0.055em] text-foreground"
            >
              THYMOS
            </h1>

            <div className="mt-10 grid gap-8 border-t border-border pt-7 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-10">
              <p className="max-w-xs text-xs font-semibold uppercase leading-5 tracking-[0.18em] text-primary">
                Clube de Leitura e<br />
                Expansão Feminina
              </p>
              <div>
                <p className="max-w-xl font-display text-2xl font-light leading-snug text-balance sm:text-3xl">
                  Seis meses para ler, pensar, questionar e ampliar a maneira como você percebe a si
                  mesma e o mundo.
                </p>
                <a
                  href="#investimento"
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Quero conhecer o THYMOS
                  <ArrowDown aria-hidden="true" size={17} strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-enter hero-enter-delay relative mx-auto w-full max-w-sm lg:col-span-4 lg:mx-0 lg:ml-auto">
            <div
              className="absolute inset-x-5 -bottom-4 h-full rotate-3 border border-border bg-secondary"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-3 -bottom-2 h-full -rotate-2 border border-border bg-paper"
              aria-hidden="true"
            />
            <div
              className="book-paper relative flex aspect-[4/5] flex-col justify-between border border-border p-7 sm:p-9"
              aria-hidden="true"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    Círculo de leitura
                  </p>
                  <p className="mt-2 font-display text-2xl tracking-[0.14em]">THYMOS</p>
                </div>
                <BookOpen size={25} strokeWidth={1.25} className="text-gold" />
              </div>

              <div className="border-y border-border py-7">
                <p className="font-display text-4xl font-light italic leading-[1.08] tracking-[-0.025em] text-primary">
                  Ler.
                  <br />
                  Pensar.
                  <br />
                  Questionar.
                  <br />
                  Integrar.
                </p>
              </div>

              <div className="flex items-end justify-between gap-4">
                <p className="max-w-44 text-xs leading-5 text-muted-foreground">
                  Uma conversa que atravessa seis meses.
                </p>
                <p className="font-display text-4xl font-light text-gold">27</p>
              </div>
            </div>
            <p className="mt-8 text-center font-display text-sm italic text-muted-foreground">
              Janeiro — Junho · 2027
            </p>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-3 border-y border-border lg:mt-24">
          {heroFacts.map((fact, index) => (
            <div
              key={fact.label}
              className={`py-5 sm:py-6 ${index > 0 ? "border-l border-border pl-4 sm:pl-8" : ""}`}
            >
              <dt className="order-2 mt-1 block text-[0.65rem] uppercase leading-4 tracking-[0.12em] text-muted-foreground sm:text-xs">
                {fact.label}
              </dt>
              <dd className="font-display text-3xl font-light sm:text-4xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
