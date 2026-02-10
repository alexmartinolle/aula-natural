import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const ReservasList = () => {
  const [reservas, setReservas] = useState([]);
  const [filtro, setFiltro] = useState('todas'); // todas, confirmadas, canceladas
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReservas();
  }, []);

  const fetchReservas = async () => {
    try {
      const response = await api.get('/admin/reservas');
      setReservas(response.data);
    } catch (err) {
      setError('Error al cargar reservas');
    } finally {
      setLoading(false);
    }
  };

  const reservasFiltradas = reservas.filter(reserva => {
    if (filtro === 'confirmadas') return reserva.estado === 'confirmada';
    if (filtro === 'canceladas') return reserva.estado === 'cancelada';
    return true;
  });

  const handleCancelar = async (reservaId) => {
    if (!window.confirm('¿Estás seguro de cancelar esta reserva?')) {
      return;
    }

    try {
      await api.put(`/admin/reservas/${reservaId}/cancelar`);
      fetchReservas();
    } catch (err) {
      alert(err.response?.data?.error || 'Error al cancelar reserva');
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold mb-4">
          Todas las Reservas
        </h1>

        {/* Filtros */}
        <div className="flex gap-3">
          <button
            onClick={() => setFiltro('todas')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filtro === 'todas'
                ? 'bg-aula-green text-white'
                : 'bg-gray-200 text-aula-dark hover:bg-gray-300'
            }`}
          >
            Todas ({reservas.length})
          </button>
          <button
            onClick={() => setFiltro('confirmadas')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filtro === 'confirmadas'
                ? 'bg-aula-green text-white'
                : 'bg-gray-200 text-aula-dark hover:bg-gray-300'
            }`}
          >
            Confirmadas ({reservas.filter(r => r.estado === 'confirmada').length})
          </button>
          <button
            onClick={() => setFiltro('canceladas')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filtro === 'canceladas'
                ? 'bg-aula-green text-white'
                : 'bg-gray-200 text-aula-dark hover:bg-gray-300'
            }`}
          >
            Canceladas ({reservas.filter(r => r.estado === 'cancelada').length})
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {reservasFiltradas.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-aula-medium">No hay reservas {filtro !== 'todas' && filtro}</p>
        </div>
      ) : (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold">ID</th>
                  <th className="text-left py-3 px-4 font-semibold">Participante</th>
                  <th className="text-left py-3 px-4 font-semibold">Curso</th>
                  <th className="text-left py-3 px-4 font-semibold">Fecha Sesión</th>
                  <th className="text-left py-3 px-4 font-semibold">Fecha Reserva</th>
                  <th className="text-left py-3 px-4 font-semibold">Estado</th>
                  <th className="text-left py-3 px-4 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reservasFiltradas.map((reserva) => (
                  <tr key={reserva.id} className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm font-mono">
                      #{reserva.id}
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-semibold">{reserva.participante?.nombre}</p>
                        <p className="text-xs text-aula-medium">{reserva.participante?.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {reserva.sesion?.curso?.nombre}
                    </td>
                    <td className="py-3 px-4 text-sm text-aula-medium">
                      {new Date(reserva.sesion?.fecha_hora).toLocaleDateString('es-ES')}
                    </td>
                    <td className="py-3 px-4 text-sm text-aula-medium">
                      {new Date(reserva.fecha_reserva).toLocaleDateString('es-ES')}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded ${
                        reserva.estado === 'confirmada'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {reserva.estado}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {reserva.estado === 'confirmada' && (
                        <button
                          onClick={() => handleCancelar(reserva.id)}
                          className="text-sm text-aula-red hover:underline"
                        >
                          Cancelar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};