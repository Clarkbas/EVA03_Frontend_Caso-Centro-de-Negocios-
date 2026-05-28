import React from 'react';
import servicesData from '../data/services.json';
import ServiceCard from './ServiceCard';
import '../styles/components.css';
import { getServicios } from '../services/contentServices';

const ServiciosSection = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getServicios();
        setData(result);
      } catch (error) {
        console.error('Error al cargar Servicios:', error);
      }
    };

    fetchData();
  }, []);

  if (!data) return <p>Cargando servicios...</p>;
}

const ServicesSection = () => {
  return (
    <section id="servicios" className="services-section">
      <div className="services-section__container">
        <h2 className="services-section__title">Nuestros Servicios</h2>
        <p className="services-section__subtitle">
          Entregamos herramientas, orientación y acompañamiento profesional para apoyar a micro, pequeñas y medianas empresas en cada etapa de su desarrollo.
        </p>

        <div className="services-section__grid">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              image={service.image}
              title={service.title}
              description={service.description}
              serviceName={service.serviceName}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;