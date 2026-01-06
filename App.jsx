// src/App.jsx — NO css imports here
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Product from "./components/Products";
import Home from "./components/Home";
import Login from "./components/Login";
import Signin from "./components/Signin";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import NewProduct from "./components/newProduct";
import { CartProvider } from "./context/CartContext";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";

function App() {
  let user = "Jayasurya";
  return (
    <CartProvider>
      <div className="app">
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />}>
              <Route path="List" element={<ProductList />} />
              <Route path="Details" element={<ProductDetails />} />
            </Route>
            <Route path="/Login/:newUser" element={<Login />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/newProduct" element={<NewProduct />} />
            <Route path="*" element={<h1>404 Not Found</h1>} />
          </Routes>
        </Router>
      </div>
    </CartProvider>
  );
}
export default App;
