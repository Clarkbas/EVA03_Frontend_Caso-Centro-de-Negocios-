import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components.css';

const ServiceCard = ({ image, title, description, serviceName }) => {
  return (
    <article className="service-card">
      {image && (
        <img
          src={image}
          alt={title}
          className="service-card__image"
        />
      )}

      <div className="service-card__content">
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__description">{description}</p>

        <Link
          to={`/contacto?servicio=${encodeURIComponent(serviceName || title)}`}
          className="service-card__button"
        >
          Contáctanos
        </Link>
      </div>
    </article>
  );
};

export default ServiceCard;