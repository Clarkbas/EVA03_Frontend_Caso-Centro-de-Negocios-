// Punto 10: Medidas de seguridad y protección contra ataques

const addCSRFToken = () => {
  const array = new Uint8Array(32);
  window.crypto.getRandomValues(array);
  return Array.from(array, byte =>
    byte.toString(16).padStart(2, '0')
  ).join('');
};
export const generateCSRFToken = () => {
  const array = new Uint8Array(32);
  window.crypto.getRandomValues(array);
  return Array.from(array, byte =>
    byte.toString(16).padStart(2, '0')
  ).join('');
};

/**
 * Valida token CSRF
 * @param {string} token 
 * @returns {boolean}
 */
export const validateCSRFToken = (token) => {
  const storedToken = sessionStorage.getItem('csrf_token');
  return token === storedToken;
};

/**
 * Sanitiza input para prevenir XSS
 * @param {string} input 
 * @returns {string}
 */
export const sanitizeInput = (input) => {
  if (!input) return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
};

/**
 * Verifica si es un bot (puede expandirse con more checks)
 * @param {object} formData 
 * @returns {boolean}
 */
export const isBot = (formData) => {
  // Honeypot check - los bots normalmente llenan campos ocultos
  if (formData.website && formData.website.trim() !== '') {
    return true;
  }

  // Velocidad de envío demasiado rápida
  const now = Date.now();
  const lastSubmit = sessionStorage.getItem('last_submit_time');
  if (lastSubmit && now - parseInt(lastSubmit) < 3000) {
    return true;
  }

  return false;
};

/**
 * Registra intento de submit para anti-spam
 */
export const recordSubmit = () => {
  sessionStorage.setItem('last_submit_time', Date.now().toString());
};

/**
 * Genera captcha simple (puede ser mejorado con Google reCAPTCHA)
 * @returns {object}
 */
export const generateCaptcha = () => {
  const num1 = Math.floor(Math.random() * 10);
  const num2 = Math.floor(Math.random() * 10);

  return {
    question: `${num1} + ${num2} = ?`,
    answer: num1 + num2,
    id: Date.now()
  };
};
