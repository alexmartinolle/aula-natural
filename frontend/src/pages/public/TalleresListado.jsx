import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const TalleresListado = () => {
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCursos();
  }, []);

  const fetchCursos = async () => {
    try {
      const response = await api.get('/cursos');
      setCursos(response.data);
    } catch (err) {
      setError('Error al cargar talleres');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-heading font-bold text-center mb-4">
        Nuestros Talleres
      </h1>
      <p className="text-center text-aula-medium mb-12 max-w-2xl mx-auto">
        Explora nuestros talleres de macrobiótica y encuentra el que mejor se adapte a ti
      </p>

      {error && (
        <div className="mb-8">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {cursos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-aula-medium text-lg">
            No hay talleres disponibles en este momento
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cursos.map((curso) => (
            <div key={curso.id} className="card hover:shadow-xl transition-shadow">
              <div className="mb-4 h-48 bg-gray-200 rounded-lg overflow-hidden">
                {curso.imagen_url ? (
                  <img 
                    src={curso.imagen_url} 
                    alt={curso.nombre}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl">
                    🌿
                  </div>
                )}
              </div>
              
              <h3 className="text-xl font-heading font-bold mb-2">
                {curso.nombre}
              </h3>
              
              <p className="text-aula-medium mb-4 line-clamp-3">
                {curso.descripcion}
              </p>
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-aula-medium">
                  ⏱️ {curso.duracion_minutos} minutos
                </span>
                <span className="text-lg font-bold text-aula-green">
                  €{curso.precio?.toFixed(2)}
                </span>
              </div>
              
              <Link 
                to={`/talleres/${curso.id}`}
                className="btn-primary w-full text-center block"
              >
                Ver Detalles y Reservar
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};