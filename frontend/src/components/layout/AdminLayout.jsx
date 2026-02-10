import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinkClass = (path) => {
    return `block px-4 py-2 rounded-lg transition-colors ${
      isActive(path)
        ? 'bg-aula-green text-white'
        : 'text-aula-dark hover:bg-aula-beige'
    }`;
  };

  return (
    <div className="min-h-screen bg-aula-gray">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-heading font-bold text-aula-green">
                🌿 Aula Natural
              </h1>
              <span className="text-sm text-aula-medium">Panel Admin</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-aula-medium">
                {user?.nombre}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm text-aula-red hover:underline"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <nav className="card sticky top-8">
              <ul className="space-y-2">
                <li>
                  <Link to="/admin/dashboard" className={navLinkClass('/admin/dashboard')}>
                    📊 Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/admin/cursos" className={navLinkClass('/admin/cursos')}>
                    📚 Cursos
                  </Link>
                </li>
                <li>
                  <Link to="/admin/participantes" className={navLinkClass('/admin/participantes')}>
                    👥 Participantes
                  </Link>
                </li>
                <li>
                  <Link to="/admin/reservas" className={navLinkClass('/admin/reservas')}>
                    🎫 Reservas
                  </Link>
                </li>
                <li>
                  <Link to="/admin/email-logs" className={navLinkClass('/admin/email-logs')}>
                    📧 Emails (Logs)
                  </Link>
                </li>
                <li className="pt-4 border-t border-gray-200">
                  <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 text-aula-medium hover:bg-aula-beige rounded-lg transition-colors"
                  >
                    🌐 Ver Sitio Web
                  </a>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="md:col-span-3">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};