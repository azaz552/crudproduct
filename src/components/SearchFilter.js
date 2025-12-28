import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchByName, filterByCategory } from "../features/productSlice";

const SearchFilter = () => {
  const dispatch = useDispatch();
  const { search, category } = useSelector((state) => state.products);

  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="Rechercher par nom"
        value={search}
        onChange={(e) => dispatch(searchByName(e.target.value))}
      />
      <input
        type="text"
        placeholder="Filtrer par catégorie"
        value={category}
        onChange={(e) => dispatch(filterByCategory(e.target.value))}
      />
    </div>
  );
};

export default SearchFilter;
