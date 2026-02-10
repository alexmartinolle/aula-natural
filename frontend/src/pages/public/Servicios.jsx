export const Servicios = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-heading font-bold text-center mb-12">
        Nuestros Servicios
      </h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="card">
          <div className="text-5xl mb-4">🌿</div>
          <h3 className="text-2xl font-heading font-bold mb-4">
            Talleres Presenciales
          </h3>
          <p className="text-aula-medium mb-4">
            Aprende macrobiótica de forma práctica en nuestros talleres presenciales. 
            Cocinamos juntos, aprendemos sobre ingredientes y equilibrio energético.
          </p>
          <ul className="list-disc list-inside text-aula-medium space-y-2">
            <li>Grupos reducidos (máximo 15 personas)</li>
            <li>Ingredientes incluidos</li>
            <li>Recetas para llevar a casa</li>
          </ul>
        </div>

        <div className="card">
          <div className="text-5xl mb-4">📚</div>
          <h3 className="text-2xl font-heading font-bold mb-4">
            Consultoría Nutricional
          </h3>
          <p className="text-aula-medium mb-4">
            Sesiones personalizadas para adaptar la macrobiótica a tu estilo de vida 
            y necesidades específicas.
          </p>
          <ul className="list-disc list-inside text-aula-medium space-y-2">
            <li>Análisis nutricional personalizado</li>
            <li>Plan alimenticio adaptado</li>
            <li>Seguimiento y acompañamiento</li>
          </ul>
        </div>

        <div className="card">
          <div className="text-5xl mb-4">🍱</div>
          <h3 className="text-2xl font-heading font-bold mb-4">
            Cocina de Temporada
          </h3>
          <p className="text-aula-medium mb-4">
            Descubre cómo cocinar con ingredientes de temporada siguiendo 
            los principios de equilibrio yin-yang.
          </p>
          <ul className="list-disc list-inside text-aula-medium space-y-2">
            <li>Recetas de temporada</li>
            <li>Técnicas de cocción tradicionales</li>
            <li>Fermentados y conservas</li>
          </ul>
        </div>

        <div className="card">
          <div className="text-5xl mb-4">🧘</div>
          <h3 className="text-2xl font-heading font-bold mb-4">
            Bienestar Integral
          </h3>
          <p className="text-aula-medium mb-4">
            Más allá de la alimentación: aprende sobre equilibrio energético, 
            mindfulness y autocuidado.
          </p>
          <ul className="list-disc list-inside text-aula-medium space-y-2">
            <li>Meditación y alimentación consciente</li>
            <li>Equilibrio cuerpo-mente</li>
            <li>Hábitos saludables sostenibles</li>
          </ul>
        </div>
      </div>
    </div>
  );
};