import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setData(response.data);
    } catch (err) {
      setError('Error al cargar el dashboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-heading font-bold">Dashboard</h1>
        <Link to="/admin/cursos/nuevo" className="btn-primary">
          + Nuevo Curso
        </Link>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-aula-green to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80 mb-1">Cursos Activos</p>
              <p className="text-4xl font-bold">{data?.stats?.cursosActivos || 0}</p>
            </div>
            <div className="text-5xl opacity-50">📚</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-aula-orange to-orange-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80 mb-1">Total Participantes</p>
              <p className="text-4xl font-bold">{data?.stats?.totalParticipantes || 0}</p>
            </div>
            <div className="text-5xl opacity-50">👥</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-aula-mint to-green-500 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80 mb-1">Reservas Confirmadas</p>
              <p className="text-4xl font-bold">{data?.stats?.reservasConfirmadas || 0}</p>
            </div>
            <div className="text-5xl opacity-50">🎫</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Próximas Sesiones */}
        <div className="card">
          <h2 className="text-xl font-heading font-bold mb-4">
            📅 Próximas Sesiones
          </h2>
          
          {data?.proximasSesiones?.length === 0 ? (
            <p className="text-aula-medium">No hay sesiones programadas</p>
          ) : (
            <div className="space-y-3">
              {data?.proximasSesiones?.slice(0, 5).map((sesion) => (
                <div 
                  key={sesion.id}
                  className="p-3 bg-aula-beige rounded-lg"
                >
                  <p className="font-semibold">{sesion.curso?.nombre}</p>
                  <p className="text-sm text-aula-medium">
                    {new Date(sesion.fecha_hora).toLocaleString('es-ES', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                  <p className="text-sm">
                    <span className={sesion.cupo_reservado >= sesion.cupo_maximo ? 'text-aula-red' : 'text-aula-green'}>
                      {sesion.cupo_reservado}/{sesion.cupo_maximo} plazas
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reservas Recientes */}
        <div className="card">
          <h2 className="text-xl font-heading font-bold mb-4">
            🎫 Reservas Recientes
          </h2>
          
          {data?.reservasRecientes?.length === 0 ? (
            <p className="text-aula-medium">No hay reservas recientes</p>
          ) : (
            <div className="space-y-3">
              {data?.reservasRecientes?.slice(0, 5).map((reserva) => (
                <div 
                  key={reserva.id}
                  className="p-3 bg-aula-beige rounded-lg"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{reserva.participante?.nombre}</p>
                      <p className="text-sm text-aula-medium">
                        {reserva.sesion?.curso?.nombre}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      reserva.estado === 'confirmada' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {reserva.estado}
                    </span>
                  </div>
                  <p className="text-xs text-aula-medium mt-1">
                    {new Date(reserva.fecha_reserva).toLocaleString('es-ES')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};