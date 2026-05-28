import React from 'react';
import Navigation from '../components/Navigation';
import ContactForm from '../components/ContactForm';
import '../styles/components.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <Navigation />

      <main className="contact-page__main">
        <div className="contact-page__container">
          <h1>Contacto</h1>
          <p>Completa el formulario y nos pondremos en contacto contigo lo antes posible.</p>

          <ContactForm />
        </div>
      </main>

      <footer className="footer">
        <div className="footer__container">
          <p>&copy; 2026 Centro de Negocios Santiago - SERCOTEC</p>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;
