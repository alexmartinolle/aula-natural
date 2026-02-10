import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import esLocale from '@fullcalendar/core/locales/es';

export const TallerDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [curso, setCurso] = useState(null);
  const [sesiones, setSesiones] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCursoYSesiones();
  }, [id]);

  const fetchCursoYSesiones = async () => {
    try {
      const [cursoRes, sesionesRes] = await Promise.all([
        api.get(`/cursos/${id}`),
        api.get(`/cursos/${id}/sesiones`)
      ]);
      
      setCurso(cursoRes.data);
      setSesiones(sesionesRes.data);
      
      // Convertir sesiones a eventos de calendario
      const eventosCalendario = sesionesRes.data.map(sesion => {
        const reservadas = sesion.cupo_maximo - sesion.cupo_disponible;
        const disponibilidad = sesion.disponible 
          ? `${sesion.cupo_disponible}/${sesion.cupo_maximo} plazas` 
          : 'Completo';
        
        return {
          id: sesion.id,
          title: `${disponibilidad} (${reservadas} reservadas)`,
          start: sesion.fecha_hora,
          backgroundColor: sesion.disponible ? '#4CAF50' : '#E57373',
          borderColor: sesion.disponible ? '#4CAF50' : '#E57373',
          textColor: 'white',
          extendedProps: { 
            sesion,
            reservadas,
            disponibles: sesion.cupo_disponible,
            total: sesion.cupo_maximo
          }
        };
      });
      
      setEventos(eventosCalendario);
      
    } catch (err) {
      setError('Error al cargar información del taller');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEventClick = (info) => {
    const sesion = info.event.extendedProps.sesion;
    const reservadas = info.event.extendedProps.reservadas;
    const disponibles = info.event.extendedProps.disponibles;
    const total = info.event.extendedProps.total;
    
    if (!sesion.disponible) {
      alert(`❌ Sesión Completa\n\n📅 ${new Date(sesion.fecha_hora).toLocaleString('es-ES')}\n📍 ${sesion.ubicacion}\n\n👥 ${reservadas}/${total} plazas reservadas\n\nEsta sesión ya no tiene plazas disponibles.`);
      return;
    }
    
    const confirmMessage = `✅ Sesión Disponible\n\n📅 ${new Date(sesion.fecha_hora).toLocaleString('es-ES')}\n📍 ${sesion.ubicacion}\n\n👥 ${reservadas}/${total} plazas reservadas\n🎯 ${disponibles} plazas disponibles\n\n¿Deseas reservar esta sesión?`;
    
    if (window.confirm(confirmMessage)) {
      navigate(`/reservar/${sesion.id}`);
    }
  };

  if (loading) return <Loading />;
  if (!curso) return <div className="container mx-auto px-4 py-12">Taller no encontrado</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      {error && (
        <div className="mb-8">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      {/* Información del taller */}
      <div className="mb-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="h-64 bg-gray-200 rounded-lg overflow-hidden mb-6">
              {curso.imagen_url ? (
                <img 
                  src={curso.imagen_url} 
                  alt={curso.nombre}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-9xl">
                  🌿
                </div>
              )}
            </div>
          </div>
          
          <div>
            <h1 className="text-4xl font-heading font-bold mb-4">
              {curso.nombre}
            </h1>
            
            <p className="text-aula-medium mb-6 text-lg">
              {curso.descripcion}
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center">
                <span className="text-aula-medium mr-2">⏱️</span>
                <span><strong>Duración:</strong> {curso.duracion_minutos} minutos</span>
              </div>
              <div className="flex items-center">
                <span className="text-aula-medium mr-2">💰</span>
                <span><strong>Precio:</strong> €{curso.precio?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendario */}
      <div className="card">
        <h2 className="text-2xl font-heading font-bold mb-6">
          Selecciona una fecha
        </h2>
        
        <div className="mb-4 flex gap-6 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-aula-green rounded mr-2"></div>
            <span>Disponible (ver reservas)</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-aula-red rounded mr-2"></div>
            <span>Completo</span>
          </div>
        </div>
        
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin]}
          initialView="dayGridMonth"
          locale={esLocale}
          events={eventos}
          eventClick={handleEventClick}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek'
          }}
          height="auto"
          eventDisplay="block"
          displayEventTime={true}
          eventTimeFormat={{
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }}
        />
        
        <p className="text-sm text-aula-medium mt-4">
          💡 Haz clic en una fecha para ver detalles y reservar (si hay plazas disponibles)
        </p>
      </div>
    </div>
  );
};