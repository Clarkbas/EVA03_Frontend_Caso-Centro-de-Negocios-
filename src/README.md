# Centro de Negocios Landing

Landing page desarrollada con React y enfocada en la presentación de información institucional y servicios del Centro de Negocios. El proyecto incorpora componentes reutilizables, navegación interna, consumo de contenido dinámico vía API mock/CMS y una organización modular para facilitar el mantenimiento del frontend.[cite:441][cite:463]

## Objetivo del proyecto

El objetivo de esta aplicación es construir una landing page moderna, mantenible y fácil de administrar, separando la capa visual del contenido para permitir que el equipo de contenido gestione secciones clave mediante una API o un CMS de tipo headless.[cite:441][cite:446]

## Estructura del proyecto

```bash
centro-negocios-landing/
├── public/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── NosotrosSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── FAQSection.jsx
│   │   ├── Testimonials.jsx
│   │   └── ServiceCard.jsx
│   ├── services/
│   │   └── contentService.js
│   ├── data/
│   │   ├── services.json
│   │   └── faq.json
│   ├── styles/
│   │   └── components.css
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

### Organización recomendada

- `components/`: componentes visuales reutilizables y secciones de la landing.
- `services/`: funciones para consumo de API, mock server o CMS.[cite:463]
- `data/`: datos locales de respaldo o prototipado.
- `styles/`: hojas de estilo globales o por componente.

## Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar el proyecto en desarrollo:

```bash
npm start
```

3. Generar build de producción:

```bash
npm run build
```

## Configuración de contenido dinámico

Para desacoplar contenido y presentación, se recomienda usar un mock server de Postman o un CMS headless. Los mock servers de Postman permiten simular endpoints a partir de examples guardados en una colección, lo que resulta útil para desarrollo frontend sin backend terminado.[cite:454][cite:453]

Ejemplo de archivo `src/services/contentService.js`:

```jsx
import axios from 'axios';

const API_BASE_URL = 'https://TU-ID.mock.pstmn.io';

export const getNosotros = async () => {
  const response = await axios.get(`${API_BASE_URL}/nosotros`);
  return response.data;
};

export const getServicios = async () => {
  const response = await axios.get(`${API_BASE_URL}/servicios`);
  return response.data;
};

