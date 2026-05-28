import React, { useState } from 'react';
import '../styles/components.css';

const TestimonialCarousel = ({ testimonials = [] }) => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  if (!testimonials.length) {
    return <p>No hay testimonios disponibles.</p>;
  }

  const testimonial = testimonials[current];

  return (
    <section className="testimonial-carousel">
      <h2>Testimonios</h2>
      <div className="testimonial-card">
        <p>"{testimonial.text}"</p>
        <h4>{testimonial.name}</h4>
        <span>{testimonial.role}</span>
      </div>

      <div className="testimonial-controls" aria-label="Controles de testimonios">
        <button
          type="button"
          className="testimonial-controls__button"
          onClick={prevSlide}
          aria-label="Ver testimonio anterior"
        >
          <span className="testimonial-controls__icon" aria-hidden="true">←</span>
          <span className="testimonial-controls__text">Anterior</span>
        </button>

        <button
          type="button"
          className="testimonial-controls__button testimonial-controls__button--primary"
          onClick={nextSlide}
          aria-label="Ver siguiente testimonio"
        >
          <span className="testimonial-controls__text">Siguiente</span>
          <span className="testimonial-controls__icon" aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
};

export default TestimonialCarousel;