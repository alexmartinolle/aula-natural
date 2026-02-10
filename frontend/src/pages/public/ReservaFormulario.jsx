import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';
import { SimuladorModal } from '../../components/common/SimuladorModal';

export const ReservaFormulario = () => {
  const { sesionId } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const [sesion, setSesion] = useState(null);
  const [curso, setCurso] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailData, setEmailData] = useState(null);

  useEffect(() => {
    fetchSesion();
  }, [sesionId]);

  const fetchSesion = async () => {
    try {
      const sesionRes = await api.get(`/sesiones/${sesionId}`);
      setSesion(sesionRes.data);
      
      // Obtener curso
      const cursoRes = await api.get(`/cursos/${sesionRes.data.curso_id}`);
      setCurso(cursoRes.data);
      
    } catch (err) {
      setError('Error al cargar información de la sesión');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    setError(null);

    try {
      const response = await api.post('/reservas', {
        sesion_id: parseInt(sesionId),
        participante: {
          nombre: data.nombre,
          email: data.email,
          telefono: data.telefono
        },
        notas_participante: data.notas
      });

      // Mostrar modal con email simulado
      if (response.data) {
        // Construir datos del email para mostrar
        setEmailData({
          destinatario: data.email,
          asunto: `✅ Reserva confirmada - ${response.data.curso.nombre}`,
          cuerpo: generarHTMLEmail(response.data),
          token: response.data.token
        });
        setShowEmailModal(true);
        
        // Esperar 2 segundos antes de navegar
        setTimeout(() => {
          navigate(`/reserva-confirmada/${response.data.reserva.id}`, {
            state: { reserva: response.data }
          });
        }, 2000);
      }
      
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear la reserva');
      setSubmitting(false);
    }
  };

  const generarHTMLEmail = (data) => {
    return `
      <h1>¡Reserva Confirmada!</h1>
      <p>Hola ${data.participante?.nombre || 'participante'},</p>
      <p>Tu reserva ha sido confirmada:</p>
      <ul>
        <li><strong>Taller:</strong> ${data.curso?.nombre}</li>
        <li><strong>Fecha:</strong> ${new Date(data.sesion?.fecha_hora).toLocaleString('es-ES')}</li>
        <li><strong>Ubicación:</strong> ${data.sesion?.ubicacion}</li>
      </ul>
      <p><a href="http://localhost:5173/cancel/${data.token}">Cancelar reserva</a></p>
    `;
  };

  if (loading) return <Loading />;
  if (!sesion || !curso) return <div className="container mx-auto px-4 py-12">Sesión no encontrada</div>;

  if (!sesion.disponible) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto card">
          <h2 className="text-2xl font-heading font-bold mb-4 text-aula-red">
            Sesión Completa
          </h2>
          <p className="text-aula-medium mb-6">
            Lo sentimos, esta sesión ya no tiene plazas disponibles.
          </p>
          <button 
            onClick={() => navigate(`/talleres/${curso.id}`)}
            className="btn-primary"
          >
            Ver Otras Fechas
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-heading font-bold mb-8 text-center">
          Completa tu Reserva
        </h1>

        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} onClose={() => setError(null)} />
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Resumen de la sesión */}
          <div className="card bg-aula-beige">
            <h3 className="text-xl font-heading font-bold mb-4">
              Resumen de la Sesión
            </h3>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-aula-medium">Taller</p>
                <p className="font-semibold">{curso.nombre}</p>
              </div>
              
              <div>
                <p className="text-sm text-aula-medium">Fecha y Hora</p>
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
              </div>
              
              <div>
                <p className="text-sm text-aula-medium">Ubicación</p>
                <p className="font-semibold">{sesion.ubicacion}</p>
              </div>
              
              <div>
                <p className="text-sm text-aula-medium">Duración</p>
                <p className="font-semibold">{curso.duracion_minutos} minutos</p>
              </div>
              
              <div>
                <p className="text-sm text-aula-medium">Plazas Disponibles</p>
                <p className="font-semibold text-aula-green">
                  {sesion.cupo_disponible} de {sesion.cupo_maximo}
                </p>
              </div>
              
              <div className="pt-4 border-t border-gray-300">
                <p className="text-sm text-aula-medium">Precio</p>
                <p className="text-2xl font-bold text-aula-green">
                  €{curso.precio?.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="card">
            <h3 className="text-xl font-heading font-bold mb-4">
              Tus Datos
            </h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  {...register('nombre', { required: 'El nombre es requerido' })}
                  className="input-field"
                  placeholder="Juan Pérez"
                />
                {errors.nombre && (
                  <p className="text-red-500 text-sm mt-1">{errors.nombre.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'El email es requerido',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Email inválido'
                    }
                  })}
                  className="input-field"
                  placeholder="juan@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  {...register('telefono')}
                  className="input-field"
                  placeholder="+34 600 000 000"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Notas o Preguntas (Opcional)
                </label>
                <textarea
                  {...register('notas')}
                  className="input-field"
                  rows="3"
                  placeholder="¿Tienes alguna restricción alimentaria o pregunta?"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full"
              >
                {submitting ? 'Procesando...' : 'Confirmar Reserva'}
              </button>

              <p className="text-xs text-aula-medium text-center">
                Recibirás un email de confirmación con los detalles de tu reserva
              </p>
            </form>
          </div>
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
};