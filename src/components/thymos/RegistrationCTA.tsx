import { ArrowUpRight } from "lucide-react";

import { thymosConfig } from "@/config/thymos";

const styles = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  paper: "bg-background text-foreground hover:bg-secondary",
  outline: "border border-current/25 bg-transparent text-current hover:bg-current/5",
} as const;

type RegistrationCTAProps = {
  variant?: keyof typeof styles;
  className?: string;
};

export function RegistrationCTA({ variant = "primary", className = "" }: RegistrationCTAProps) {
  const url = thymosConfig.registrationUrl.trim();
  const hasOfficialUrl = /^https:\/\/[^\s]+$/i.test(url);
  const classes = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`;

  if (!hasOfficialUrl) {
    return (
      <span className={`${classes} cursor-not-allowed opacity-75`} role="status">
        <span>Inscrições em breve</span>
        <span className="hidden border-l border-current/25 pl-3 text-xs font-normal sm:inline">
          link oficial em configuração
        </span>
      </span>
    );
  }

  return (
    <a className={classes} href={url} target="_blank" rel="noreferrer">
      Quero me inscrever
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
    </a>
  );
}
