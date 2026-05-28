# Guía de Buenas Prácticas - Desarrollo con React

## 1. Convenciones de Nomenclatura

### Componentes y Archivos

- **Componentes**: PascalCase → `ServiceCard.jsx`, `TestimonialCarousel.jsx`
- **Archivos utilitarios**: camelCase → `validation.js`, `security.js`
- **Hooks**: camelCase con prefix `use` → `useAPI.js`, `useCMS.js`
- **Estilos**: camelCase → `components.css`, `main.css`

### Variables y Funciones

```javascript
// camelCase
const userName = 'Juan';
const calculateTotal = () => {};

// PascalCase (componentes/clases)
const ServiceCard = () => {};

// UPPER_CASE (constantes)
const MAX_ITEMS = 10;
const API_URL = 'https://api.example.com';
```

## 2. Estructura de Archivos

```
src/
├── components/      # Componentes reutilizables
├── pages/          # Páginas completas
├── hooks/          # Custom hooks
├── utils/          # Funciones utilitarias
├── services/       # API services
├── styles/         # CSS
├── data/           # Datos JSON
└── assets/         # Imágenes, fuentes
```

## 3. Uso de Variables CSS

```css
:root {
  --primary-color: #2563eb;
  --spacing-md: 1rem;
  --radius: 8px;
}

.button {
  background: var(--primary-color);
  padding: var(--spacing-md);
}
```

## 4. Accesibilidad (A11y)

### Semántica HTML

```jsx
// ✅ CORRECTO
<article className="card">
  <h3>Título</h3>
  <button aria-label="Contactar servicio">Contáctanos</button>
</article>

// ❌ INCORRECTO
<div className="card">
  <div>Título</div>
  <div onclick="">Contáctanos</div>
</div>
```

### ARIA Attributes

```jsx
<button aria-label="Cerrar menú">✕</button>
<nav aria-label="Navegación principal">
<div role="region" aria-roledescription="carousel">
```

### Keyboard Navigation

```jsx
useEffect(() => {
  const handleKeyPress = (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  };
  document.addEventListener('keydown', handleKeyPress);
  return () => document.removeEventListener('keydown', handleKeyPress);
}, []);
```

## 5. Usabilidad

### Loading States

```jsx
const [loading, setLoading] = useState(false);

{loading ? (
  <div className="spinner">Cargando...</div>
) : error ? (
  <div className="error">{error}</div>
) : (
  <Content />
)}
```

### Responsive Design (Mobile First)

```css
.card { padding: 1rem; }

@media (min-width: 768px) {
  .card { padding: 2rem; }
}
```

## 6. Performance

### Lazy Loading

```jsx
<img 
  src={image} 
  alt={alt}
  loading="lazy"
  width="400"
  height="250"
/>
```

### Memoization

```jsx
const MemoizedComponent = React.memo(({ data }) => <div>{data}</div>);

const handleClick = useCallback(() => {}, [dependencies]);
const memoizedValue = useMemo(() => compute(data), [data]);
```

## 7. Validación de Formularios

```javascript
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePhone = (phone) => /^[+]?\d{9,12}$/.test(phone.replace(/\s/g, ''));

const validateForm = (data) => {
  const errors = {};
  if (!data.name.trim()) errors.name = 'Requerido';
  if (!validateEmail(data.email)) errors.email = 'Inválido';
  return errors;
};
```

## 8. Seguridad

### CSRF Token

```javascript
const csrfToken = sessionStorage.getItem('csrf_token');
fetch('/api/submit', {
  headers: { 'X-CSRF-Token': csrfToken }
});
```

### Sanitización XSS

```javascript
const sanitizeInput = (input) => {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
};
```

### Honeypot Anti-Robot

```jsx
<div style={{ display: 'none' }}>
  <label>Website (dejar vacío)</label>
  <input type="text" name="website" autoComplete="off" />
</div>
```

## 9. Testing

```jsx
import { render, screen } from '@testing-library/react';

test('ServiceCard muestra título', () => {
  render(<ServiceCard title="Test" />);
  expect(screen.getByText('Test')).toBeInTheDocument();
});
```

## 10. Git y Commits

### Convención

```
feat: añadir funcionalidad
fix: corregir bug
docs: actualizar docs
style: formato
refactor: refactorizar
test: añadir tests
chore: actualizar deps
```

### Ramas

```bash
feature/nueva-funcionalidad
bugfix/correccion-bug
hotfix/emergencia
```
