import "../CSS/ProductCard.css";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img
        src={`https://via.placeholder.com/150?text=${product.name}`}
        alt={product.name}
        className="product-img"
      />
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>₹ {product.price}</p>
      <button className="buy-btn" onClick={() => addToCart(product.id)}>
        Add to Cart
      </button>
    </div>
  );
}
