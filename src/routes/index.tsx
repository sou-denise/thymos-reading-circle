import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/thymos/Footer";
import { Header } from "@/components/thymos/Header";
import { Hero } from "@/components/thymos/Hero";
import { Sections } from "@/components/thymos/Sections";

const title = "THYMOS 2027 — Clube de Leitura e Expansão Feminina";
const description =
  "Seis meses para ler, pensar, questionar e ampliar a maneira como você percebe a si mesma e o mundo. Conheça o THYMOS 2027.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ThymosPage,
});

export function ThymosPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#conteudo"
        className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
      >
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Sections />
      </main>
      <Footer />
    </div>
  );
}
