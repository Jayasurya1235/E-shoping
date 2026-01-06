import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Nav from "react-bootstrap/Nav";
import UserMenu from "./UserMenu";
import Card from "./Card";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    const q = query.trim();
    if (q.length > 0) {
      navigate(`/product?search=${encodeURIComponent(q)}`);
    } else {
      navigate(`/product`);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="nav-bar">
      <div className="nav-left">
        <Nav
          className="nav-container"
          variant="underline"
          defaultActiveKey="/home"
        >
          <Nav.Item className="nav-item">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="nav-item">
            <Nav.Link as={Link} to="/Product">
              Products
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link as={Link} to="/newProduct">
              NewProduct
            </Nav.Link>
          </Nav.Item>
        </Nav>
      </div>

      <div className="nav-center">
        <div className="search-wrapper">
          <input
            className="search-input"
            type="search"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Search products"
          />
          <button
            className="search-btn"
            onClick={handleSearch}
            aria-label="Search"
          >
            <i className="bi bi-search"></i>
          </button>
        </div>
      </div>

      <div className="nav-right">
        <Card />
        <UserMenu />
      </div>
    </div>
  );
}
export default Navbar;
