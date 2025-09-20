import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Component/NavBar.jsx";
import "../CSS/Cart.css";

export default function CartPage({ mainUser, userId }) {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/carts/${userId}`)
      .then(res => res.json())
      .then(data => setCart(data))
      .catch(err => console.error(err));
  }, [userId]);

  const handleQuantityChange = (productId, delta) => {
    setCart(prevCart => {
      const updatedItems = prevCart.items.map(item => {
        if (item.productId === productId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty > 0 ? newQty : 1 };
        }
        return item;
      });
      const newTotal = updatedItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      return { ...prevCart, items: updatedItems, totalPrice: newTotal };
    });
  };

  return (
    <div className="cart-container">
      <Navbar username={mainUser} />
      <h2>🛒 Your Cart</h2>

      {!cart || !cart.items || cart.items.length === 0 ? (
        <p>Currently your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.productId} className="cart-item-box">
              <span className="cart-item-name">{item.name}</span>
              <div className="cart-quantity">
                <button onClick={() => handleQuantityChange(item.productId, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.productId, 1)}>+</button>
              </div>
              <span className="cart-item-price">₹ {item.price * item.quantity}</span>
            </div>
          ))}
          <h3 className="cart-total">Total: ₹ {cart.totalPrice}</h3>
        </div>
      )}

      <Link to="/product" className="back-link">⬅ Back to Products</Link>
    </div>
  );
}
