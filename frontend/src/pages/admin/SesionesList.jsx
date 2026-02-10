import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const SesionesList = () => {
  const { cursoId } = useParams();
  const navigate = useNavigate();
  
  const [curso, setCurso] = useState(null);
  const [sesiones, setSesiones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [cursoId]);

  const fetchData = async () => {
    try {
      const [cursoRes, sesionesRes] = await Promise.all([
        api.get(`/admin/cursos/${cursoId}`),
        api.get(`/cursos/${cursoId}/sesiones`)
      ]);
      
      setCurso(cursoRes.data);
      setSesiones(sesionesRes.data);
      
    } catch (err) {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (sesionId) => {
    if (!window.confirm('¿Estás seguro de eliminar esta sesión?')) {
      return;
    }

    try {
      await api.delete(`/admin/sesiones/${sesionId}`);
      fetchData(); // Recargar
    } catch (err) {
      alert(err.response?.data?.error || 'Error al eliminar sesión');
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="mb-8">
        <button
          onClick={() => navigate('/admin/cursos')}
          className="text-aula-medium hover:text-aula-green mb-4"
        >
          ← Volver a Cursos
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold">
              Sesiones de {curso?.nombre}
            </h1>
            <p className="text-aula-medium mt-1">
              Gestiona las fechas y horarios de este curso
            </p>
          </div>
          <Link
            to={`/admin/cursos/${cursoId}/sesiones/nueva`}
            className="btn-primary"
          >
            + Nueva Sesión
          </Link>
        </div>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {sesiones.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-aula-medium mb-4">No hay sesiones programadas</p>
          <Link
            to={`/admin/cursos/${cursoId}/sesiones/nueva`}
            className="btn-primary"
          >
            Crear Primera Sesión
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {sesiones.map((sesion) => (
            <div key={sesion.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-heading font-bold">
                      {new Date(sesion.fecha_hora).toLocaleString('es-ES', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      sesion.activo 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {sesion.activo ? 'Activa' : 'Inactiva'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm mb-2">
                    <span className="text-aula-medium">
                      📍 {sesion.ubicacion}
                    </span>
                    <span className={`font-semibold ${
                      sesion.cupo_reservado >= sesion.cupo_maximo 
                        ? 'text-aula-red'
                        : 'text-aula-green'
                    }`}>
                      {sesion.cupo_reservado}/{sesion.cupo_maximo} reservas
                    </span>
                  </div>
                  
                  {sesion.notas && (
                    <p className="text-sm text-aula-medium">
                      📝 {sesion.notas}
                    </p>
                  )}
                </div>

                <div className="flex gap-2 ml-4">
                  <Link
                    to={`/admin/sesiones/${sesion.id}/reservas`}
                    className="px-4 py-2 bg-aula-mint text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                  >
                    Ver Reservas ({sesion.cupo_reservado})
                  </Link>
                  <Link
                    to={`/admin/cursos/${cursoId}/sesiones/${sesion.id}/editar`}
                    className="px-4 py-2 bg-aula-orange text-white rounded-lg hover:bg-orange-600 transition-colors text-sm"
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => handleEliminar(sesion.id)}
                    className="px-4 py-2 bg-aula-red text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                  >
                    Eliminar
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