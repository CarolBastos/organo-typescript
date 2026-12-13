import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Organo", () => {
  it("exibe os times iniciais", () => {
    render(<App />);
    expect(screen.getAllByText("Programação")[0]).toBeInTheDocument();
    expect(screen.getAllByText("Frontend")[0]).toBeInTheDocument();
    expect(screen.getAllByText("JULIANA AMOASEI").length).toBeGreaterThan(0);
  });

  it("adiciona um colaborador pelo formulário", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText("Digite seu nome..."), "Carol Bastos");
    await user.type(screen.getByPlaceholderText("Digite seu cargo..."), "Desenvolvedora Sênior");
    await user.selectOptions(screen.getByRole("combobox"), "Programação");
    await user.click(screen.getByRole("button", { name: "Criar Card" }));
    expect(await screen.findByText("Carol Bastos")).toBeInTheDocument();
  });
});
