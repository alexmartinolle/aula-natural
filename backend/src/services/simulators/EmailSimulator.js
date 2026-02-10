const { EmailLog } = require('../../models');
const fs = require('fs').promises;
const path = require('path');

class EmailSimulator {
  constructor() {
    this.logsDir = path.join(__dirname, '../../../logs');
    this.ensureLogsDir();
  }
  
  async ensureLogsDir() {
    try {
      await fs.mkdir(this.logsDir, { recursive: true });
    } catch (err) {
      console.error('Error creando directorio logs:', err);
    }
  }
  
  async enviarConfirmacionReserva({ participante, curso, sesion, token }) {
    const emailData = {
      destinatario: participante.email,
      asunto: `✅ Reserva confirmada - ${curso.nombre}`,
      cuerpo: this.generarHTMLConfirmacion(participante, curso, sesion, token),
      tipo: 'confirmacion_reserva'
    };
    
    // 1. Log en consola
    this.logEnConsola(emailData, token);
    
    // 2. Guardar en BD
    await EmailLog.create(emailData);
    
    // 3. Escribir en archivo
    await this.writeToFile(emailData, token);
    
    return { success: true, token, emailData };
  }
  
  async enviarConfirmacionCancelacion({ participante, curso, sesion }) {
    const emailData = {
      destinatario: participante.email,
      asunto: `❌ Reserva cancelada - ${curso.nombre}`,
      cuerpo: this.generarHTMLCancelacion(participante, curso, sesion),
      tipo: 'confirmacion_cancelacion'
    };
    
    this.logEnConsola(emailData);
    await EmailLog.create(emailData);
    await this.writeToFile(emailData);
    
    return { success: true, emailData };
  }
  
  async enviarBienvenidaNewsletter(email) {
    const emailData = {
      destinatario: email,
      asunto: '🌿 Bienvenido al Newsletter de Aula Natural',
      cuerpo: this.generarHTMLNewsletter(email),
      tipo: 'newsletter_bienvenida'
    };
    
    this.logEnConsola(emailData);
    await EmailLog.create(emailData);
    await this.writeToFile(emailData);
    
    return { success: true, emailData };
  }
  
  logEnConsola(emailData, token = null) {
    console.log('\n' + '='.repeat(80));
    console.log('📧 EMAIL SIMULADO');
    console.log('='.repeat(80));
    console.log(`Tipo: ${emailData.tipo}`);
    console.log(`Para: ${emailData.destinatario}`);
    console.log(`Asunto: ${emailData.asunto}`);
    console.log(`Fecha: ${new Date().toLocaleString('es-ES')}`);
    console.log('-'.repeat(80));
    console.log(this.stripHTML(emailData.cuerpo));
    if (token) {
      console.log('-'.repeat(80));
      console.log(`🔗 Link de cancelación: http://localhost:5173/cancel/${token}`);
    }
    console.log('='.repeat(80) + '\n');
  }
  
