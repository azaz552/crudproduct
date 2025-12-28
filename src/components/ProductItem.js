import React from "react";
import { useDispatch } from "react-redux";
import { deleteProduct } from "../features/productSlice";

const ProductItem = ({ product, onEdit }) => {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <p>{product.category}</p>
      <div className="product-actions">
        <button onClick={() => onEdit(product)}>Update</button>
        <button onClick={() => dispatch(deleteProduct(product.id))}>Delete</button>
      </div>
    </div>
  );
};

export default ProductItem;
