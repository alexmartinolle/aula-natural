import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const EmailLogs = () => {
  const [logs, setLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState('');

  useEffect(() => {
    fetchLogs();
  }, [filtroTipo]);

  const fetchLogs = async () => {
    try {
      const params = filtroTipo ? { tipo: filtroTipo } : {};
      const response = await api.get('/admin/email-logs', { params });
      setLogs(response.data);
    } catch (err) {
      setError('Error al cargar logs de emails');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold mb-2">
          📧 Logs de Emails Simulados
        </h1>
        <p className="text-aula-medium">
          Todos los emails enviados durante el desarrollo local
        </p>
      </div>

      {/* Filtro por tipo */}
      <div className="card mb-6">
        <label className="block text-sm font-semibold mb-2">
          Filtrar por Tipo
        </label>
        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value)}
          className="input-field max-w-xs"
        >
          <option value="">Todos los tipos</option>
          <option value="confirmacion_reserva">Confirmación de Reserva</option>
          <option value="confirmacion_cancelacion">Confirmación de Cancelación</option>
          <option value="newsletter_bienvenida">Bienvenida Newsletter</option>
        </select>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {logs.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-aula-medium">No hay emails simulados registrados</p>
          <p className="text-sm text-aula-medium mt-2">
            Los emails se registran cuando se realizan reservas, cancelaciones o suscripciones al newsletter
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {logs.map((log) => (
            <div key={log.id} className="card hover:shadow-lg transition-shadow cursor-pointer"
                 onClick={() => setSelectedLog(log)}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">📧</span>
                    <div>
                      <p className="font-semibold">{log.asunto}</p>
                      <p className="text-sm text-aula-medium">
                        Para: {log.destinatario}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-aula-medium">
                    <span className="px-2 py-1 bg-aula-beige rounded">
                      {log.tipo}
                    </span>
                    <span>
                      {new Date(log.enviado_en).toLocaleString('es-ES')}
                    </span>
                  </div>
                </div>
                <button className="text-aula-green hover:text-green-700">
                  Ver →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de Detalle */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-3xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-heading font-bold">
                Detalle del Email
              </h3>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm text-aula-medium">Para</p>
                <p className="font-semibold">{selectedLog.destinatario}</p>
              </div>
              <div>
                <p className="text-sm text-aula-medium">Asunto</p>
                <p className="font-semibold">{selectedLog.asunto}</p>
              </div>
              <div>
                <p className="text-sm text-aula-medium">Tipo</p>
                <p className="font-semibold">{selectedLog.tipo}</p>
              </div>
              <div>
                <p className="text-sm text-aula-medium">Enviado</p>
                <p className="font-semibold">
                  {new Date(selectedLog.enviado_en).toLocaleString('es-ES')}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-aula-medium mb-2">Contenido</p>
              <div 
                className="bg-gray-50 p-4 rounded-lg prose max-w-none"
                dangerouslySetInnerHTML={{ __html: selectedLog.cuerpo }}
              />
            </div>

            <button
              onClick={() => setSelectedLog(null)}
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