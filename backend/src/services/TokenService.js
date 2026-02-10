const { v4: uuidv4 } = require('uuid');
const { CancellationToken } = require('../models');

class TokenService {
  generarToken() {
    return uuidv4();
  }
  
  async crearTokenCancelacion(reservaId, expiraEn = null, transaction = null) {
    const token = this.generarToken();
    
    // Si no se proporciona fecha de expiración, usar 30 días por defecto
    if (!expiraEn) {
      expiraEn = new Date();
      expiraEn.setDate(expiraEn.getDate() + 30);
    }
    
    const createOptions = {};
    if (transaction) {
      createOptions.transaction = transaction;
    }
    
    await CancellationToken.create({
      token,
      reserva_id: reservaId,
      expira_en: expiraEn
    }, createOptions);
    
    return token;
  }
  
  async validarToken(token) {
    const tokenRecord = await CancellationToken.findOne({
      where: { token }
    });
    
    if (!tokenRecord) {
      throw new Error('Token no encontrado');
    }
    
    if (tokenRecord.usado) {
      throw new Error('Token ya utilizado');
    }
    
    if (new Date() > new Date(tokenRecord.expira_en)) {
      throw new Error('Token expirado');
    }
    
    return tokenRecord;
  }
  
  async marcarComoUsado(token) {
    await CancellationToken.update(
      { usado: true },
      { where: { token } }
    );
  }
}

module.exports = new TokenService();