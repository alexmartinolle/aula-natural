const { Newsletter } = require('../../models');
const EmailSimulator = require('../../services/simulators/EmailSimulator');

exports.suscribir = async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: 'Email es requerido' });
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Email inválido' });
    }
    
    // Verificar si ya existe
    const existente = await Newsletter.findOne({ where: { email } });
    
    if (existente) {
      if (existente.activo) {
        return res.status(400).json({ error: 'Este email ya está suscrito' });
      } else {
        // Reactivar suscripción
        existente.activo = true;
        existente.fecha_suscripcion = new Date();
        await existente.save();
        
        await EmailSimulator.enviarBienvenidaNewsletter(email);
        
        return res.json({
          message: 'Suscripción reactivada exitosamente'
        });
      }
    }
    
    // Crear nueva suscripción
    await Newsletter.create({
      email,
      activo: true,
      fecha_suscripcion: new Date()
    });
    
    // Enviar email de bienvenida
    await EmailSimulator.enviarBienvenidaNewsletter(email);
    
    res.status(201).json({
      message: 'Suscripción exitosa. Revisa tu email.'
    });
    
  } catch (error) {
    console.error('Error al suscribir newsletter:', error);
    res.status(500).json({ error: error.message });
  }
};