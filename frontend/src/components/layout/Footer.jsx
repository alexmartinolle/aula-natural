export const Footer = () => {
  return (
    <footer className="bg-linear-to-br text-aula-dark py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Columna 1: Sobre Aula Natural */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-4 text-aula-green">Aula Natural</h3>
            <p className="text-aula-medium mb-4 leading-relaxed">
              Descubre el equilibrio y bienestar a través de la macrobiótica. 
              Transforma tu vida con alimentación consciente y natural.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-aula-green hover:text-aula-orange transition-colors">
                <span className="text-xl">📘</span>
              </a>
              <a href="#" className="text-aula-green hover:text-aula-orange transition-colors">
                <span className="text-xl">📷</span>
              </a>
              <a href="#" className="text-aula-green hover:text-aula-orange transition-colors">
                <span className="text-xl">🎥</span>
              </a>
            </div>
          </div>
          
          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h4 className="font-semibold mb-4 text-aula-dark">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a href="/talleres" className="text-aula-medium hover:text-aula-green transition-colors flex items-center">
                  <span className="mr-2">🌱</span>
                  Talleres y Cursos
                </a>
              </li>
              <li>
                <a href="/servicios" className="text-aula-medium hover:text-aula-green transition-colors flex items-center">
                  <span className="mr-2">🍽</span>
                  Servicios
                </a>
              </li>
              <li>
                <a href="/sobre-nosotros" className="text-aula-medium hover:text-aula-green transition-colors flex items-center">
                  <span className="mr-2">👥</span>
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="/contacto" className="text-aula-medium hover:text-aula-green transition-colors flex items-center">
                  <span className="mr-2">📧</span>
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          
          {/* Columna 3: Contacto */}
          <div>
            <h4 className="font-semibold mb-4 text-aula-dark">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center text-aula-medium">
                <span className="mr-2">📍</span>
                <span>Barcelona, España</span>
              </div>
              <div className="flex items-center text-aula-medium">
                <span className="mr-2">📞</span>
                <span>+34 600 123 456</span>
              </div>
              <div className="flex items-center text-aula-medium">
                <span className="mr-2">✉️</span>
                <span>info@aulanatural.com</span>
              </div>
              <div className="flex items-center text-aula-medium">
                <span className="mr-2">⏰</span>
                <span>Lun-Vie: 9:00-18:00</span>
              </div>
            </div>
          </div>
          
          {/* Columna 4: Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-aula-dark">Newsletter</h4>
            <p className="text-aula-medium mb-4 text-sm">
              Suscríbete para recibir recetas, tips y noticias sobre macrobiótica
            </p>
            <form className="space-y-3" onSubmit={(e) => {
              e.preventDefault();
              // Aquí iría la lógica de suscripción
              alert('¡Gracias por suscribirte a nuestro newsletter!');
            }}>
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="w-full px-4 py-2 border border-aula-beige rounded-lg focus:outline-none focus:ring-2 focus:ring-aula-green text-aula-dark placeholder:text-aula-medium/60"
                required
              />
              <button
                type="submit"
                className="w-full bg-aula-green text-white py-2 px-4 rounded-lg hover:bg-aula-orange transition-colors font-semibold"
              >
                Suscribirse
              </button>
            </form>
            <div className="mt-4 text-xs text-aula-medium">
              <p>🔒 Respetamos tu privacidad. Puedes darte de baja cuando quieras.</p>
            </div>
          </div>
        </div>
        
        {/* Barra inferior */}
        <div className="border-t border-aula-beige/50 mt-8 pt-8">
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <div className="text-aula-medium text-sm">
              <p>© 2026 Aula Natural. Todos los derechos reservados.</p>
              <p className="mt-1 flex items-center">
                <span className="mr-2">⚙️</span>
                Entorno de desarrollo local - Emails y notificaciones simuladas
              </p>
            </div>
            <div className="flex justify-end space-x-6 text-sm">
              <a href="#" className="text-aula-medium hover:text-aula-green transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="text-aula-medium hover:text-aula-green transition-colors">
                Términos de Servicio
              </a>
              <a href="#" className="text-aula-medium hover:text-aula-green transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};