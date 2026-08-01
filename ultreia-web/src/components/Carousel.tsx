import { useState, useRef, useCallback, useEffect } from "react";
import "./CSS/Header.css";

export default function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slides = [
    {
      key: "imageRing",
      src: `${import.meta.env.BASE_URL}Ultrei-main-ring-without-bg.png`,
      alt: "Ultrei Main Ring, the ring of your way",
    },
    {
      key: "imagePilgrim",
      src: `${import.meta.env.BASE_URL}pilgrim.jpg`,
      alt: "Ultrei Pilgrim Logo, the ring of your way",
    },
  ];

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 15000);
  }, [slides.length]);

  useEffect(() => {
    startInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startInterval]);

  const handleDotClick = (i: number) => {
    setActiveIndex(i);
    startInterval();
  };
  return (
    <div className="hero">
      {slides.map((slide, i) => (
        <div
          key={slide.key}
          className={`slide ${i === activeIndex ? "active" : ""}`}
        >
          <img src={slide.src} alt={slide.alt} className="media" />
        </div>
      ))}
      <div className="carousel-dots">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`dot ${i === activeIndex ? "active" : ""}`}
            onClick={() => handleDotClick(i)}
          />
        ))}
      </div>
    </div>
  );
}
