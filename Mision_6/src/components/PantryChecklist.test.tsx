// ══════════════════════════════════════════════
// 33 · TEST DEL MODO DESPENSA (con React Testing Library)
// Pinta el componente en un navegador de mentira, marca una casilla y mira si cambia el mensaje
// ══════════════════════════════════════════════

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import PantryChecklist from "./PantryChecklist";

const ingredientes = [
  { id: 1, name: "Eggs", measure: "4" },
  { id: 2, name: "Milk", measure: "500ml" },
];

describe("PantryChecklist", () => {
  it("al marcar un ingrediente, baja el número de los que faltan", async () => {
    render(<PantryChecklist ingredientes={ingredientes} />);
    expect(screen.getByText(/te faltan 2 de 2/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole("checkbox", { name: /Eggs/ }));

    expect(screen.getByText(/te faltan 1 de 2/)).toBeInTheDocument();
  });

  it("con todo marcado dice que lo tienes todo", async () => {
    render(<PantryChecklist ingredientes={ingredientes} />);
    for (const casilla of screen.getAllByRole("checkbox")) await userEvent.click(casilla);
    expect(screen.getByText("¡Lo tienes todo, a cocinar!")).toBeInTheDocument();
  });
});
