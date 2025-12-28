import { render, screen, fireEvent } from "@testing-library/react";
import ProductItem from "../ProductItem";

describe("ProductItem", () => {
  const product = {
    id: 1,
    name: "PC",
    category: "Tech",
    price: 3000,
  };

  test("affiche les informations du produit", () => {
    render(
      <ProductItem
        product={product}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />
    );

    expect(screen.getByText("PC")).toBeInTheDocument();
    expect(screen.getByText("Tech")).toBeInTheDocument();
    expect(screen.getByText("3000 DH")).toBeInTheDocument();
  });

  test("appelle onEdit quand on clique sur Edit", () => {
    const onEditMock = jest.fn();

    render(
      <ProductItem
        product={product}
        onEdit={onEditMock}
        onDelete={jest.fn()}
      />
    );

    fireEvent.click(screen.getByText("Edit"));

    expect(onEditMock).toHaveBeenCalledWith(product);
    expect(onEditMock).toHaveBeenCalledTimes(1);
  });

  test("appelle onDelete quand on clique sur Delete", () => {
    const onDeleteMock = jest.fn();

    render(
      <ProductItem
        product={product}
        onEdit={jest.fn()}
        onDelete={onDeleteMock}
      />
    );

    fireEvent.click(screen.getByText("Delete"));

    expect(onDeleteMock).toHaveBeenCalledWith(1);
    expect(onDeleteMock).toHaveBeenCalledTimes(1);
  });
});
