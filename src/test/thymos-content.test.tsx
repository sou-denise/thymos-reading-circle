import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ThymosPage } from "@/routes/index";

function renderPage() {
  return render(<ThymosPage />);
}

describe("THYMOS 2027 — regras de inscrição", () => {
  it("apresenta o preço à vista de R$ 247 via Pix", () => {
    const { container } = renderPage();
    expect(container.textContent).toMatch(/R\$\s*247/);
    expect(container.textContent).toContain("Pagamento único via Pix.");
  });

  it("apresenta R$ 297 no cartão em até 6 parcelas de R$ 49,50", () => {
    const { container } = renderPage();
    expect(container.textContent).toMatch(/R\$\s*297/);
    expect(container.textContent).toContain("Em até 6 parcelas de R$ 49,50.");
  });

  it("limita a edição de janeiro a junho de 2027 a 30 participantes", () => {
    const { container } = renderPage();
    expect(container.textContent).toContain("Jan—Jun 2027");
    expect(container.textContent).toContain("Até 30");
  });

  it("não oferece link de inscrição enquanto a URL oficial estiver vazia", () => {
    renderPage();
    expect(screen.queryByRole("link", { name: /quero me inscrever/i })).not.toBeInTheDocument();
    expect(screen.getAllByText("Inscrições em breve")).toHaveLength(2);
  });

  it("reserva o benefício de mapeamento para as cinco primeiras inscrições", () => {
    const { container } = renderPage();
    expect(container.textContent).toContain("Para as cinco primeiras inscrições");
    expect(container.textContent).toContain("Mapeamento de Autoconhecimento e História de Vida");
  });

  it("acrescenta a sessão individual somente para as três primeiras inscrições", () => {
    const { container } = renderPage();
    expect(container.textContent).toContain("Para as três primeiras inscrições");
    expect(container.textContent).toContain("sessão de ressignificação personalizada");
  });
});
