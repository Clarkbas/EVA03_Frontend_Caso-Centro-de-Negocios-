import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../styles/components.css';
import { getNosotros } from '../services/contentServices';

const NosotrosSection = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getNosotros();
        setData(result);
      } catch (error) {
        console.error('Error al cargar Nosotros:', error);
      }
    };

    fetchData();
  }, []);

  if (!data) return <p>Cargando contenido...</p>;
}

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { href: '/', label: 'Inicio', type: 'anchor' },
    { href: '/#nosotros', label: 'Nosotros', type: 'anchor' },
    { href: '/#servicios', label: 'Servicios', type: 'anchor' },
    { href: '/#faq', label: 'Preguntas', type: 'anchor' },
    { to: '/contacto', label: 'Contacto', type: 'route' }
  ];

  return (
    <nav
      className={`navigation ${isScrolled ? 'navigation--scrolled' : ''}`}
      aria-label="Navegación principal"
    >
      <div className="navigation__container">
        <Link to="/" className="navigation__logo">
          <span className="navigation__logo-text">Centro de Negocios Santiago</span>
          <span className="navigation__logo-subtitle">SERCOTEC</span>
        </Link>

        <button
          className="navigation__mobile-toggle"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-label="Abrir o cerrar menú"
          type="button"
        >
          <span className="navigation__hamburger"></span>
        </button>

        <ul className={`navigation__menu ${isMenuOpen ? 'navigation__menu--open' : ''}`}>
          {navLinks.map((link, index) => (
            <li
              key={link.to || link.href || index}
              className="navigation__menu-item"
            >
              {link.type === 'route' ? (
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `navigation__link ${isActive ? 'navigation__link--active' : ''}`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ) : (
                <a
                  href={link.href}
                  className="navigation__link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;