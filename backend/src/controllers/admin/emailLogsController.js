const { EmailLog } = require('../../models');

exports.listarEmailLogs = async (req, res) => {
  try {
    const { limit = 50, tipo } = req.query;
    
    const where = {};
    if (tipo) {
      where.tipo = tipo;
    }
    
    const logs = await EmailLog.findAll({
      where,
      order: [['enviado_en', 'DESC']],
      limit: parseInt(limit)
    });
    
    res.json(logs);
    
  } catch (error) {
    console.error('Error al obtener logs de email:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerEmailLog = async (req, res) => {
  try {
    const { id } = req.params;
    
    const log = await EmailLog.findByPk(id);
    
    if (!log) {
      return res.status(404).json({ error: 'Log no encontrado' });
    }
    
    res.json(log);
    
  } catch (error) {
    console.error('Error al obtener log:', error);
    res.status(500).json({ error: error.message });
  }
};