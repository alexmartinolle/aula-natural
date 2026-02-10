import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';
import { SimuladorModal } from '../../components/common/SimuladorModal';

export const Cancelacion = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  
  const [reserva, setReserva] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [error, setError] = useState(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailData, setEmailData] = useState(null);

  useEffect(() => {
    validarToken();
  }, [token]);

  const validarToken = async () => {
    try {
      const response = await api.get(`/reservas/validate-token/${token}`);
      setReserva(response.data.reserva);
    } catch (err) {
      setError(err.response?.data?.error || 'Token inválido o expirado');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = async () => {
    if (!window.confirm('¿Estás seguro de que deseas cancelar tu reserva?')) {
      return;
    }

    setCancelling(true);
    setError(null);

    try {
      const response = await api.delete(`/reservas/cancel/${token}`);
      
      // Mostrar modal con email de cancelación
      setEmailData({
        destinatario: reserva.participante || 'participante@example.com',
        asunto: '❌ Reserva cancelada',
        cuerpo: generarHTMLCancelacion(),
        token: null
      });
      setShowEmailModal(true);
      
      setCancelled(true);
      
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cancelar la reserva');
    } finally {
      setCancelling(false);
    }
  };

  const generarHTMLCancelacion = () => {
    return `
      <h1>Reserva Cancelada</h1>
      <p>Tu reserva ha sido cancelada exitosamente:</p>
      <ul>
        <li><strong>Taller:</strong> ${reserva?.curso}</li>
        <li><strong>Fecha:</strong> ${new Date(reserva?.fecha_hora).toLocaleString('es-ES')}</li>
      </ul>
      <p>Lamentamos que no puedas asistir. Te invitamos a explorar nuestros otros talleres.</p>
    `;
  };

  if (loading) return <Loading />;

  if (error && !reserva) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto card">
          <div className="text-center">
            <div className="text-6xl mb-4">❌</div>
            <h2 className="text-2xl font-heading font-bold mb-4 text-aula-red">
              Token Inválido
            </h2>
            <p className="text-aula-medium mb-6">
              {error}
            </p>
            <button 
              onClick={() => navigate('/talleres')}
              className="btn-primary"
            >
              Ver Talleres Disponibles
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cancelled) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="card bg-red-50 border-2 border-aula-red text-center">
            <div className="text-6xl mb-4">✓</div>
            <h1 className="text-3xl font-heading font-bold text-aula-red mb-4">
              Reserva Cancelada
            </h1>
            <p className="text-lg text-aula-medium mb-6">
              Tu reserva ha sido cancelada exitosamente. Hemos enviado un email de confirmación.
            </p>
          </div>

          <div className="card mt-6">
            <h3 className="font-bold mb-3">¿Qué ha pasado?</h3>
            <ul className="list-disc list-inside text-sm text-aula-medium space-y-2">
              <li>Tu reserva ha sido cancelada</li>
              <li>La plaza ha sido liberada para otros participantes</li>
              <li>Recibirás un email de confirmación de cancelación</li>
            </ul>
          </div>

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => navigate('/')}
              className="btn-secondary flex-1"
            >
              Volver al Inicio
            </button>
            <button
              onClick={() => navigate('/talleres')}
              className="btn-primary flex-1"
            >
              Explorar Otros Talleres
            </button>
          </div>
        </div>

        {showEmailModal && (
          <SimuladorModal
            tipo="email"
            datos={emailData}
            onClose={() => setShowEmailModal(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-heading font-bold mb-8 text-center">
          Cancelar Reserva
        </h1>

        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} onClose={() => setError(null)} />
          </div>
        )}

        <div className="card">
          <h2 className="text-xl font-heading font-bold mb-6">
            Detalles de la Reserva
          </h2>
          
          <div className="space-y-4 mb-6">
            <div>
              <p className="text-sm text-aula-medium">Taller</p>
              <p className="font-semibold text-lg">{reserva?.curso}</p>
            </div>
            
            <div>
              <p className="text-sm text-aula-medium">Fecha y Hora</p>
              <p className="font-semibold">
                {new Date(reserva?.fecha_hora).toLocaleString('es-ES', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
            
            <div>
              <p className="text-sm text-aula-medium">Participante</p>
              <p className="font-semibold">{reserva?.participante}</p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <h3 className="font-bold mb-2">⚠️ Antes de cancelar</h3>
            <p className="text-sm text-aula-medium">
              Al cancelar tu reserva, la plaza quedará disponible para otros participantes. 
              Esta acción no se puede deshacer.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate('/talleres')}
              className="btn-secondary flex-1"
            >
              Mantener Reserva
            </button>
            <button
              onClick={handleCancelar}
              disabled={cancelling}
              className="btn-danger flex-1"
            >
              {cancelling ? 'Cancelando...' : 'Confirmar Cancelación'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};