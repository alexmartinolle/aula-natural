const WhatsAppSimulator = require('../../services/simulators/WhatsAppSimulator');

exports.enviarContacto = async (req, res) => {
  try {
    const { mensaje, telefono } = req.body;
    
    const resultado = WhatsAppSimulator.enviarContacto(
      mensaje || 'Consulta desde Aula Natural',
      telefono || '+34XXXXXXXXX'
    );
    
    res.json(resultado);
    
  } catch (error) {
    console.error('Error al simular WhatsApp:', error);
    res.status(500).json({ error: error.message });
  }
};