import Navigation from '../components/Navigation';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import TestimonialCarousel from '../components/TestimonialCarousel';
import FAQSection from '../components/FAQSection';
import testimonials from '../data/testimonials.json';
import '../styles/components.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navigation />

      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-section__container">
          <h1 className="hero-section__title">
            Centro de Negocios Santiago<br />SERCOTEC
          </h1>
          <p className="hero-section__subtitle">
            Acompañamiento empresarial integral para micro, pequeñas y medianas empresas
          </p>
          <p className="hero-section__description">
            Apoyamos tu crecimiento con gestión, innovación y sostenibilidad
          </p>
          <a href="#servicios" className="hero-section__cta">
            Conoce nuestros servicios
          </a>
        </div>
      </header>

      <AboutSection />
      <ServicesSection />

      <TestimonialCarousel testimonials={testimonials} />

      <FAQSection />

      {/* Footer */}
      <footer className="footer">
        <div className="footer__container">
          <p>&copy; 2026 Centro de Negocios Santiago - SERCOTEC</p>
          <p>Apoyo al emprendimiento y las PYMES en Chile</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
