import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "./features/productSlice";
import Navbar from "./components/Navbar";
import SearchFilter from "./components/SearchFilter";
import ProductItem from "./components/ProductItem";
import ProductForm from "./components/ProductForm";

function App() {
  const dispatch = useDispatch();
  const { products, status, search, category } = useSelector((state) => state.products);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "idle" || !products) return <p>Loading...</p>;

  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (category ? p.category.toLowerCase().includes(category.toLowerCase()) : true)
  );

  return (
    <div className="App">
      <Navbar />
      <SearchFilter />
      <button onClick={() => { setSelectedProduct(null); setShowForm(true); }}>
        Ajouter un produit
      </button>
      {showForm && (
        <ProductForm
          selectedProduct={selectedProduct}
          onClose={() => setShowForm(false)}
        />
      )}
      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            onEdit={(p) => { setSelectedProduct(p); setShowForm(true); }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
