import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductGrid.css";

const products = [
  {
    id: 1,
    title: "Lofy Series",
    price: 15749,
    oldPrice: 19999,
    img: "/src/images/LofyddTower.png",
    discount: "21% OFF",
  },
  {
    id: 2,
    title: "Movicool L 200 Large Space Cooler",
    price: 20299,
    oldPrice: 24999,
    img: "/src/images/12'' curvv green.png",
    discount: "19% OFF",
  },
  {
    id: 3,
    title: "Movicool DD 125 Double Decker",
    price: 26991,
    oldPrice: 29999,
    img: "/src/images/lofy tower.png",
    discount: "10% OFF",
  },
];

const ProductGrid = () => {
  const navigate = useNavigate();

  return (
    <section className="product-section">
      <h2>Explore The Whole Range</h2>

      <div className="product-grid">
        {products.map((item) => (
          <div
            key={item.id}
            className="product-card"
            onClick={() => navigate(`/product/${item.id}`)}
          >
            <img src={item.img} alt={item.title} className="product-img" />

            <div className="price-row">
              <h4>₹ {item.price}</h4>
              <span className="old">₹ {item.oldPrice}</span>
              <span className="discount">{item.discount}</span>
            </div>

            <p className="title">{item.title}</p>

            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
