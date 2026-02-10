import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const ParticipantesList = () => {
  const [participantes, setParticipantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedParticipante, setSelectedParticipante] = useState(null);

  useEffect(() => {
    fetchParticipantes();
  }, []);

  const fetchParticipantes = async () => {
    try {
      const response = await api.get('/admin/participantes');
      setParticipantes(response.data);
    } catch (err) {
      setError('Error al cargar participantes');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold">Participantes</h1>
        <p className="text-aula-medium mt-1">
          Listado de todos los participantes registrados
        </p>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {participantes.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-aula-medium">No hay participantes registrados</p>
        </div>
      ) : (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold">Nombre</th>
                  <th className="text-left py-3 px-4 font-semibold">Email</th>
                  <th className="text-left py-3 px-4 font-semibold">Teléfono</th>
                  <th className="text-left py-3 px-4 font-semibold">Reservas</th>
                  <th className="text-left py-3 px-4 font-semibold">Fecha Registro</th>
                  <th className="text-left py-3 px-4 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {participantes.map((participante) => (
                  <tr key={participante.id} className="border-b border-gray-100">
                    <td className="py-3 px-4 font-semibold">
                      {participante.nombre}
                    </td>
                    <td className="py-3 px-4 text-sm text-aula-medium">
                      {participante.email}
                    </td>
                    <td className="py-3 px-4 text-sm text-aula-medium">
                      {participante.telefono || '-'}
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm">
                        {participante.reservas?.filter(r => r.estado === 'confirmada').length || 0} activas
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-aula-medium">
                      {new Date(participante.created_at).toLocaleDateString('es-ES')}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => setSelectedParticipante(participante)}
                        className="text-sm text-aula-green hover:underline"
                      >
                        Ver Detalles
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal de Detalles */}
      {selectedParticipante && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-heading font-bold">
                Detalles del Participante
              </h3>
              <button
                onClick={() => setSelectedParticipante(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm text-aula-medium">Nombre</p>
                <p className="font-semibold">{selectedParticipante.nombre}</p>
              </div>
              <div>
                <p className="text-sm text-aula-medium">Email</p>
                <p className="font-semibold">{selectedParticipante.email}</p>
              </div>
              <div>
                <p className="text-sm text-aula-medium">Teléfono</p>
                <p className="font-semibold">{selectedParticipante.telefono || 'No proporcionado'}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Historial de Reservas</h4>
              {selectedParticipante.reservas?.length === 0 ? (
                <p className="text-aula-medium text-sm">No tiene reservas</p>
              ) : (
                <div className="space-y-2">
                  {selectedParticipante.reservas?.map((reserva) => (
                    <div key={reserva.id} className="bg-aula-beige p-3 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-sm">
                            {reserva.sesion?.curso?.nombre}
                          </p>
                          <p className="text-xs text-aula-medium">
                            {new Date(reserva.sesion?.fecha_hora).toLocaleDateString('es-ES')}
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
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedParticipante(null)}
              className="btn-primary w-full mt-6"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};