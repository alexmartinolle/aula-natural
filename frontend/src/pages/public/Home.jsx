import { Link } from 'react-router-dom';
import { useState } from 'react';
import api from '../../services/api';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const Home = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await api.post('/newsletter', { email });
      setMessage(response.data.message);
      setEmail('');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al suscribirse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-r from-aula-beige to-aula-gray py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-heading font-bold text-aula-dark mb-6">
            Bienvenido a Aula Natural
          </h1>
          <p className="text-xl text-aula-medium mb-8 max-w-2xl mx-auto">
            Descubre el equilibrio y bienestar a través de la macrobiótica. 
            Aprende a nutrir tu cuerpo y mente de forma natural.
          </p>
          <Link to="/talleres" className="btn-primary text-lg">
            Explorar Talleres
          </Link>
        </div>
      </section>

      {/* Destacados */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">
            ¿Por qué Aula Natural?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-xl font-heading font-bold mb-3">
                Alimentación Consciente
              </h3>
              <p className="text-aula-medium">
                Aprende a elegir alimentos que nutren tu cuerpo y equilibran tu energía.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-5xl mb-4">👨‍🍳</div>
              <h3 className="text-xl font-heading font-bold mb-3">
                Talleres Prácticos
              </h3>
              <p className="text-aula-medium">
                Clases hands-on donde cocinarás y aprenderás técnicas macrobióticas.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-5xl mb-4">💚</div>
              <h3 className="text-xl font-heading font-bold mb-3">
                Bienestar Integral
              </h3>
              <p className="text-aula-medium">
                Equilibra cuerpo, mente y espíritu a través de la alimentación natural.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Qué es la Macrobiótica? */}
      <section className="py-16 bg-aula-beige/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-12 text-aula-green">
            ¿Qué es la Macrobiótica?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h3 className="text-2xl font-heading font-bold mb-6 text-aula-dark">
                Más que una dieta, un estilo de vida
              </h3>
              <p className="text-aula-medium mb-4 leading-relaxed">
                La macrobiótica es una filosofía de vida que busca el equilibrio perfecto entre 
                cuerpo, mente y entorno a través de una alimentación consciente y natural. 
                Se basa en principios orientales milenarios adaptados a la vida moderna.
              </p>
              <p className="text-aula-medium mb-6 leading-relaxed">
                Su nombre proviene del griego "macro" (grande) y "bios" (vida), 
                significando "gran vida" o "forma de vida larga y saludable".
              </p>
              <div className="bg-white p-6 rounded-lg border-l-4 border-aula-green">
                <p className="text-aula-dark italic">
                  "La macrobiótica no es solo sobre qué comer, sino sobre cómo vivir en armonía 
                  con la naturaleza y con nosotros mismos."
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="text-6xl mb-6">⚖️</div>
                <h4 className="text-xl font-heading font-bold mb-4 text-aula-green">
                  Principio Yin-Yang
                </h4>
                <p className="text-aula-medium mb-4">
                  Cada alimento tiene energía expansiva (yin) o contractiva (yang). 
                  El equilibrio perfecto entre ambas fuerzas es la clave de la salud.
                </p>
                <div className="flex justify-center space-x-8 text-3xl">
                  <div className="text-center">
                    <span>🌙</span>
                    <p className="text-sm text-aula-medium mt-2">Yin</p>
                  </div>
                  <div className="text-center">
                    <span>☀️</span>
                    <p className="text-sm text-aula-medium mt-2">Yang</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Beneficios Principales */}
          <div className="mt-16">
            <h3 className="text-2xl font-heading font-bold text-center mb-8 text-aula-dark">
              Beneficios Comprobados
            </h3>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">💪</div>
                <h4 className="font-bold mb-3 text-aula-green">Energía Vital</h4>
                <p className="text-aula-medium text-sm">
                  Aumenta tu vitalidad y resistencia naturalmente
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🧠</div>
                <h4 className="font-bold mb-3 text-aula-green">Claridad Mental</h4>
                <p className="text-aula-medium text-sm">
                  Mejora la concentración y equilibrio emocional
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🌿</div>
                <h4 className="font-bold mb-3 text-aula-green">Salud Digestiva</h4>
                <p className="text-aula-medium text-sm">
                  Fortalece tu sistema digestivo y microbiota
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🌍</div>
                <h4 className="font-bold mb-3 text-aula-green">Sostenibilidad</h4>
                <p className="text-aula-medium text-sm">
                  Respeta el planeta y apoya a productores locales
                </p>
              </div>
            </div>
          </div>
          
          {/* Llamada a la acción */}
          <div className="text-center mt-12">
            <div className="bg-aula-green text-white p-8 rounded-2xl max-w-2xl mx-auto">
              <h3 className="text-2xl font-heading font-bold mb-4">
                ¿Listo para transformar tu vida?
              </h3>
              <p className="mb-6">
                Únete a nuestros talleres y descubre el poder de la alimentación consciente
              </p>
              <div className="flex gap-4 justify-center">
                <Link to="/talleres" className="btn-secondary">
                  Ver Talleres
                </Link>
                <Link to="/sobre-nosotros" className="btn-primary bg-white text-aula-green hover:bg-aula-beige">
                  Saber Más
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-50 py-20 relative overflow-hidden">
        {/* Elementos decorativos */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-aula-green/5 rounded-full -translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-aula-green/5 rounded-full translate-x-24 translate-y-24"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-aula-green rounded-full mb-6">
                <span className="text-4xl text-white">📧</span>
              </div>
              <h2 className="text-4xl font-heading font-bold text-aula-dark mb-6">
                Transforma tu Vida, Un Email a la Vez
              </h2>
              <p className="text-xl text-aula-medium mb-8 max-w-2xl mx-auto leading-relaxed">
                Recibe <span className="font-bold text-aula-green">recetas exclusivas</span>, 
                <span className="font-bold text-aula-green"> consejos prácticos</span> y 
                <span className="font-bold text-aula-green"> ofertas especiales</span> directamente en tu inbox
              </p>
            </div>
            
            {/* Formulario mejorado */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto border border-gray-100">
              {message && (
                <div className="bg-aula-green text-white px-4 py-3 rounded-lg mb-6 text-center">
                  ✅ {message}
                </div>
              )}
              
              {error && (
                <div className="mb-6">
                  <ErrorMessage message={error} onClose={() => setError(null)} />
                </div>
              )}
              
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="✉️ Tu mejor correo electrónico"
                    required
                    className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-4 focus:ring-aula-green/20 focus:border-aula-green text-aula-dark text-lg placeholder:text-gray-400"
                  />
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="bg-aula-green text-white px-8 py-4 rounded-lg hover:bg-aula-orange transition-all duration-300 font-bold text-lg whitespace-nowrap shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Suscribiendo...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        🚀 Suscribirme Gratis
                      </span>
                    )}
                  </button>
                </div>
              </form>
              
              {/* Garantía y confianza */}
              <div className="mt-6 text-center">
                <div className="flex items-center justify-center space-x-6 text-gray-600 text-sm">
                  <div className="flex items-center">
                    <span className="mr-2">🔒</span>
                    <span>100% Seguro</span>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2">🚫</span>
                    <span>Spam Cero</span>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2">✓</span>
                    <span>Baja Fácil</span>
                  </div>
                </div>
                <p className="text-gray-500 text-xs mt-3">
                  🎁 Regalo especial de bienvenida al confirmar tu suscripción
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};