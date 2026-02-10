import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-heading font-bold text-aula-green">
              🌿 Aula Natural
            </h1>
          </Link>
          
          <ul className="hidden md:flex space-x-8">
            <li>
              <Link to="/" className="text-aula-dark hover:text-aula-green transition-colors">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/talleres" className="text-aula-dark hover:text-aula-green transition-colors">
                Talleres
              </Link>
            </li>
            <li>
              <Link to="/servicios" className="text-aula-dark hover:text-aula-green transition-colors">
                Servicios
              </Link>
            </li>
            <li>
              <Link to="/sobre-nosotros" className="text-aula-dark hover:text-aula-green transition-colors">
                Sobre Nosotros
              </Link>
            </li>
            <li>
              <Link to="/faq" className="text-aula-dark hover:text-aula-green transition-colors">
                FAQ
              </Link>
            </li>
          </ul>
          
          <Link 
            to="/admin/login" 
            className="text-sm text-aula-medium hover:text-aula-green transition-colors"
          >
            Admin
          </Link>
        </div>
      </nav>
    </header>
  );
};