import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { validateEmail, validatePhone } from '../utils/validation';
import { generateCSRFToken } from '../utils/security';
import '../styles/components.css';

const ContactForm = () => {
  const location = useLocation();
  const servicioPreselected = location.state?.servicio || '';

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    servicio: servicioPreselected,
    mensaje: '',
    website: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [csrfToken] = useState(generateCSRFToken());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    } else if (formData.nombre.trim().length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!validatePhone(formData.telefono)) {
      newErrors.telefono = 'Teléfono inválido';
    }

    if (!formData.servicio) {
      newErrors.servicio = 'Selecciona un servicio';
    }

    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'El mensaje es requerido';
    } else if (formData.mensaje.trim().length < 10) {
      newErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;
    if (formData.website.trim()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify({
          nombre: formData.nombre.trim(),
          email: formData.email.trim(),
          telefono: formData.telefono.trim(),
          servicio: formData.servicio,
          mensaje: formData.mensaje.trim()
        })
      });

      if (response.ok) {
        alert('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.');
        setFormData({
          nombre: '',
          email: '',
          telefono: '',
          servicio: servicioPreselected,
          mensaje: '',
          website: ''
        });
      } else {
        throw new Error('Error al enviar');
      }
    } catch (error) {
      alert('Error al enviar el mensaje. Intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <input type="hidden" name="csrf_token" value={csrfToken} />

      <div className="contact-form__group">
        <label htmlFor="nombre" className="contact-form__label">
          Nombre completo *
        </label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          className={`contact-form__input ${errors.nombre ? 'contact-form__input--error' : ''}`}
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? 'nombre-error' : undefined}
          required
        />
        {errors.nombre && <span id="nombre-error" className="contact-form__error">{errors.nombre}</span>}
      </div>

      <div className="contact-form__group">
        <label htmlFor="email" className="contact-form__label">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`contact-form__input ${errors.email ? 'contact-form__input--error' : ''}`}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          required
        />
        {errors.email && <span id="email-error" className="contact-form__error">{errors.email}</span>}
      </div>

      <div className="contact-form__group">
        <label htmlFor="telefono" className="contact-form__label">
          Teléfono *
        </label>
        <input
          type="tel"
          id="telefono"
          name="telefono"
          value={formData.telefono}
          onChange={handleChange}
          className={`contact-form__input ${errors.telefono ? 'contact-form__input--error' : ''}`}
          aria-invalid={!!errors.telefono}
          aria-describedby={errors.telefono ? 'telefono-error' : undefined}
          required
        />
        {errors.telefono && <span id="telefono-error" className="contact-form__error">{errors.telefono}</span>}
      </div>

      <div className="contact-form__group">
        <label htmlFor="servicio" className="contact-form__label">
          Servicio de interés *
        </label>
        <select
          id="servicio"
          name="servicio"
          value={formData.servicio}
          onChange={handleChange}
          className={`contact-form__select ${errors.servicio ? 'contact-form__select--error' : ''}`}
          aria-invalid={!!errors.servicio}
          required
        >
          <option value="">Selecciona un servicio</option>
          <option value="acompanamiento-preventivo">Acompañamiento Preventivo</option>
          <option value="acompanamiento-correctivo">Acompañamiento Correctivo</option>
          <option value="gestion-negocios">Gestión de Negocios</option>
          <option value="eficiencia-sustentabilidad">Eficiencia y Sostenibilidad</option>
          <option value="vinculacion-empresarial">Vinculación Empresarial</option>
        </select>
        {errors.servicio && <span className="contact-form__error">{errors.servicio}</span>}
      </div>

      <div className="contact-form__group">
        <label htmlFor="mensaje" className="contact-form__label">
          Mensaje *
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          value={formData.mensaje}
          onChange={handleChange}
          rows="5"
          className={`contact-form__textarea ${errors.mensaje ? 'contact-form__textarea--error' : ''}`}
          aria-invalid={!!errors.mensaje}
          aria-describedby={errors.mensaje ? 'mensaje-error' : undefined}
          required
        />
        {errors.mensaje && <span id="mensaje-error" className="contact-form__error">{errors.mensaje}</span>}
      </div>

      <div className="contact-form__honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex="-1"
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      <button
        type="submit"
        className="contact-form__submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
      </button>
    </form>
  );
};

export default ContactForm;