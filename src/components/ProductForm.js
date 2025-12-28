import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProduct, editProduct } from "../features/productSlice";

const ProductForm = ({ selectedProduct, onClose }) => {
  const dispatch = useDispatch();

  const [productData, setProductData] = useState({
    title: "",
    price: "",
    category: "",
    image: ""
  });

  useEffect(() => {
    if (selectedProduct) {
      setProductData(selectedProduct);
    } else {
      setProductData({ title: "", price: "", category: "", image: "" });
    }
  }, [selectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedProduct) {
      dispatch(editProduct(productData));
    } else {
      dispatch(addProduct(productData));
    }
    onClose();
    setProductData({ title: "", price: "", category: "", image: "" });
  };

  return (
    <div className="form-container">
      <h2>{selectedProduct ? "Modifier le produit" : "Ajouter un produit"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Nom du produit"
          value={productData.title}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Prix"
          value={productData.price}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Catégorie"
          value={productData.category}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="image"
          placeholder="URL de l'image"
          value={productData.image}
          onChange={handleChange}
          required
        />
        <button type="submit">{selectedProduct ? "Modifier" : "Ajouter"}</button>
        <button type="button" onClick={onClose}>Annuler</button>
      </form>
    </div>
  );
};

export default ProductForm;
