// src/components/Product.jsx
import { Outlet, Link } from "react-router-dom";
import ProductList from "./ProductList";
function Product() {
  return (
    <div>
      <ProductList/>
    </div>
  );
}
export default Product;
