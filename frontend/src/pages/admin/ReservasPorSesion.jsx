import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const ReservasPorSesion = () => {
  const { sesionId } = useParams();
  const navigate = useNavigate();
  
  const [sesion, setSesion] = useState(null);
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [sesionId]);

  const fetchData = async () => {
    try {
      const [sesionRes, reservasRes] = await Promise.all([
        api.get(`/sesiones/${sesionId}`),
        api.get(`/admin/sesiones/${sesionId}/reservas`)
      ]);
      
      setSesion(sesionRes.data);
      setReservas(reservasRes.data);
      
    } catch (err) {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = async (reservaId) => {
    if (!window.confirm('¿Estás seguro de cancelar esta reserva?')) {
      return;
    }

    try {
      await api.put(`/admin/reservas/${reservaId}/cancelar`);
      fetchData(); // Recargar
    } catch (err) {
      alert(err.response?.data?.error || 'Error al cancelar reserva');
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="text-aula-medium hover:text-aula-green mb-4"
        >
          ← Volver
        </button>
        <h1 className="text-3xl font-heading font-bold mb-2">
          Reservas de la Sesión
        </h1>
        {sesion && (
          <div className="text-aula-medium">
            <p className="font-semibold">
              {new Date(sesion.fecha_hora).toLocaleString('es-ES', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
            <p className="text-sm mt-1">
              {sesion.cupo_reservado}/{sesion.cupo_maximo} plazas ocupadas
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {reservas.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-aula-medium">No hay reservas para esta sesión</p>
        </div>
      ) : (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold">Participante</th>
                  <th className="text-left py-3 px-4 font-semibold">Email</th>
                  <th className="text-left py-3 px-4 font-semibold">Teléfono</th>
                  <th className="text-left py-3 px-4 font-semibold">Fecha Reserva</th>
                  <th className="text-left py-3 px-4 font-semibold">Estado</th>
                  <th className="text-left py-3 px-4 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reservas.map((reserva) => (
                  <tr key={reserva.id} className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      {reserva.participante?.nombre}
                    </td>
                    <td className="py-3 px-4 text-sm text-aula-medium">
                      {reserva.participante?.email}
                    </td>
                    <td className="py-3 px-4 text-sm text-aula-medium">
                      {reserva.participante?.telefono || '-'}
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