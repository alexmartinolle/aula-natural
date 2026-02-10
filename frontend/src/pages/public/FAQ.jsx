import { useState } from 'react';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      pregunta: '¿Qué es la macrobiótica?',
      respuesta: 'La macrobiótica es una filosofía de vida que busca el equilibrio a través de la alimentación natural, basada en cereales integrales, verduras de temporada, legumbres y alimentos locales. Se fundamenta en el principio del equilibrio yin-yang.'
    },
    {
      pregunta: '¿Necesito experiencia previa en cocina?',
      respuesta: 'No es necesaria ninguna experiencia previa. Nuestros talleres están diseñados tanto para principiantes como para personas con conocimientos previos. Adaptamos el contenido al nivel del grupo.'
    },
    {
      pregunta: '¿Qué debo traer al taller?',
      respuesta: 'Solo necesitas traer ganas de aprender. Nosotros proporcionamos todos los ingredientes, utensilios y material didáctico. Si lo deseas, puedes traer un delantal y recipientes para llevar sobras a casa.'
    },
    {
      pregunta: '¿Puedo cancelar mi reserva?',
      respuesta: 'Sí, puedes cancelar tu reserva utilizando el enlace que recibirás en el email de confirmación. Te recomendamos cancelar con al menos 48 horas de anticipación para que otros puedan ocupar tu plaza.'
    },
    {
      pregunta: '¿Los talleres son aptos para vegetarianos/veganos?',
      respuesta: 'Absolutamente. La macrobiótica es principalmente basada en plantas. La mayoría de nuestros talleres son completamente vegetarianos o veganos. Si tienes restricciones alimentarias específicas, indícalo en las notas al reservar.'
    },
    {
      pregunta: '¿Dónde se realizan los talleres?',
      respuesta: 'Nuestros talleres se realizan en Barcelona. La ubicación exacta se especifica en cada sesión y la recibirás en el email de confirmación de tu reserva.'
    },
    {
      pregunta: '¿Hay descuentos para grupos?',
      respuesta: 'Sí, ofrecemos descuentos para grupos de 4 o más personas. Contáctanos directamente para más información sobre tarifas grupales.'
    },
    {
      pregunta: '¿Entregan certificados?',
      respuesta: 'Para talleres individuales proporcionamos un certificado de asistencia. También ofrecemos programas completos con certificación oficial de macrobiótica.'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-heading font-bold text-center mb-4">
          Preguntas Frecuentes
        </h1>
        <p className="text-center text-aula-medium mb-12">
          Encuentra respuestas a las preguntas más comunes sobre nuestros talleres
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="card">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left flex items-center justify-between"
              >
                <h3 className="font-heading font-bold text-lg pr-4">
                  {faq.pregunta}
                </h3>
                <svg 
                  className={`w-6 h-6 transition-transform shrink-0 ${openIndex === index ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openIndex === index && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-aula-medium">
                    {faq.respuesta}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="card bg-aula-beige mt-12 text-center">
          <h3 className="font-heading font-bold text-xl mb-3">
            ¿No encuentras lo que buscas?
          </h3>
          <p className="text-aula-medium mb-4">
            Contáctanos directamente y estaremos encantados de ayudarte
          </p>
          <a 
            href="mailto:contacto@aulanatural.com"
            className="btn-primary inline-block"
          >
            Enviar Consulta
          </a>
        </div>
      </div>
    </div>
  );
};