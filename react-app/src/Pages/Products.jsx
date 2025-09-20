import { useState, useEffect } from "react";
import ProductCard from "../Component/ProductCard.jsx";
import Navbar from "../Component/NavBar.jsx";
import "../CSS/ProductCard.css";

export default function ProductsPage({ mainUser, userId }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/product")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const handleAddToCart = async (productId) => {
    const quantity = parseInt(prompt("Enter quantity:", "1"));
    if (!quantity || quantity <= 0) return;

    try {
      const res = await fetch("http://localhost:8080/carts/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, productId, quantity }),
      });
      if (res.ok) {
        alert("Product added to cart!");
      } else {
        alert("Failed to add product to cart.");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding product to cart");
    }
  };

  return (
    <div>
      <Navbar username={mainUser} />
      <div className="products-container">
        <h1>WELCOME {mainUser}</h1>
        <div className="products-grid">
          {products.map(prod => (
            <ProductCard 
              key={prod.id} 
              product={prod} 
              addToCart={handleAddToCart} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
