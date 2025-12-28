import { useDispatch, useSelector } from "react-redux";
import { deleteProduct } from "../features/productSlice";
import ProductItem from "./ProductItem";

const ProductList = () => {
  const dispatch = useDispatch();
  const { products, search, category } = useSelector(
    (state) => state.products
  );

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category ? p.category === category : true)
  );

  return (
    <div>
      {filtered.map((p) => (
        <ProductItem
          key={p.id}
          product={p}
          onDelete={(id) => dispatch(deleteProduct(id))}
        />
      ))}
    </div>
  );
};

export default ProductList;
