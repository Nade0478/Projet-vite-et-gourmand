import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Commandes from "../pages/Auth/client/Commandes";

// Helper : simule la réponse de l'API
function mockFetch(data, ok = true) {
  global.fetch = jest.fn().mockResolvedValue({
    ok,
    json: jest.fn().mockResolvedValue(data),
  });
}

describe("Commandes", () => {
  afterEach(() => {
    jest.clearAllMocks();
    global.fetch = undefined;
  });

  test("Affichage – la page « Mes commandes » s'affiche", async () => {
    mockFetch([]);

    render(
      <MemoryRouter>
        <Commandes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: /mes commandes/i })
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByText(/chargement/i)).not.toBeInTheDocument();
    });
  });

  test("Historique – un message s'affiche s'il n'y a aucune commande", async () => {
    mockFetch([]);

    render(
      <MemoryRouter>
        <Commandes />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/pas encore de commande/i)).toBeInTheDocument();
    });
  });
});
