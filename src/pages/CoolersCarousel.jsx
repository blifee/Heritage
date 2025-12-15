import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from "lucide-react";

/* ================= CSS ================= */
const styles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
}

.app {
  min-height: 100vh;
  background: #f3f4f6;
  padding: 2rem 1rem;
}

.container {
  max-width: 1400px;
  margin: auto;
}

.title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 3rem;
}

.carousel-wrapper {
  position: relative;
  padding: 0 3rem;
}

.nav-button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 3rem;
  height: 3rem;
  cursor: pointer;
  z-index: 10;
}

.nav-button.prev { left: 0; }
.nav-button.next { right: 0; }

.carousel-container {
  overflow: hidden;
}

.carousel-track {
  display: flex;
  transition: transform 0.4s ease;
}

.product-slide {
  min-width: 25%;
  padding: 0.75rem;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* ===== IMAGE AREA ===== */
.product-image-area {
  position: relative;
  height: 280px;
  background: #e0f2fe;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ===== BADGE IMAGE ===== */
.badge-container {
  position: absolute;
  top: 10px;
  left: 10px;
}

.badge-image {
  width: 80px;
  // transform: rotate(-12deg);
}

/* ===== CAPACITY ===== */
.capacity-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #2563eb;
  color: white;
  padding: 6px 10px;
  border-radius: 8px;
  text-align: center;
}

.capacity-number {
  font-size: 18px;
  font-weight: bold;
}

/* ===== DUMMY COOLER ===== */
.cooler {
  width: 120px;
  height: 180px;
  background: #22d3ee;
  border-radius: 10px;
}

/* ===== DETAILS ===== */
.product-details {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 6px;
}

.star-filled { color: #fbbf24; fill: #fbbf24; }
.star-empty { color: #d1d5db; fill: #d1d5db; }

.price {
  margin: 8px 0;
}

.current-price {
  font-size: 22px;
  font-weight: bold;
}

.original-price {
  margin-left: 8px;
  color: gray;
  text-decoration: line-through;
}

.discount {
  font-size: 12px;
  color: green;
}

.product-name {
  font-size: 14px;
  margin: 6px 0;
  font-weight: 600;
}

.button-group {
  margin-top: auto;
  display: flex;
  gap: 8px;
}

.buy-btn {
  flex: 1;
  background: #84cc16;
  border: none;
  padding: 10px;
  cursor: pointer;
  border-radius: 6px;
}

.cart-btn {
  background: #2563eb;
  border: none;
  padding: 10px;
  border-radius: 6px;
  color: white;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .product-slide { min-width: 50%; }
}

@media (max-width: 480px) {
  .product-slide { min-width: 100%; }
}
`;

/* ================= DATA ================= */
const products = [
  {
    id: 1,
    name: "Maxwind 100 EX Air Cooler",
    capacity: "91",
    price: "14,199",
    originalPrice: "16,999",
    discount: "16% OFF",
    rating: 5,
    badgeImage: "src/images/altair pro.png",
  },
  {
    id: 2,
    name: "Movicool L 200 Space Cooler",
    capacity: "180",
    price: "20,299",
    originalPrice: "24,999",
    discount: "19% OFF",
    rating: 4.8,
    badgeImage: "src/images/Altair gt.png",
  },
  {
    id: 3,
    name: "Silenzo 100 Air Cooler",
    capacity: "91",
    price: "15,591",
    originalPrice: "19,999",
    discount: "22% OFF",
    rating: 4.9,
    badgeImage: "src/images/Altair gt.png",
  },
  {
    id: 3,
    name: "Silenzo 100 Air Cooler",
    capacity: "91",
    price: "15,591",
    originalPrice: "19,999",
    discount: "22% OFF",
    rating: 4.9,
    badgeImage: "src/images/Altair gt.png",
  },
  {
    id: 3,
    name: "Silenzo 100 Air Cooler",
    capacity: "91",
    price: "15,591",
    originalPrice: "19,999",
    discount: "22% OFF",
    rating: 4.9,
    badgeImage: "src/images/Altair gt.png",
  },
];

/* ================= COMPONENTS ================= */

const Rating = ({ rating }) => (
  <div className="rating">
    {[1,2,3,4,5].map(i => (
      <Star key={i} className={i <= rating ? "star-filled" : "star-empty"} size={16} />
    ))}
    <span>({rating})</span>
  </div>
);

const ProductCard = ({ product }) => (
  <div className="product-card">
    <div className="product-image-area">

      {/* BADGE IMAGE */}
      {product.badgeImage && (
        <div className="badge-container">
          <img src={product.badgeImage} alt="badge" className="badge-image" />
        </div>
      )}

      <div className="capacity-badge">
        <div className="capacity-number">{product.capacity}</div>
        <div>Litres</div>
      </div>

      <div className="cooler"></div>
    </div>

    <div className="product-details">
      <Rating rating={product.rating} />

      <div className="price">
        <span className="current-price">₹ {product.price}</span>
        <span className="original-price">₹ {product.originalPrice}</span>
        <div className="discount">{product.discount}</div>
      </div>

      <div className="product-name">{product.name}</div>

      <div className="button-group">
        <button className="buy-btn">See Details</button>
        <button className="cart-btn">
          <ShoppingCart size={18} />
        </button>
      </div>
    </div>
  </div>
);

/* ================= MAIN ================= */
const CoolersCarousel = () => {
  const [index, setIndex] = useState(0);
  const maxIndex = products.length - 4;

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="container">
          <h1 className="title">Premium Coolers</h1>

          <div className="carousel-wrapper">
            <button className="nav-button prev" onClick={() => setIndex(Math.max(0, index - 1))}>
              <ChevronLeft />
            </button>

            <button className="nav-button next" onClick={() => setIndex(Math.min(maxIndex, index + 1))}>
              <ChevronRight />
            </button>

            <div className="carousel-container">
              <div
                className="carousel-track"
                style={{ transform: `translateX(-${index * 25}%)` }}
              >
                {products.map(p => (
                  <div key={p.id} className="product-slide">
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default CoolersCarousel;
