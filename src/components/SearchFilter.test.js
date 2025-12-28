import { screen, fireEvent } from "@testing-library/react";
import SearchFilter from "../SearchFilter";
import { renderWithStore } from "../../test-utils";

test("champ recherche fonctionne", () => {
  renderWithStore(<SearchFilter />);

  fireEvent.change(screen.getByPlaceholderText("Recherche"), {
    target: { value: "pc" },
  });

  expect(screen.getByPlaceholderText("Recherche").value).toBe("pc");
});

test("filtre catégorie fonctionne", () => {
  renderWithStore(<SearchFilter />);

  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "Informatique" },
  });
});
