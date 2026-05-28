import React from 'react';
import aboutData from '../data/about.json';
import '../styles/components.css';

const AboutSection = () => {
  const data = aboutData;

  return (
    <section id="nosotros" className="about-section">
      <div className="about-section__container">
        <h2 className="about-section__title">{data.title}</h2>
        <p className="about-section__description">{data.description}</p>

        <div className="about-section__mission">
          <h3 className="about-section__mission-title">Nuestra Misión</h3>
          <p>{data.mission}</p>
        </div>

        <div className="about-section__values">
          <h3 className="about-section__values-title">Nuestros Valores</h3>
          <ul className="about-section__values-list">
            {data.values.map((value, index) => (
              <li key={index} className="about-section__value-item">{value}</li>
            ))}
          </ul>
        </div>

        <div className="about-section__contact">
          <h3 className="about-section__contact-title">Contacto</h3>
          <dl className="about-section__contact-info">
            <div className="about-section__contact-item">
              <dt>📞 Teléfono</dt>
              <dd><a href={`tel:${data.contact.phone}`}>{data.contact.phone}</a></dd>
            </div>
            <div className="about-section__contact-item">
              <dt>📧 Email</dt>
              <dd><a href={`mailto:${data.contact.email}`}>{data.contact.email}</a></dd>
            </div>
            <div className="about-section__contact-item">
              <dt>📍 Dirección</dt>
              <dd>{data.contact.address}</dd>
            </div>
            <div className="about-section__contact-item">
              <dt>📘 Facebook</dt>
              <dd>
                <a href={data.contact.facebook} target="_blank" rel="noopener noreferrer">
                  Centro de Negocios Santiago
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;