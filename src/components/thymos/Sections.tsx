import {
  BookOpen,
  CalendarRange,
  CircleCheck,
  FileText,
  Info,
  Library,
  ListChecks,
  NotebookPen,
  PackageOpen,
  Plus,
  UsersRound,
  Video,
  type LucideIcon,
} from "lucide-react";

import { books, faqs, movements } from "./content";
import { RegistrationCTA } from "./RegistrationCTA";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppCTA } from "./WhatsAppCTA";

const features: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: CalendarRange,
    title: "Seis meses",
    text: "Uma jornada de janeiro a junho de 2027, com um livro e um movimento por mês.",
  },
  {
    icon: Video,
    title: "12 encontros ao vivo",
    text: "Dois encontros por mês, em caráter quinzenal, pelo Google Meet.",
  },
  {
    icon: UsersRound,
    title: "Grupo privado",
    text: "Um espaço reservado para as participantes e para as conversas da jornada.",
  },
  {
    icon: NotebookPen,
    title: "Ficha de leitura",
    text: "Material de acompanhamento para registrar percepções e aprofundar a experiência.",
  },
  {
    icon: ListChecks,
    title: "Cronograma de leitura",
    text: "Orientação do percurso de cada obra ao longo dos seis meses.",
  },
  {
    icon: FileText,
    title: "Sínteses em PDF",
    text: "Materiais enviados após os encontros, como benefício adicional da experiência.",
  },
  {
    icon: BookOpen,
    title: "Ativações opcionais",
    text: "Propostas complementares para quem desejar ampliar sua exploração das leituras.",
  },
  {
    icon: PackageOpen,
    title: "Kit de boas-vindas digital",
    text: "Materiais digitais de recepção para acompanhar o início da jornada.",
  },
];

const audience = [
  "Gostam de ler ou querem construir uma relação mais consistente com a leitura.",
  "Sentem falta de conversas profundas e de trocas que ampliem pontos de vista.",
  "Desejam ampliar repertório e perspectivas.",
  "Gostam de trocar ideias e escutar diferentes interpretações.",
  "Querem reservar espaço para aprender, refletir e expandir.",
] as const;

