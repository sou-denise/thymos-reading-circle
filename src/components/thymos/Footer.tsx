import { Mail } from "lucide-react";

import { thymosConfig } from "@/config/thymos";

import { navigation } from "./content";
import { RegistrationCTA } from "./RegistrationCTA";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function Footer() {
  const email = thymosConfig.contactEmail.trim();
  const hasOfficialEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <footer className="border-t border-border bg-secondary/55">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="font-display text-4xl font-light tracking-[0.12em]">
              THYMOS <span className="text-lg tracking-normal text-muted-foreground">2027</span>
            </p>
            <p className="mt-4 max-w-sm font-display text-xl font-light italic leading-snug text-muted-foreground">
              Clube de Leitura e Expansão Feminina
            </p>
          </div>
          <nav
            aria-label="Navegação do rodapé"
            className="grid grid-cols-2 gap-x-6 gap-y-3 lg:col-span-3"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end">
            <RegistrationCTA variant="outline" />
            <WhatsAppCTA className="mt-4" />
            {hasOfficialEmail ? (
              <a
                href={`mailto:${email}`}
                className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                <Mail aria-hidden="true" size={16} strokeWidth={1.5} />
                {email}
              </a>
            ) : (
              <p
                className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground"
                role="status"
              >
                <Mail aria-hidden="true" size={16} strokeWidth={1.5} />
                Contato em configuração
              </p>
            )}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs leading-5 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>THYMOS 2027 · Experiência educacional e cultural.</p>
          <p>Janeiro — Junho de 2027</p>
        </div>
      </div>
    </footer>
  );
}
