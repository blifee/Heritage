import React from "react";
import "../styles/product.css";
import { Link } from "react-router-dom";

export default function ProductCard({ item }) {
  return (
    <div className="product-card">
      <img src={item.images[0]} alt="" />

      <div className="details">
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>
        <Link to={`/product/${item._id}`}>
          <button>View</button>
        </Link>
      </div>
    </div>
  );
}
