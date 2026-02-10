class WhatsAppSimulator {
  enviarContacto(mensaje, telefono) {
    console.log('\n' + '='.repeat(80));
    console.log('💬 WHATSAPP SIMULADO');
    console.log('='.repeat(80));
    console.log(`Para: ${telefono}`);
    console.log(`Mensaje: ${mensaje}`);
    console.log('='.repeat(80) + '\n');
    
    return {
      success: true,
      message: 'Contacto WhatsApp simulado. Verifica consola.',
      simulado: true
    };
  }
}

module.exports = new WhatsAppSimulator();