import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import { ErrorMessage } from '../../components/common/ErrorMessage';

export const Login = () => {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Si ya está autenticado, redirigir al dashboard
    if (user) {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);

    const result = await login(data.email, data.password);

    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-aula-gray flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-aula-dark mb-2">
            🌿 Aula Natural
          </h1>
          <p className="text-aula-medium">Panel de Administración</p>
        </div>

        <div className="card">
          <h2 className="text-2xl font-heading font-bold mb-6">
            Iniciar Sesión
          </h2>

          {error && (
            <div className="mb-6">
              <ErrorMessage message={error} onClose={() => setError(null)} />
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Email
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
                placeholder="admin@aulanatural.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Contraseña
              </label>
              <input
                type="password"
                {...register('password', { required: 'La contraseña es requerida' })}
                className="input-field"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-semibold mb-2">💡 Credenciales de prueba:</p>
              <p className="text-xs text-aula-medium">
                <strong>Email:</strong> admin@aulanatural.com<br />
                <strong>Password:</strong> admin123
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-aula-medium hover:text-aula-green transition-colors"
          >
            ← Volver al sitio web
          </button>
        </div>
      </div>
    </div>
  );
};