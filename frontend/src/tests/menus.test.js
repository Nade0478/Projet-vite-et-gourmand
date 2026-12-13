import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MenusPage from "../pages/public/Menu";
import MenuDetail from "../pages/public/MenuDetails";
import CardMenu from "../components/menus/CardMenu";
import MenuEditor from "../components/menus/MenuEditor";

// Données fictives
const fakeMenus = [
  {
    id: 1,
    titre: "Menu Midi Express",
    description: "Entrée + plat + dessert",
    prix_par_personne: 15,
    nombre_personne_min: 1,
    theme: { id: 1, nom: "Classique" },
    regime: { id: 1, nom: "Classique" },
    theme_id: 1,
    regime_id: 1,
  },
  {
    id: 2,
    titre: "Menu Festif",
    description: "Entrée + plat + dessert",
    prix_par_personne: 25,
    nombre_personne_min: 10,
    theme: { id: 1, nom: "Salade de chèvre chaud" },
    regime: { id: 2, nom: "Magret de canard" },
    theme_id: 2,
    regime_id: 1,
  },
];

// Helper : mock fetch avec une réponse JSON
function mockFetch(data, ok = true) {
  global.fetch = jest.fn().mockResolvedValue({
    ok,
    json: jest.fn().mockResolvedValue(data),
  });
}

describe("Menu", () => {
  afterEach(() => {
    jest.clearAllMocks();
    global.fetch = undefined;
  });

  test("Affichage – la liste des menus est visible", async () => {
    mockFetch(fakeMenus);

    render(
      <MemoryRouter>
        <MenusPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Menu Midi Express")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText("Menu Festif")).toBeInTheDocument();
    });
  });

  test("Détail – les informations du menu sont affichées", async () => {
    mockFetch(fakeMenus[0]);

    render(
      <MemoryRouter initialEntries={["/menu/1"]}>
        <MenuDetail />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Menu Midi Express")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText("Entrée + plat + dessert")).toBeInTheDocument();
    });
  });

  test("Carte – la carte d'un menu affiche ses infos et le lien vers le détail", () => {
    render(
      <MemoryRouter>
        <CardMenu menu={fakeMenus[0]} />
      </MemoryRouter>
    );

    expect(screen.getByText("Menu Midi Express")).toBeInTheDocument();
    expect(screen.getByText(/15 € \/ pers\./)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /voir le détail/i })
    ).toHaveAttribute("href", "/menus/1");
  });

  test("Formulaire – la création d'un menu envoie les données saisies", () => {
    const onSubmit = jest.fn();

    render(<MenuEditor onSubmit={onSubmit} />);

    // Le premier champ texte du formulaire est « Nom du menu »
    const [champNom] = screen.getAllByRole("textbox");
    fireEvent.change(champNom, { target: { value: "Menu Test" } });

    fireEvent.click(screen.getByRole("button", { name: /créer le menu/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      nom: "Menu Test",
      description: "",
      prix: "",
      regime_id: "",
    });
  });
});