export const getFaq = async () => {
  const response = await axios.get(`${API_BASE_URL}/faq`);
  return response.data;
};
```

# Assets - Imágenes y Fuentes

## Imágenes Optimizadas

Las imágenes en este proyecto están optimizadas para rendimiento:

### Técnicas de optimización utilizadas:

1. **Lazy Loading**: `loading="lazy"` en todas las imágenes
2. **Dimensiones explícitas**: `width` y `height` definidos
3. **Formato moderno**: Usar WebP cuando sea posible
4. **Compresión**: Imágenes comprimidas sin perder calidad

### Imágenes del proyecto:

- `hero-bg.jpg` - Fondo del header principal
- `services/*.jpg` - Imágenes de cada servicio
- `testimonials/*.jpg` - Fotos de clientes (opcional)
- `logo.png` - Logotipo del Centro de Negocios

### Compresión de imágenes:

Para comprimir imágenes, usar herramientas seperti:

- **TinyPNG** (https://tinypng.com/)
- **Squoosh** (https://squoosh.app/)
- **ImageOptim** (Mac)

Comando quick con ImageMagick:
```bash
magick input.jpg -quality 80 -strip output.jpg
```

### Fuentes:

- Roboto (Google Fonts) - Usado en todo el sitio
- Cargado con `preconnect` para mejor performance

### Retrospectiva de desarrollo – Landing Page Centro de Negocios

Durante la iteración actual del proyecto se lograron avances significativos en la construcción de la landing page con React, especialmente en la organización por componentes, el diseño visual y la navegación principal. Sin embargo, se identificaron dificultades en la gestión del contenido, ya que parte de la información se encontraba inicialmente hardcodeada, lo que dificultaba su mantenimiento y actualización por parte del equipo de contenido.

En la revisión técnica del sprint se detectaron además problemas de navegación entre rutas y secciones internas, junto con ajustes pendientes en la carga dinámica de imágenes y en la consistencia del contenido mostrado en pantalla. Estas situaciones evidenciaron la necesidad de definir mejor la estrategia de integración entre frontend, rutas y consumo de datos desde una API.

Como resultado de la retrospectiva, el equipo acordó implementar un enfoque de tipo headless CMS utilizando un mock server en Postman para desacoplar el contenido del diseño visual y facilitar su administración. Esta solución permitirá que las secciones “nosotros”, “servicios” y “preguntas frecuentes” consuman datos dinámicos desde endpoints administrables, mejorando la mantenibilidad y escalabilidad del proyecto.

## Guía de buenas prácticas

### 1. Convenciones de nomenclatura

- Usar **PascalCase** para componentes React: `Navigation.jsx`, `ServicesSection.jsx`, `FAQSection.jsx`.[cite:470][cite:477]
- Usar nombres descriptivos y consistentes con el propósito del componente.[cite:475]
- Usar **camelCase** para funciones, variables y helpers: `getServicios`, `toggleMenu`, `isMenuOpen`.[cite:472]
- Mantener coherencia entre nombre de archivo y nombre del componente exportado.[cite:470][cite:481]

### 2. Estructura de archivos

- Un componente principal por archivo para facilitar lectura y mantenimiento.[cite:479][cite:481]
- Separar la capa de consumo de datos en `services/` para evitar mezclar lógica de API con JSX visual.[cite:461][cite:464]
- Agrupar datos temporales o fallback en `data/` mientras se completa la integración CMS/API.
- Mantener estilos centralizados o segmentados por responsabilidad visual.

### 3. Uso de variables

- Centralizar la URL base de la API en una constante como `API_BASE_URL` para evitar hardcode duplicado.[cite:523][cite:516]
- Usar estados con nombres claros: `data`, `loading`, `error`, `openIndex`, `isScrolled`.
- Evitar strings mágicos repetidos; declarar constantes para rutas, textos reutilizados y clases condicionales cuando sea necesario.

### 4. Accesibilidad

Una interfaz accesible debe usar HTML semántico, focus visible, navegación por teclado y atributos ARIA solo cuando sean necesarios.[cite:359][cite:455]

Recomendaciones:

- Usar etiquetas semánticas: `nav`, `section`, `button`, `main`, `header`.
- Asociar controles expandibles con `aria-expanded` y `aria-controls`, como en las preguntas frecuentes.[cite:359]
- Asegurar contraste suficiente entre texto y fondo para mejorar legibilidad.[cite:421][cite:415]
- Mantener tamaños de texto cómodos y targets táctiles adecuados, especialmente en móvil.[cite:429][cite:415]
- Incluir texto alternativo en imágenes relevantes.

### 5. Usabilidad

Los sitios bien evaluados suelen priorizar claridad de navegación, jerarquía visual, consistencia y legibilidad en desktop y móvil.[cite:429][cite:431]

Recomendaciones:

- Mantener el menú claro y con rutas diferenciadas entre navegación de página y scroll interno.
- Usar títulos y subtítulos con buena jerarquía visual.
- Evitar sobrecargar la interfaz con demasiados estilos o bloques sin propósito.
- Mostrar estados de carga cuando el contenido venga desde API.
- Validar que los enlaces funcionen tanto desde la home como desde páginas secundarias.

## Guía de uso de componentes

### Navigation.jsx

Componente encargado del menú principal, navegación interna y adaptación móvil.

```jsx
<Navigation />
```

Buenas prácticas:
- usar `NavLink` para rutas reales como `/contacto`.[cite:344]
- usar `a href="/#faq"` para secciones internas cuando se navega desde otra ruta.[cite:353][cite:290]

### NosotrosSection.jsx

Componente que consume contenido institucional desde API.

```jsx
<NosotrosSection />
```

Ejemplo base:

```jsx
import React, { useEffect, useState } from 'react';
import { getNosotros } from '../services/contentService';

const NosotrosSection = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const result = await getNosotros();
      setData(result);
    };

    fetchData();
  }, []);

  if (!data) return <p>Cargando contenido...</p>;

  return (
    <section id="nosotros">
      <h2>{data.title}</h2>
      <p>{data.subtitle}</p>
      <p>{data.description}</p>
    </section>
  );
};

export default NosotrosSection;
```

### ServicesSection.jsx

Componente para listar servicios de forma dinámica.

```jsx
<ServicesSection />
```

Ejemplo de render dinámico:

```jsx
{data.items.map((service) => (
  <ServiceCard
    key={service.id}
    image={service.image}
    title={service.title}
    description={service.description}
    serviceName={service.title}
  />
))}
```

### FAQSection.jsx

Componente con comportamiento expandible para preguntas frecuentes.

```jsx
<FAQSection />
```

Buenas prácticas:
- usar botones reales para abrir/cerrar respuestas;
- manejar `aria-expanded` y `aria-controls` para accesibilidad.[cite:359]

## Ejemplos de código útiles

### Scroll suave en navegación interna

```css
html {
  scroll-behavior: smooth;
}
```

### Navegación mixta: rutas y anchors

```jsx
const navLinks = [
  { href: '/', label: 'Inicio', type: 'anchor' },
  { href: '/#nosotros', label: 'Nosotros', type: 'anchor' },
  { href: '/#servicios', label: 'Servicios', type: 'anchor' },
  { href: '/#faq', label: 'Preguntas', type: 'anchor' },
  { to: '/contacto', label: 'Contacto', type: 'route' }
];
```

### Consumo seguro con manejo de error

```jsx
useEffect(() => {
  const fetchData = async () => {
    try {
      const result = await getFaq();
      setData(result);
    } catch (error) {
      console.error('Error al cargar FAQ:', error);
    }
  };

  fetchData();
}, []);
```

## Recomendaciones finales

- Mantener componentes pequeños y con una sola responsabilidad.[cite:479][cite:481]
- Evitar mezclar contenido hardcodeado con contenido dinámico en el mismo componente si ya existe integración con API.[cite:441][cite:446]
- Probar navegación, responsividad y carga de contenido antes de cada entrega.[cite:429][cite:434]
- Documentar cambios relevantes en el README para facilitar mantenimiento por parte del equipo.
 
