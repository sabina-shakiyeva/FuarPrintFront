import React, { useState, useEffect } from 'react';
import './ImageSlider.css';

import slide1 from '../assets/mətbəə.png';
import slide2 from '../assets/bloknot.png';
import slide3 from '../assets/çanta.png';
import slide4 from '../assets/tekstil.png';
import slide5 from '../assets/termos.png';

const images = [slide1, slide2, slide3,slide4,slide5];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="slider" id="home">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`slide ${index}`}
          className={index === current ? 'slide active' : 'slide'}
        />
      ))}
      <button className="prev" onClick={prevSlide}>&#10094;</button>
      <button className="next" onClick={nextSlide}>&#10095;</button>
    </div>
  );
}