function PresentationSection() {
  return (
    <section
      id="apresentacao"
      aria-labelledby="apresentacao-title"
      className="scroll-mt-24 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            01 · A proposta
          </p>
          <h2
            id="apresentacao-title"
            className="mt-7 max-w-xl font-display text-5xl font-light leading-[1.03] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl"
          >
            O THYMOS nasce <span className="italic text-primary">desse encontro.</span>
          </h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="text-lg leading-8 text-muted-foreground">
            O THYMOS é um clube de leitura para mulheres que apreciam boas conversas, desejam
            aprofundar repertório e encontram na leitura uma oportunidade de reflexão e crescimento.
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Entre uma obra e outra, abre-se um espaço para escutar perspectivas, elaborar ideias e
            reconhecer sentidos que, muitas vezes, passam despercebidos na rotina.
          </p>
          <blockquote className="mt-9 border-l-2 border-gold pl-6 font-display text-2xl font-light italic leading-snug text-foreground sm:text-3xl">
            “Não se trata de ler mais por obrigação. Trata-se de ler com intenção, pensar com
            liberdade e permitir que novas ideias encontrem lugar na vida diária.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function JourneySection() {
  return (
    <section
      id="jornada"
      aria-labelledby="jornada-title"
      className="scroll-mt-24 bg-primary py-20 text-primary-foreground sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="jornada-title"
          eyebrow="02 · A jornada"
          title="Seis meses. Seis movimentos."
          description="Cada livro abre uma pergunta. Cada encontro oferece tempo para examiná-la com atenção, em uma travessia que se constrói mês a mês."
        />
        <ol className="mt-14 grid border-t border-primary-foreground/25 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {movements.map((movement, index) => (
            <li
              key={movement.title}
              className="border-b border-primary-foreground/25 py-8 md:odd:border-r md:odd:pr-8 md:even:pl-8 lg:min-h-64 lg:px-8 lg:py-9 lg:odd:pr-8 lg:even:pl-8 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n+2)]:border-l lg:[&:nth-child(3n)]:border-l"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-sm italic opacity-70">
                  Movimento {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-10 bg-gold-light" aria-hidden="true" />
              </div>
              <h3 className="mt-8 font-display text-3xl font-light uppercase tracking-[0.06em]">
                {movement.title}
              </h3>
              <p className="mt-4 max-w-sm font-display text-xl font-light leading-snug opacity-85">
                {movement.question}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BooksSection() {
  return (
    <section
      id="livros"
      aria-labelledby="livros-title"
      className="scroll-mt-24 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="livros-title"
          eyebrow="03 · Curadoria"
          title="Seis livros para uma conversa que se aprofunda."
          description="As obras atravessam diferentes perspectivas e servem como ponto de partida para leitura, reflexão e diálogo."
        />

        <div className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {books.map((book, index) => (
            <article key={book.title} className="book-card group">
              <div className="book-cover flex aspect-[4/5] flex-col justify-between border border-border bg-paper p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {book.month}
                  </p>
                  <span className="font-display text-xl font-light italic text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <Library
                  aria-hidden="true"
                  size={28}
                  strokeWidth={1.1}
                  className="my-7 text-gold"
                />
                <div>
                  <h3 className="font-display text-[1.8rem] font-light leading-[1.08] tracking-[-0.02em] text-balance">
                    {book.title}
                  </h3>
                  <p className="mt-5 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">
                    {book.author}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex max-w-3xl gap-4 border-l-2 border-gold pl-5 text-sm leading-6 text-muted-foreground">
          <Info
            aria-hidden="true"
            className="mt-1 shrink-0 text-gold"
            size={18}
            strokeWidth={1.7}
          />
          <p>
            Cada participante adquire seu próprio exemplar. Eventuais ajustes na curadoria serão
            comunicados com transparência.
          </p>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="scroll-mt-24 bg-secondary/65 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="como-funciona-title"
              eyebrow="04 · Como funciona"
              title="Estrutura para ler com presença."
              description="Encontros, materiais e um percurso organizado para que a leitura encontre espaço na vida real — sem correria e sem obrigação."
            />
          </div>
        </div>
        <div className="lg:col-span-8">
          <div className="grid border-t border-border sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="border-b border-border py-7 sm:odd:border-r sm:odd:pr-7 sm:even:pl-7"
                >
                  <Icon aria-hidden="true" size={23} strokeWidth={1.35} className="text-gold" />
                  <h3 className="mt-5 font-display text-2xl font-light">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function MethodSection() {
  const steps = [
    { title: "Compreender", text: "O que o autor propõe e quais ideias estruturam a obra." },
    { title: "Questionar", text: "Quais ideias merecem reflexão, aprofundamento ou contraponto." },
    { title: "Integrar", text: "O que levar para a maneira de pensar, escolher e viver." },
  ] as const;

  return (
    <section
      id="metodo"
      aria-labelledby="metodo-title"
      className="scroll-mt-24 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="metodo-title"
          eyebrow="05 · O método"
          title="Da leitura à elaboração própria."
          description="Um percurso em três gestos para aproximar as ideias dos livros da experiência de cada participante."
        />
        <div className="mt-14 grid border-y border-border md:grid-cols-3 lg:mt-20">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="border-b border-border py-8 last:border-b-0 md:border-b-0 md:py-10 md:pl-8 md:first:pl-0 md:[&:not(:first-child)]:border-l"
            >
              <span className="font-display text-sm italic text-gold">0{index + 1}</span>
              <h3 className="mt-7 font-display text-4xl font-light tracking-[-0.025em]">
                {step.title}
              </h3>
              <p className="mt-4 max-w-xs text-base leading-7 text-muted-foreground">{step.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 max-w-4xl font-display text-3xl font-light italic leading-snug text-primary sm:text-4xl">
          Não é necessário concordar com tudo. A disposição para pensar com liberdade é parte da
          experiência.
        </p>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="denise"
      aria-labelledby="denise-title"
      className="scroll-mt-24 bg-coffee py-20 text-primary-foreground sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-12">
        <div className="lg:col-span-5">
          <div
            className="relative mx-auto max-w-md border border-primary-foreground/25 p-7 sm:p-10"
            aria-hidden="true"
          >
            <div className="flex aspect-square flex-col justify-between border border-primary-foreground/20 p-7 sm:p-9">
              <p className="text-xs uppercase tracking-[0.24em] opacity-60">
                Idealizadora e condutora
              </p>
              <p className="font-display text-[clamp(5rem,12vw,8rem)] font-light leading-none tracking-[-0.06em] text-gold-light">
                DM
              </p>
              <div className="border-t border-primary-foreground/20 pt-5">
                <p className="font-display text-2xl font-light">Denise Machado</p>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] opacity-60">
                  Autora de Autorização Interna
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading id="denise-title" eyebrow="06 · Quem conduz" title="Denise Machado" />
          <p className="mt-7 text-lg leading-8 opacity-80">
            Comunicóloga, estrategista de posicionamento e marca, neuropsicanalista, doutoranda em
            Neuropsicanálise e autora de{" "}
            <cite className="font-display italic">Autorização Interna</cite>.
          </p>
          <p className="mt-6 text-lg leading-8 opacity-80">
            Sua trajetória reúne comunicação, comportamento humano, identidade, desenvolvimento
            pessoal e investigação da experiência feminina.
          </p>
        </div>
      </div>
    </section>
  );
}

function AudienceSection() {
  return (
    <section
      id="para-quem"
      aria-labelledby="para-quem-title"
      className="scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="para-quem-title"
            eyebrow="07 · Para quem é"
            title="Para mulheres que desejam fazer da leitura um espaço de expansão."
          />
        </div>
        <div className="lg:col-span-7">
          <ul className="border-t border-border">
            {audience.map((item) => (
              <li
                key={item}
                className="flex gap-4 border-b border-border py-5 text-base leading-7 text-muted-foreground sm:gap-5 sm:py-6"
              >
                <CircleCheck
                  aria-hidden="true"
                  size={20}
                  strokeWidth={1.4}
                  className="mt-1 shrink-0 text-gold"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <aside
            aria-labelledby="limites-title"
            className="mt-12 border border-border bg-secondary/60 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <Info aria-hidden="true" size={21} strokeWidth={1.5} className="text-gold" />
              <h3 id="limites-title" className="font-display text-2xl font-light">
                Um espaço de leitura, não de cuidado clínico
              </h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              O THYMOS é uma experiência educacional e cultural de leitura e desenvolvimento
              pessoal. Não é psicoterapia, grupo terapêutico ou acompanhamento clínico.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function InvestmentSection() {
  return (
    <section
      id="investimento"
      aria-labelledby="investimento-title"
      className="scroll-mt-24 bg-primary py-20 text-primary-foreground sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              id="investimento-title"
              eyebrow="08 · Investimento e inscrição"
              title="Uma jornada para atravessar com intenção."
            />
          </div>
          <div className="flex gap-6 border-t border-primary-foreground/25 pt-6 text-sm leading-6 opacity-80 lg:col-span-4 lg:col-start-9">
            <p>
              <strong className="block font-display text-2xl font-normal">Jan—Jun 2027</strong>
              Edição de seis meses
            </p>
            <p>
              <strong className="block font-display text-2xl font-normal">Até 30</strong>
              participantes
            </p>
          </div>
        </div>

        <div className="mt-12 bg-background p-6 text-foreground shadow-paper sm:p-9 lg:mt-16 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
              <div className="border-b border-border pb-8 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Pix · à vista
                </p>
                <p className="mt-5 font-display text-6xl font-light tracking-[-0.04em]">
                  <span className="mr-2 text-2xl align-top">R$</span>247
                </p>
                <p className="mt-3 text-sm text-muted-foreground">Pagamento único via Pix.</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Cartão
                </p>
                <p className="mt-5 font-display text-6xl font-light tracking-[-0.04em]">
                  <span className="mr-2 text-2xl align-top">R$</span>297
                </p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Em até 6 parcelas de{" "}
                  <strong className="font-semibold text-foreground">R$ 49,50</strong>.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center border-t border-border pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <RegistrationCTA />
              <WhatsAppCTA className="mt-3 w-full" />
              <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">
                A inscrição será aberta pelo checkout oficial PagSeguro.
              </p>
            </div>
          </div>
          <p className="mt-9 border-t border-border pt-6 text-xs leading-5 text-muted-foreground">
            O checkout PagSeguro poderá exibir outras condições de parcelamento. Consulte as opções
            efetivamente apresentadas no momento da inscrição.
          </p>
        </div>

        <div className="mt-14 lg:mt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            Benefícios de primeiras inscrições
          </p>
          <div className="mt-7 grid gap-px overflow-hidden border border-primary-foreground/25 bg-primary-foreground/25 md:grid-cols-2">
            <article className="bg-primary p-7 sm:p-9">
              <p className="font-display text-5xl font-light text-gold-light">05</p>
              <h3 className="mt-5 font-display text-2xl font-light">
                Para as cinco primeiras inscrições
              </h3>
              <p className="mt-4 text-sm leading-7 opacity-80">
                Mapeamento de Autoconhecimento e História de Vida, com encontro de integração.
              </p>
            </article>
            <article className="bg-primary p-7 sm:p-9">
              <p className="font-display text-5xl font-light text-gold-light">03</p>
              <h3 className="mt-5 font-display text-2xl font-light">
                Para as três primeiras inscrições
              </h3>
              <p className="mt-4 text-sm leading-7 opacity-80">
                Além do benefício anterior, uma experiência individual de clareza e integração
                identitária: sessão de ressignificação personalizada.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-title"
      className="scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="duvidas-title"
            eyebrow="09 · Perguntas frequentes"
            title="Antes de começar."
          />
        </div>
        <div className="lg:col-span-8">
          <div className="border-t border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq-item border-b border-border">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-display text-2xl font-light leading-snug">
                  {faq.question}
                  <Plus
                    aria-hidden="true"
                    size={21}
                    strokeWidth={1.4}
                    className="faq-icon shrink-0 text-gold"
                  />
                </summary>
                <p className="max-w-2xl pb-7 pr-10 text-base leading-7 text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Sections() {
  return (
    <>
      <PresentationSection />
      <JourneySection />
      <BooksSection />
      <HowItWorksSection />
      <MethodSection />
      <AboutSection />
      <AudienceSection />
      <InvestmentSection />
      <FaqSection />
    </>
  );
}
