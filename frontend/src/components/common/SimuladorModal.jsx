export const SimuladorModal = ({ tipo, datos, onClose }) => {
  if (!datos) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-heading font-bold">
            {tipo === 'email' ? '📧 Email Simulado' : '💬 WhatsApp Simulado'}
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {tipo === 'email' && (
          <>
            <div className="mb-4 pb-4 border-b">
              <p className="text-sm text-gray-600">
                <strong>Para:</strong> {datos.destinatario}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Asunto:</strong> {datos.asunto}
              </p>
            </div>
            
            {/* IMPORTANTE: Renderizar HTML directamente sin estilos adicionales */}
            <div className="bg-gray-100 rounded-lg p-4 mb-4 overflow-auto">
              <div 
                dangerouslySetInnerHTML={{ __html: datos.cuerpo }}
                style={{ 
                  maxWidth: '100%',
                  overflow: 'auto'
                }}
              />
            </div>
            
            {datos.token && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm font-semibold mb-2">
                  🔗 Link de cancelación (simulado):
                </p>
                <code className="text-xs bg-white px-2 py-1 rounded block break-all">
                  {`http://localhost:5173/cancel/${datos.token}`}
                </code>
              </div>
            )}
          </>
        )}
        
        {tipo === 'whatsapp' && (
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-2">
              <strong>Para:</strong> {datos.telefono}
            </p>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <p>{datos.mensaje}</p>
            </div>
          </div>
        )}
        
        <div className="mt-6 flex justify-between items-center">
          <p className="text-xs text-gray-500">
            💡 En producción, este contenido se enviaría por email/WhatsApp real
          </p>
          <button 
            onClick={onClose}
            className="btn-primary"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};