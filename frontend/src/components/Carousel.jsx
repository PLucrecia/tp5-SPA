import { useState } from "react";
import "./Carousel.css";

export default function Carousel({ images, alt }) {
  const [current, setCurrent] = useState(0);
  const total = images.length;

  if (total === 1) {
    return (
      <div className="carousel single">
        <img src={images[0]} alt={alt} className="carousel-img"
          onError={(e) => { e.target.src = "https://via.placeholder.com/300?text=Hero"; }} />
      </div>
    );
  }

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  return (
    <div className="carousel">
      <img
        key={current}
        src={images[current]}
        alt={`${alt} — imagen ${current + 1}`}
        className="carousel-img animate-in"
        onError={(e) => { e.target.src = "https://via.placeholder.com/300?text=Hero"; }}
      />
      <button className="carousel-btn prev" onClick={prev} aria-label="Anterior">‹</button>
      <button className="carousel-btn next" onClick={next} aria-label="Siguiente">›</button>
      <div className="carousel-dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Imagen ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
