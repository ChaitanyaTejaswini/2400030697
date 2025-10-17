import React, { useState } from "react";
import "./styles.css";

const products = [
  { id: 1, name: "Laptop", price: "$999", shortDesc: "Powerful and portable", fullDesc: "High-performance processor, 16GB RAM, 512GB SSD.", image: "https://via.placeholder.com/300" },
  { id: 2, name: "Smartphone", price: "$699", shortDesc: "Compact and fast", fullDesc: "Excellent battery, camera, and performance.", image: "https://via.placeholder.com/300" }
];

const ProductPopup = ({ product, onClose }) => !product ? null : (
  <div className="popup-overlay">
    <div className="popup">
      <button className="close-button" onClick={onClose}>X</button>
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p><strong>Price:</strong> {product.price}</p>
      <p>{product.fullDesc}</p>
    </div>
  </div>
);

export default function App() {
  const [selected, setSelected] = useState(null);
  return (
    <div className="product-list">
      <h1>KL University Store</h1>
      <ul>
        {products.map(p => (
          <li key={p.id} onClick={() => setSelected(p)}>
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <p>{p.shortDesc}</p>
          </li>
        ))}
      </ul>
      <ProductPopup product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
