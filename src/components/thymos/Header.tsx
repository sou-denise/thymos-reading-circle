import { navigation } from "./content";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          className="group flex items-baseline gap-2"
          aria-label="THYMOS 2027 — início"
        >
          <span className="font-display text-2xl font-medium tracking-[0.13em]">THYMOS</span>
          <span className="text-[0.65rem] font-semibold tracking-[0.16em] text-muted-foreground">
            2027
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#investimento"
          className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-xs font-semibold transition-colors hover:bg-secondary sm:px-5 sm:text-sm"
        >
          Ver inscrição
        </a>
      </div>
    </header>
  );
}