  async writeToFile(emailData, token = '') {
    const logEntry = `
[${new Date().toISOString()}] ${emailData.tipo}
Para: ${emailData.destinatario}
Asunto: ${emailData.asunto}
${token ? `Token: http://localhost:5173/cancel/${token}` : ''}
----------------------------------------
${this.stripHTML(emailData.cuerpo)}
========================================

`;
    try {
      await fs.appendFile(
        path.join(this.logsDir, 'emails.log'), 
        logEntry
      );
    } catch (err) {
      console.error('Error escribiendo log de email:', err);
    }
  }
  
  stripHTML(html) {
    return html
      .replace(/<style[^>]*>.*?<\/style>/gs, '')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  
  generarHTMLConfirmacion(participante, curso, sesion, token) {
    const fechaFormateada = new Date(sesion.fecha_hora).toLocaleString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirmación de Reserva</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Arial', 'Helvetica', sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 20px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #4CAF50 0%, #81C784 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">¡Reserva Confirmada!</h1>
              <p style="margin: 10px 0 0 0; color: #ffffff; font-size: 16px; opacity: 0.9;">Tu plaza está asegurada</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Hola <strong style="color: #4CAF50;">${participante.nombre}</strong>,
              </p>
              <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Tu reserva ha sido confirmada exitosamente. ¡Estamos emocionados de verte en el taller!
              </p>
              
              <!-- Details Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9f9f9; border-left: 4px solid #4CAF50; border-radius: 4px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 25px;">
                    <h2 style="margin: 0 0 20px 0; color: #333333; font-size: 20px; font-weight: bold;">Detalles de tu reserva</h2>
                    
                    <table width="100%" cellpadding="8" cellspacing="0">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: bold; width: 140px; vertical-align: top;">Taller:</td>
                        <td style="color: #333333; font-size: 15px; font-weight: 600;">${curso.nombre}</td>
                      </tr>
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: bold; vertical-align: top; padding-top: 12px;">Fecha y hora:</td>
                        <td style="color: #333333; font-size: 15px; padding-top: 12px;">${fechaFormateada}</td>
                      </tr>
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: bold; vertical-align: top; padding-top: 12px;">Ubicación:</td>
                        <td style="color: #333333; font-size: 15px; padding-top: 12px;">${sesion.ubicacion || 'Por confirmar'}</td>
                      </tr>
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: bold; vertical-align: top; padding-top: 12px;">Duración:</td>
                        <td style="color: #333333; font-size: 15px; padding-top: 12px;">${curso.duracion_minutos} minutos</td>
                      </tr>
                      ${sesion.notas ? `
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: bold; vertical-align: top; padding-top: 12px;">Notas:</td>
                        <td style="color: #333333; font-size: 14px; padding-top: 12px; font-style: italic;">${sesion.notas}</td>
                      </tr>
                      ` : ''}
                    </table>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 15px; line-height: 1.6;">
                Si por algún motivo necesitas cancelar tu reserva, puedes hacerlo fácilmente:
              </p>
              
              <!-- Cancel Button -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="http://localhost:5173/cancel/${token}" style="display: inline-block; background-color: #E57373; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-size: 16px; font-weight: bold; box-shadow: 0 2px 4px rgba(229,115,115,0.3);">
                      Cancelar Reserva
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0; color: #333333; font-size: 15px; line-height: 1.6;">
                ¿Tienes alguna pregunta? No dudes en contactarnos respondiendo a este email.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 30px; text-align: center; border-top: 1px solid #e0e0e0;">
              <p style="margin: 0 0 10px 0; color: #4CAF50; font-size: 18px; font-weight: bold;">🌿 Aula Natural</p>
              <p style="margin: 0 0 5px 0; color: #666666; font-size: 14px;">Macrobiótica y Bienestar</p>
              <p style="margin: 0; color: #999999; font-size: 12px; font-style: italic;">
                Este es un email simulado en entorno de desarrollo local
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;
  }
  
  generarHTMLCancelacion(participante, curso, sesion) {
    const fechaFormateada = new Date(sesion.fecha_hora).toLocaleString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reserva Cancelada</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Arial', 'Helvetica', sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 20px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #E57373 0%, #EF5350 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">Reserva Cancelada</h1>
              <p style="margin: 10px 0 0 0; color: #ffffff; font-size: 16px; opacity: 0.9;">Confirmación de cancelación</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Hola <strong style="color: #E57373;">${participante.nombre}</strong>,
              </p>
              <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Tu reserva ha sido cancelada exitosamente. La plaza está ahora disponible para otros participantes.
              </p>
              
              <!-- Details Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fff5f5; border-left: 4px solid #E57373; border-radius: 4px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 25px;">
                    <h2 style="margin: 0 0 20px 0; color: #333333; font-size: 20px; font-weight: bold;">Detalles de la reserva cancelada</h2>
                    
                    <table width="100%" cellpadding="8" cellspacing="0">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: bold; width: 120px; vertical-align: top;">Taller:</td>
                        <td style="color: #333333; font-size: 15px; font-weight: 600;">${curso.nombre}</td>
                      </tr>
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: bold; vertical-align: top; padding-top: 12px;">Fecha y hora:</td>
                        <td style="color: #333333; font-size: 15px; padding-top: 12px;">${fechaFormateada}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 15px; line-height: 1.6;">
                Lamentamos que no puedas asistir a este taller. Te invitamos a explorar nuestros otros talleres disponibles.
              </p>
              
              <!-- View Workshops Button -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 20px;">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="http://localhost:5173/talleres" style="display: inline-block; background-color: #4CAF50; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-size: 16px; font-weight: bold; box-shadow: 0 2px 4px rgba(76,175,80,0.3);">
                      Ver Talleres Disponibles
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 30px; text-align: center; border-top: 1px solid #e0e0e0;">
              <p style="margin: 0 0 10px 0; color: #4CAF50; font-size: 18px; font-weight: bold;">🌿 Aula Natural</p>
              <p style="margin: 0 0 5px 0; color: #666666; font-size: 14px;">Macrobiótica y Bienestar</p>
              <p style="margin: 0; color: #999999; font-size: 12px; font-style: italic;">
                Este es un email simulado en entorno de desarrollo local
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;
  }
  
  generarHTMLNewsletter(email) {
    return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bienvenida al Newsletter</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Arial', 'Helvetica', sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 20px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #81C784 0%, #66BB6A 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: bold;">🌿 ¡Bienvenido!</h1>
              <p style="margin: 10px 0 0 0; color: #ffffff; font-size: 18px; opacity: 0.9;">Al Newsletter de Aula Natural</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Hola,
              </p>
              <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Gracias por suscribirte al newsletter de <strong style="color: #4CAF50;">Aula Natural</strong>. 
                Estamos emocionados de tenerte en nuestra comunidad de bienestar y alimentación consciente.
              </p>
              
              <!-- Benefits Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f0f8f0; border-radius: 8px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 30px;">
                    <h2 style="margin: 0 0 20px 0; color: #333333; font-size: 20px; font-weight: bold; text-align: center;">
                      ¿Qué recibirás?
                    </h2>
                    
                    <table width="100%" cellpadding="12" cellspacing="0">
                      <tr>
                        <td style="vertical-align: top; width: 40px;">
                          <span style="font-size: 24px;">🌱</span>
                        </td>
                        <td style="vertical-align: top;">
                          <p style="margin: 0; color: #333333; font-size: 15px; font-weight: 600;">Nuevos talleres de macrobiótica</p>
                          <p style="margin: 5px 0 0 0; color: #666666; font-size: 14px;">Sé el primero en conocer nuestros próximos talleres</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="vertical-align: top; padding-top: 15px;">
                          <span style="font-size: 24px;">🥗</span>
                        </td>
                        <td style="vertical-align: top; padding-top: 15px;">
                          <p style="margin: 0; color: #333333; font-size: 15px; font-weight: 600;">Consejos de alimentación natural</p>
                          <p style="margin: 5px 0 0 0; color: #666666; font-size: 14px;">Recetas, tips y guías prácticas</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="vertical-align: top; padding-top: 15px;">
                          <span style="font-size: 24px;">🎉</span>
                        </td>
                        <td style="vertical-align: top; padding-top: 15px;">
                          <p style="margin: 0; color: #333333; font-size: 15px; font-weight: 600;">Eventos especiales y promociones</p>
                          <p style="margin: 5px 0 0 0; color: #666666; font-size: 14px;">Acceso exclusivo a ofertas y eventos</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6; text-align: center;">
                ¡Nos vemos pronto en tu bandeja de entrada!
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="http://localhost:5173/talleres" style="display: inline-block; background-color: #4CAF50; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-size: 16px; font-weight: bold; box-shadow: 0 2px 4px rgba(76,175,80,0.3);">
                      Explorar Talleres
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 30px; text-align: center; border-top: 1px solid #e0e0e0;">
              <p style="margin: 0 0 10px 0; color: #4CAF50; font-size: 18px; font-weight: bold;">🌿 Aula Natural</p>
              <p style="margin: 0 0 5px 0; color: #666666; font-size: 14px;">Macrobiótica y Bienestar</p>
              <p style="margin: 0 0 15px 0; color: #666666; font-size: 13px;">
                Te has suscrito con: <strong>${email}</strong>
              </p>
              <p style="margin: 0; color: #999999; font-size: 12px; font-style: italic;">
                Este es un email simulado en entorno de desarrollo local
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;
  }
}

module.exports = new EmailSimulator();