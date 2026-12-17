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

  it("direciona todos os CTAs de inscrição ao checkout oficial do PagSeguro", () => {
    renderPage();
    const links = screen.getAllByRole("link", { name: /quero me inscrever/i });
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => expect(link).toHaveAttribute("href", "https://pag.ae/82s44TMjt"));
  });

  it("oferece o WhatsApp oficial no investimento e no rodapé", () => {
    renderPage();
    const links = screen.getAllByRole("link", {
      name: "Dúvidas e informações pelo WhatsApp",
    });
    expect(links).toHaveLength(2);
    links.forEach((link) =>
      expect(link).toHaveAttribute("href", "https://wa.me/message/3QLIVXGFVPFEC1"),
    );
  });

  it("oferece o e-mail oficial como contato alternativo no rodapé", () => {
    renderPage();
    expect(screen.getByRole("link", { name: "demachadopsi@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:demachadopsi@gmail.com",
    );
  });

  it("apresenta a definição atualizada de que o THYMOS não é terapia", () => {
    const { container } = renderPage();
    expect(container.textContent).toContain(
      "Não. O THYMOS é um círculo de leitura, desenvolvimento pessoal e expansão feminina. É uma experiência educacional e cultural que reúne mulheres em torno de livros, conversas e reflexões. Não é psicoterapia, grupo terapêutico ou acompanhamento clínico.",
    );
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
