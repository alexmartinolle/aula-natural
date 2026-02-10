import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { Loading } from '../../components/common/Loading';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const CursoForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      fetchCurso();
    }
  }, [id]);

  const fetchCurso = async () => {
    try {
      const response = await api.get(`/admin/cursos/${id}`);
      const curso = response.data;
      
      setValue('nombre', curso.nombre);
      setValue('descripcion', curso.descripcion);
      setValue('duracion_minutos', curso.duracion_minutos);
      setValue('precio', curso.precio);
      setValue('imagen_url', curso.imagen_url);
      setValue('activo', curso.activo);
      
    } catch (err) {
      setError('Error al cargar el curso');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    setError(null);

    try {
      if (isEditing) {
        await api.put(`/admin/cursos/${id}`, data);
      } else {
        await api.post('/admin/cursos', data);
      }
      
      navigate('/admin/cursos');
      
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar el curso');
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="mb-8">
        <button
          onClick={() => navigate('/admin/cursos')}
          className="text-aula-medium hover:text-aula-green mb-4"
        >
          ← Volver a Cursos
        </button>
        <h1 className="text-3xl font-heading font-bold">
          {isEditing ? 'Editar Curso' : 'Nuevo Curso'}
        </h1>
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
              Nombre del Curso *
            </label>
            <input
              type="text"
              {...register('nombre', { required: 'El nombre es requerido' })}
              className="input-field"
              placeholder="Ej: Introducción a la Macrobiótica"
            />
            {errors.nombre && (
              <p className="text-red-500 text-sm mt-1">{errors.nombre.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Descripción
            </label>
            <textarea
              {...register('descripcion')}
              className="input-field"
              rows="4"
              placeholder="Describe el contenido y objetivos del curso..."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Duración (minutos) *
              </label>
              <input
                type="number"
                {...register('duracion_minutos', { 
                  required: 'La duración es requerida',
                  min: { value: 1, message: 'Debe ser mayor a 0' }
                })}
                className="input-field"
                placeholder="120"
              />
              {errors.duracion_minutos && (
                <p className="text-red-500 text-sm mt-1">{errors.duracion_minutos.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Precio (€) *
              </label>
              <input
                type="number"
                step="0.01"
                {...register('precio', { 
                  required: 'El precio es requerido',
                  min: { value: 0, message: 'Debe ser mayor o igual a 0' }
                })}
                className="input-field"
                placeholder="35.00"
              />
              {errors.precio && (
                <p className="text-red-500 text-sm mt-1">{errors.precio.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              URL de Imagen
            </label>
            <input
              type="url"
              {...register('imagen_url')}
              className="input-field"
              placeholder="https://example.com/imagen.jpg"
            />
            <p className="text-xs text-aula-medium mt-1">
              URL de imagen de Unsplash u otro servicio
            </p>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              {...register('activo')}
              className="w-4 h-4 text-aula-green rounded"
              defaultChecked={!isEditing}
            />
            <label className="ml-2 text-sm font-semibold">
              Curso Activo (visible en el sitio web)
            </label>
          </div>

          <div className="flex gap-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => navigate('/admin/cursos')}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary flex-1"
            >
              {submitting ? 'Guardando...' : isEditing ? 'Actualizar Curso' : 'Crear Curso'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};