import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const SesionForm = () => {
  const { cursoId, sesionId } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(sesionId);
  
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const [curso, setCurso] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [cursoId, sesionId]);

  const fetchData = async () => {
    try {
      // Cargar curso
      const cursoRes = await api.get(`/admin/cursos/${cursoId}`);
      setCurso(cursoRes.data);
      
      // Si es edición, cargar sesión
      if (isEditing) {
        const sesionRes = await api.get(`/admin/sesiones/${sesionId}`);
        const sesion = sesionRes.data;
        
        // Convertir fecha para input datetime-local
        const fecha = new Date(sesion.fecha_hora);
        const fechaLocal = new Date(fecha.getTime() - fecha.getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16);
        
        setValue('fecha_hora', fechaLocal);
        setValue('cupo_maximo', sesion.cupo_maximo);
        setValue('ubicacion', sesion.ubicacion);
        setValue('notas', sesion.notas);
        setValue('activo', sesion.activo);
      } else {
        // Valores por defecto para nueva sesión
        setValue('activo', true);
        setValue('ubicacion', 'Calle Ejemplo 123, Barcelona');
      }
      
    } catch (err) {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        ...data,
        curso_id: parseInt(cursoId)
      };

      if (isEditing) {
        await api.put(`/admin/sesiones/${sesionId}`, payload);
      } else {
        await api.post('/admin/sesiones', payload);
      }
      
      navigate(`/admin/cursos/${cursoId}/sesiones`);
      
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar la sesión');
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="mb-8">
        <button
          onClick={() => cursoId ? navigate(`/admin/cursos/${cursoId}/sesiones`) : navigate('/admin/cursos')}
          className="text-aula-medium hover:text-aula-green mb-4"
        >
          ← Volver a Sesiones
        </button>
        <h1 className="text-3xl font-heading font-bold">
          {isEditing ? 'Editar Sesión' : 'Nueva Sesión'}
        </h1>
        <p className="text-aula-medium mt-1">
          Curso: {curso?.nombre}
        </p>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onClose={() => setError(null)} />
        </div>
      )}

      <div className="card max-w-3xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Fecha y Hora *
            </label>
            <input
              type="datetime-local"
              {...register('fecha_hora', { required: 'La fecha y hora son requeridas' })}
              className="input-field"
            />
            {errors.fecha_hora && (
              <p className="text-red-500 text-sm mt-1">{errors.fecha_hora.message}</p>
            )}
            <p className="text-xs text-aula-medium mt-1">
              Selecciona cuándo se realizará esta sesión
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Cupo Máximo *
            </label>
            <input
              type="number"
              {...register('cupo_maximo', { 
                required: 'El cupo máximo es requerido',
                min: { value: 1, message: 'Debe ser al menos 1' }
              })}
              className="input-field"
              placeholder="15"
            />
            {errors.cupo_maximo && (
              <p className="text-red-500 text-sm mt-1">{errors.cupo_maximo.message}</p>
            )}
            <p className="text-xs text-aula-medium mt-1">
              Número máximo de participantes
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Ubicación *
            </label>
            <input
              type="text"
              {...register('ubicacion', { required: 'La ubicación es requerida' })}
              className="input-field"
              placeholder="Calle Ejemplo 123, Barcelona"
            />
            {errors.ubicacion && (
              <p className="text-red-500 text-sm mt-1">{errors.ubicacion.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Notas o Instrucciones Adicionales
            </label>
            <textarea
              {...register('notas')}
              className="input-field"
              rows="3"
              placeholder="Información adicional para los participantes..."
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              {...register('activo')}
              className="w-4 h-4 text-aula-green rounded"
            />
            <label className="ml-2 text-sm font-semibold">
              Sesión Activa (visible para reservas)
            </label>
          </div>

          <div className="flex gap-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => cursoId ? navigate(`/admin/cursos/${cursoId}/sesiones`) : navigate('/admin/cursos')}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary flex-1"
            >
              {submitting ? 'Guardando...' : isEditing ? 'Actualizar Sesión' : 'Crear Sesión'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};