import { useLocation, useNavigate } from 'react-router-dom';

export const ReservaConfirmacion = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reserva = location.state?.reserva;

  if (!reserva) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto card text-center">
          <h2 className="text-2xl font-heading font-bold mb-4">
            Reserva no encontrada
          </h2>
          <button 
            onClick={() => navigate('/talleres')}
            className="btn-primary"
          >
            Ver Talleres
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Mensaje de éxito */}
        <div className="card bg-green-50 border-2 border-aula-green mb-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-heading font-bold text-aula-green mb-4">
            ¡Reserva Confirmada!
          </h1>
          <p className="text-lg text-aula-medium">
            Hemos enviado un email de confirmación a <strong>{reserva.participante?.email}</strong>
          </p>
        </div>

        {/* Detalles de la reserva */}
        <div className="card">
          <h2 className="text-2xl font-heading font-bold mb-6">
            Detalles de tu Reserva
          </h2>
          
          <div className="space-y-4">
            <div className="pb-4 border-b">
              <p className="text-sm text-aula-medium">Taller</p>
              <p className="text-xl font-semibold">{reserva.curso?.nombre}</p>
            </div>
            
            <div className="pb-4 border-b">
              <p className="text-sm text-aula-medium">Fecha y Hora</p>
              <p className="font-semibold">
                {new Date(reserva.sesion?.fecha_hora).toLocaleString('es-ES', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
            
            <div className="pb-4 border-b">
              <p className="text-sm text-aula-medium">Ubicación</p>
              <p className="font-semibold">{reserva.sesion?.ubicacion}</p>
            </div>
            
            <div className="pb-4 border-b">
              <p className="text-sm text-aula-medium">Participante</p>
              <p className="font-semibold">{reserva.participante?.nombre}</p>
            </div>
            
            <div className="pb-4 border-b">
              <p className="text-sm text-aula-medium">ID de Reserva</p>
              <p className="font-mono text-sm">{reserva.reserva?.id}</p>
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="card bg-yellow-50 border border-yellow-200 mt-6">
          <h3 className="font-bold mb-3">📧 Email de Confirmación Enviado</h3>
          <p className="text-sm text-aula-medium mb-3">
            Hemos enviado un email a <strong>{reserva.participante?.email}</strong> con:
          </p>
          <ul className="list-disc list-inside text-sm text-aula-medium space-y-1">
            <li>Confirmación de tu reserva</li>
            <li>Detalles de la sesión</li>
            <li>Enlace para cancelar si es necesario</li>
          </ul>
          <p className="text-xs text-aula-medium mt-3 italic">
            💡 En entorno local, verifica la consola del backend o el archivo logs/emails.log
          </p>
        </div>

        {/* Enlace de cancelación (simulado) */}
        <div className="card bg-red-50 border border-red-200 mt-6">
          <h3 className="font-bold mb-3 text-aula-red">
            ¿Necesitas cancelar?
          </h3>
          <p className="text-sm text-aula-medium mb-3">
            Si necesitas cancelar tu reserva, usa el enlace que hemos enviado a tu email o accede directamente:
          </p>
          <div className="bg-white p-3 rounded border border-red-200">
            <code className="text-xs break-all">
              http://localhost:5173/cancel/{reserva.token}
            </code>
          </div>
          <button
            onClick={() => navigate(`/cancel/${reserva.token}`)}
            className="mt-4 text-sm text-aula-red hover:underline"
          >
            → Ir a página de cancelación
          </button>
        </div>

        {/* Botones de navegación */}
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
            Ver Más Talleres
          </button>
        </div>
      </div>
    </div>
  );
};