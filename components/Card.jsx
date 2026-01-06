import { useState } from "react";
import { useCart } from "../context/CartContext";
import playClickSound from "../utils/soundUtils";
import "../styles/Card.css";

function Card() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <button
        className="cart-toggle-btn"
        onClick={() => {
          try {
            playClickSound();
          } catch (e) {}
          setIsOpen(!isOpen);
        }}
        title="Shopping Cart"
      >
        <i className="bi bi-bag"></i>
        {cartItems.length > 0 && (
          <span className="cart-badge">{cartItems.length}</span>
        )}
      </button>

      {isOpen && (
        <div className="cart-dropdown">
          <div className="cart-header">
            <h4>Shopping Cart</h4>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h5>{item.name}</h5>
                      <p>${item.price.toFixed(2)}</p>
                    </div>
                    <div className="item-quantity">
                      <button
                        onClick={() => {
                          try {
                            playClickSound();
                          } catch (e) {}
                          updateQuantity(item.id, item.quantity - 1);
                        }}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => {
                          try {
                            playClickSound();
                          } catch (e) {}
                          updateQuantity(item.id, item.quantity + 1);
                        }}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => {
                        try {
                          playClickSound();
                        } catch (e) {}
                        removeFromCart(item.id);
                      }}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <strong>Total: ${totalPrice.toFixed(2)}</strong>
                </div>
                <button
                  className="checkout-btn"
                  onClick={() => {
                    try {
                      playClickSound();
                    } catch (e) {}
                  }}
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Card;
