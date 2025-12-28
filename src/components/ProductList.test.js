import { screen, fireEvent } from "@testing-library/react";
import ProductList from "../ProductList";
import { renderWithStore } from "../../test-utils";

describe("ProductList", () => {
  test("affiche la liste des produits", () => {
    renderWithStore(<ProductList />, {
      preloadedState: {
        products: {
          products: [
            { id: 1, name: "PC", category: "Tech" },
            { id: 2, name: "Phone", category: "Tech" },
          ],
          search: "",
          category: "",
        },
      },
    });

    expect(screen.getByText("PC")).toBeInTheDocument();
    expect(screen.getByText("Phone")).toBeInTheDocument();
  });

  test("filtre les produits selon la recherche", () => {
    renderWithStore(<ProductList />, {
      preloadedState: {
        products: {
          products: [
            { id: 1, name: "PC", category: "Tech" },
            { id: 2, name: "Phone", category: "Tech" },
          ],
          search: "pc",
          category: "",
        },
      },
    });

    expect(screen.getByText("PC")).toBeInTheDocument();
    expect(screen.queryByText("Phone")).not.toBeInTheDocument();
  });

  test("supprime un produit quand on clique sur supprimer", () => {
    renderWithStore(<ProductList />, {
      preloadedState: {
        products: {
          products: [{ id: 1, name: "PC", category: "Tech" }],
          search: "",
          category: "",
        },
      },
    });

    fireEvent.click(screen.getByText(/supprimer/i));

    expect(screen.queryByText("PC")).not.toBeInTheDocument();
  });
});
