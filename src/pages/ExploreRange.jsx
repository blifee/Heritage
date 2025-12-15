import React from "react";
import { useNavigate } from "react-router-dom";
import "./ExploreRange.css";

const categories = [
  { title: "Lofy Series", img: "/src/images/LofyddTower.png" },
  { title: "Lofy Tower", img: "/src/images/lofy tower.png" },
  { title: "12'' curvv green", img: "/src/images/12'' curvv green.png" },
  { title: "Silent Coolers", img: "/src/images/16'' starcool.png" },
  { title: "Elite", img: "/src/images/starcool gt.png" },
  { title: "Alexa", img: "/src/images/alexa.png" },
  { title: "Altair", img: "/src/images/16'' altair.png" },
  { title: "Altair gt", img: "/src/images/Altair gt.png" },
  
];

const ExploreRange = () => {
  const navigate = useNavigate();

  return (
    <section className="explore-section">
      <h2>New Collection</h2>

      <div className="range-grid">
        {categories.map((item, index) => (
          <div
            className="range-item"
            key={index}
            onClick={() => navigate("/products")}
            style={{ cursor: "pointer" }}
          >
            <div className={`circle ${index === 1 ? "active" : ""}`}>
              <img src={item.img} alt={item.title} />
            </div>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreRange;
