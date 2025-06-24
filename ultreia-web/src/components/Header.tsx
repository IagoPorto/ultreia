import { useState, useEffect } from 'react';

export default function Header() {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    <video
      key="video"
      className={`slide ${activeIndex === 0 ? 'active' : ''}`}
      src="/video.mp4"
      autoPlay
      loop
      muted
    />,
    <img
      key="image"
      className={`slide ${activeIndex === 1 ? 'active' : ''}`}
      src="/image.jpg"
      alt="Ultreia ring, the ring of your way"
    />,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <>
      <header id="header">Ultreia</header>

      <div className="hero">
        {slides}

        <div className="carousel-dots">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`dot ${i === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(i)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
