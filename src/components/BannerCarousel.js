import React, { useEffect, useState } from "react";
import "./BannerCarousel.css";

const images = Array.from({ length: 11 }, (_, i) => `${process.env.PUBLIC_URL}/${i + 1}.jpg`);

export default function BannerCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Manual controls
  const goToNext = () => setCurrent((prev) => (prev + 1) % images.length);
  const goToPrev = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="carousel">
      {images.map((src, index) => (
        <div
          key={index}
          className={`carousel-item ${index === current ? "active" : ""}`}
        >
          <img src={src} alt={`slide-${index}`} />
          <div className="overlay"></div>
          <div className="carousel-caption">
            <h2>Hari Anand College</h2>
            <p>Shaping Future with Excellence</p>
            <button>Explore More</button>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button className="prev" onClick={goToPrev}>❮</button>
      <button className="next" onClick={goToNext}>❯</button>

      {/* Dots */}
      <div className="dots">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`dot ${idx === current ? "active" : ""}`}
            onClick={() => setCurrent(idx)}
          ></span>
        ))}
      </div>
    </div>
  );
}
