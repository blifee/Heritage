import React from "react";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();

  // You will replace this with API later
  const product = {
    id: id,
    title: "9 Lofy D/D",
    price: 15749,
    oldPrice: 19999,
    discount: "21% OFF",
    rating: 5,
    reviews: 7,
    stock: false,
    capacity: "200 Litres",
    images: [
      "/src/images/lofy.png",
      "/src/images/lofy.png",
      "/src/images/lofy.png",
      "/src/images/lofy.png",
    ],
    highlights: [
      "Powerful Exhaust Fan",
      // "Powerful 3-Side Honeycomb Cooling Pads",
      "45 Liters Tank Capacity",
      "L3 Speed Setting",
      "4 Way swing",
      "AL -89/25 Motor",
      // "Warranty: 1 Year",
    ],
  };

  return (
    <div className="details-page">

      {/* Left side thumbnails + big image */}
      <div className="left-section">
        <div className="thumbnails">
          {product.images.map((img, i) => (
            <img key={i} src={img} alt="" className="thumb" />
          ))}
        </div>

        <div className="main-image">
          <img src={product.images[0]} alt={product.title} />
        </div>
      </div>

      {/* Right side text */}
      <div className="right-section">
        <h2>{product.title}</h2>

        <p className="rating">
          ⭐ {product.rating} out of 5 <span>({product.reviews} reviews)</span>
        </p>

        <p className="price">
          ₹ {product.price}
          <span className="old">₹ {product.oldPrice}</span>
          <span className="discount">{product.discount}</span>
        </p>

        <p className={product.stock ? "in-stock" : "out-stock"}>
          {product.stock ? "In Stock" : "Out of stock"}
        </p>

        <div className="offers-box">
          <h4>Business Offer</h4>
          <p>Save 18% on business purchase with GST invoice.</p>
        </div>

        <h3>Product Highlights:</h3>
        <ul>
          {product.highlights.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductDetails;
