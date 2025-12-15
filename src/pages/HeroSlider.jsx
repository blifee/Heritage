import React, { useEffect, useState } from "react";
import "./HeroSlider.css";

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      image:
        "https://shop.symphonylimited.com/cdn/shop/files/1-Desktop.png?v=1716558037",
    },
    {
      id: 2,
      image:
        "https://shop.symphonylimited.com/cdn/shop/files/Tower_Fan_Banner_desktop.jpg?v=1746509350",
    },
    {
      id: 3,
      image:
        "https://shop.symphonylimited.com/cdn/shop/files/1-Desktop.png?v=1716558037",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide ${index === current ? "active" : ""}`}
        >
          <img src={slide.image} alt="banner" />
        </div>
      ))}

      {/* Arrows */}
      <button
        className="arrow left"
        onClick={() =>
          setCurrent((current - 1 + slides.length) % slides.length)
        }
      >
        ❮
      </button>

      <button
        className="arrow right"
        onClick={() => setCurrent((current + 1) % slides.length)}
      >
        ❯
      </button>
    </div>
  );
};

export default HeroSlider;
