export const SobreNosotros = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-heading font-bold text-center mb-16 text-aula-dark">
          Sobre Aula Natural
        </h1>

        {/* Sección Hero */}
        <div className="card bg-linear-to-r from-aula-green to-aula-mint mb-16">
          <div className="text-center py-12">
            <h2 className="text-3xl font-heading font-bold mb-6">
              Bienvenido a tu Camino hacia el Bienestar Natural
            </h2>
            <p className="text-xl leading-relaxed max-w-3xl mx-auto">
              En Aula Natural creemos que la alimentación consciente es la base del bienestar integral. 
              La macrobiótica no es solo una dieta, es una filosofía de vida que busca el equilibrio 
              perfecto entre cuerpo, mente y entorno a través de alimentos naturales y estacionales.
            </p>
          </div>
        </div>

        {/* Sección del Instructor */}
        <div className="card mb-16">
          <h2 className="text-3xl font-heading font-bold mb-8 text-center text-aula-green">
            Conoce a tu Instructor
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Foto del Instructor */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-aula-green shadow-xl">
                  <img 
                    src="/instructor-photo.jpg" 
                    alt="Instructor de Aula Natural"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'%3E%3Crect width='256' height='256' fill='%234CAF50'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-family='Arial' font-size='24'%3E👨‍🍳%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-aula-orange text-white rounded-full p-3 shadow-lg">
                  <span className="text-2xl">🌱</span>
                </div>
              </div>
            </div>
            
            {/* Información del Instructor */}
            <div>
              <h3 className="text-2xl font-heading font-bold mb-4 text-aula-dark">
                Ramon Olle Mas
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-aula-green mb-2">🎓 Formación Académica</h4>
                  <ul className="list-disc list-inside text-aula-medium space-y-1">
                    <li>Certificado Superior en Macrobiótica y Nutrición Natural</li>
                    <li>Especialista en Cocina Terapéutica y Medicina Oriental</li>
                    <li>Formación en Nutrición Deportiva y Bienestar Integral</li>
                    <li>Certificado en Agricultura Ecológica y Alimentos Sostenibles</li>
                  </ul>
                </div>
              
                <div>
                  <h4 className="font-bold text-aula-green mb-2">🌟 Filosofía Personal</h4>
                  <p className="text-aula-medium leading-relaxed">
                    "Mi misión es democratizar el acceso a una alimentación consciente que transforme 
                    la vida de las personas. Creo firmemente que cada comida es una oportunidad para 
                    sanar, nutrir y conectar con nuestra verdadera naturaleza. A través de la macrobiótica, 
                    he visto cientos de personas recuperar su vitalidad y encontrar el equilibrio que buscaban."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección de Filosofía */}
        <div className="card mb-16">
          <h2 className="text-3xl font-heading font-bold mb-12 text-center text-aula-green">
            Nuestra Filosofía Educativa
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="group relative">
                <div className="relative overflow-hidden rounded-full w-48 h-48 mx-auto">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl text-white">🌱</span>
                  </div>
                </div>
              </div>
              <h3 className="font-bold mb-3 text-aula-dark">Educación Práctica</h3>
              <p className="text-gray-700">
                Aprendizaje hands-on donde cocinamos, probamos y experimentamos 
                los principios macrobióticos en cada clase.
              </p>
            </div>
            
            <div className="text-center">
              <div className="group relative">
                <div className="relative overflow-hidden rounded-full w-48 h-48 mx-auto">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl text-white">⚖️</span>
                  </div>
                </div>
              </div>
              <h3 className="font-bold mb-3 text-aula-dark">Equilibrio Integral</h3>
              <p className="text-gray-700">
                Buscamos el balance perfecto entre nutrición, sabor, 
                estacionalidad y sostenibilidad en cada plato.
              </p>
            </div>
            
            <div className="text-center">
              <div className="group relative">
                <div className="relative overflow-hidden rounded-full w-48 h-48 mx-auto">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl text-white">🤝</span>
                  </div>
                </div>
              </div>
              <h3 className="font-bold mb-3 text-aula-dark">Comunidad Cercana</h3>
              <p className="text-gray-700">
                Creamos un espacio de apoyo mutuo donde estudiantes 
                comparten experiencias y crecen juntos.
              </p>
            </div>
          </div>
        </div>

        {/* Sección de Testimonios */}
        <div className="card mb-16">
          <h2 className="text-3xl font-heading font-bold mb-8 text-center text-aula-green">
            Lo que dicen nuestros estudiantes
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-aula-beige p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-aula-green rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-xl">⭐</span>
                </div>
                <div>
                  <h4 className="font-bold">María González</h4>
                  <p className="text-sm text-gray-600">Estudiante Avanzada</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Aula Natural transformó mi relación con la comida. Aprendí a nutrir mi cuerpo 
                y mi alma con cada bocado. Mi energía nunca había sido tan estable."
              </p>
            </div>
            
            <div className="bg-aula-beige p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-aula-green rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-xl">⭐</span>
                </div>
                <div>
                  <h4 className="font-bold">Carlos Rodríguez</h4>
                  <p className="text-sm text-gray-600">Profesional</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Como médico, recomiendo Aula Natural a mis pacientes. El enfoque es 
                científico, práctico y los resultados son extraordinarios."
              </p>
            </div>
            
            <div className="bg-aula-beige p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-aula-green rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-xl">⭐</span>
                </div>
                <div>
                  <h4 className="font-bold">Ana Martínez</h4>
                  <p className="text-sm text-gray-600">Chef Profesional</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Las técnicas macrobióticas revolucionaron mi cocina. Ahora entiendo 
                cómo crear platos deliciosos que nutren a nivel profundo."
              </p>
            </div>
          </div>
        </div>

        {/* Llamada a la Acción */}
        <div className="text-center">
          <div className="card bg-aula-green">
            <h2 className="text-3xl font-heading font-bold mb-6">
              Comienza tu Transformación Hoy
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Únete a nuestra comunidad y descubre el poder de la alimentación consciente 
              para transformar tu salud y tu vida desde adentro hacia afuera.
            </p>
            <div className="flex gap-4 justify-center">
              <a 
                href="/talleres" 
                className="btn-secondary"
              >
                Explorar Talleres
              </a>
              <a 
                href="/contacto" 
                className="btn-primary"
              >
                Contactar
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};