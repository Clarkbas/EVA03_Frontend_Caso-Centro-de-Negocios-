import React, { useState } from 'react';
import faqData from '../data/faq.json';
import '../styles/components.css';
import { getFaq } from '../services/contentServices';

const FaqSection = () => {
  const [data, setData] = useState(null);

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
}

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-section__container">
        <h2 className="faq-section__title">Preguntas Frecuentes</h2>

        <div className="faq-section__list" role="list">
          {faqData.map((faq, index) => (
            <div
              key={faq.id}
              className={`faq-section__item ${openIndex === index ? 'faq-section__item--open' : ''}`}
              role="listitem"
            >
              <button
                className="faq-section__question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span className="faq-section__question-text">{faq.question}</span>
                <span className="faq-section__question-icon">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>

              <div
                id={`faq-answer-${faq.id}`}
                className={`faq-section__answer ${openIndex === index ? 'faq-section__answer--open' : ''}`}
                role="region"
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;