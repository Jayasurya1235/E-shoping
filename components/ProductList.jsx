import { useEffect, useState } from "react";
import "../App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { ThreeDot } from "react-loading-indicators";
import useFetch from "./CustomHook/useFetch";
import { useCart } from "../context/CartContext";
import playClickSound from "../utils/soundUtils";

function ProductList() {
  const { products, error, loading } = useFetch(
    "http://localhost:5000/products"
  );
  const { addToCart } = useCart();

  if (loading) {
    return (
      <h2>
        <ThreeDot
          color="#3139cc"
          size="large"
          text="Loading. . ."
          textColor="#ef0b0b"
        />
      </h2>
    );
  } else {
    return (
      <div>
        {products.length !== 0 && (
          <div className="card-container">
            {products.map((product) => (
              <Card style={{ width: "18rem" }} key={product.id}>
                <Card.Img variant="top" src={product.image} />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.description}</Card.Text>
                  <section className="product-card">
                    <Card.Text
                      className={
                        product.availability
                          ? "bg-success text-white rounded w-50"
                          : "bg-danger text-white rounded w-50"
                      }
                    >
                      {product.availability ? "In Stock" : "Out of Stock"}
                    </Card.Text>
                    <Card.Text className="discount">
                      {product.discount}%
                    </Card.Text>
                  </section>
                  <Card.Text className="rating">{product.rating}☆ </Card.Text>
                </Card.Body>
                <Card.Footer className="text-success fw-bold bg-light text-center shadow-sm">
                  Price: ${product.price}
                </Card.Footer>
                <section className="footer-card">
                  <Button
                    variant="primary"
                    onClick={() => {
                      try {
                        playClickSound();
                      } catch (e) {}
                    }}
                  >
                    Order
                  </Button>
                  <button
                    className="cart"
                    onClick={() => {
                      try {
                        playClickSound();
                      } catch (e) {}
                      addToCart(product);
                    }}
                    title="Add to cart"
                  >
                    <i className="bi bi-cart-plus"></i>
                  </button>
                </section>
              </Card>
            ))}
          </div>
        )}
        {error && <p className="error-message">{error}</p>}
      </div>
    );
  }
}
export default ProductList;
