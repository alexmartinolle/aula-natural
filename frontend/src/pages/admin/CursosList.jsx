import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const CursosList = () => {
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCursos();
  }, []);

  const fetchCursos = async () => {
    try {
      const response = await api.get('/admin/cursos');
      setCursos(response.data);
    } catch (err) {
      setError('Error al cargar cursos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActivo = async (id, activo) => {
    try {
      await api.put(`/admin/cursos/${id}`, { activo: !activo });
      fetchCursos(); // Recargar lista
    } catch (err) {
      alert('Error al actualizar curso');
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-heading font-bold">Gestión de Cursos</h1>
        <Link to="/admin/cursos/nuevo" className="btn-primary">
          + Nuevo Curso
        </Link>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {cursos.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-aula-medium mb-4">No hay cursos creados</p>
          <Link to="/admin/cursos/nuevo" className="btn-primary">
            Crear Primer Curso
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cursos.map((curso) => (
            <div key={curso.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-heading font-bold">
                      {curso.nombre}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      curso.activo 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {curso.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                  
                  <p className="text-aula-medium mb-3 line-clamp-2">
                    {curso.descripcion}
                  </p>
                  
                  <div className="flex items-center gap-6 text-sm">
                    <span className="text-aula-medium">
                      ⏱️ {curso.duracion_minutos} min
                    </span>
                    <span className="text-aula-medium">
                      💰 €{curso.precio?.toFixed(2)}
                    </span>
                    <span className="text-aula-medium">
                      📅 {curso.sesiones?.length || 0} sesiones
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 ml-4">
                  <Link
                    to={`/admin/cursos/${curso.id}/editar`}
                    className="px-4 py-2 bg-aula-orange text-white rounded-lg hover:bg-orange-600 transition-colors text-sm"
                  >
                    Editar
                  </Link>
                  <Link
                    to={`/admin/cursos/${curso.id}/sesiones`}
                    className="px-4 py-2 bg-aula-mint text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                  >
                    Sesiones
                  </Link>
                  <button
                    onClick={() => handleToggleActivo(curso.id, curso.activo)}
                    className={`px-4 py-2 rounded-lg transition-colors text-sm ${
                      curso.activo
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        : 'bg-aula-green text-white hover:bg-green-600'
                    }`}
                  >
                    {curso.activo ? 'Desactivar' : 'Activar'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};