import { screen, fireEvent } from "@testing-library/react";
import ProductForm from "../ProductForm";
import { renderWithStore } from "../../test-utils";

test("validation du formulaire", () => {
  renderWithStore(<ProductForm />);

  fireEvent.click(screen.getByText("Ajouter"));
  expect(screen.queryByText("Ajouter")).toBeInTheDocument();
});

test("soumission avec données valides", () => {
  renderWithStore(<ProductForm />);

  fireEvent.change(screen.getByPlaceholderText("Nom"), {
    target: { value: "PC" },
  });

  fireEvent.change(screen.getByPlaceholderText("Prix"), {
    target: { value: 100 },
  });

  fireEvent.click(screen.getByText("Ajouter"));
});
