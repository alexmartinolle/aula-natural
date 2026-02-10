const express = require('express');
const router = express.Router();

// Controladores
const cursosController = require('../controllers/public/cursosController');
const reservasController = require('../controllers/public/reservasController');
const newsletterController = require('../controllers/public/newsletterController');
const whatsappController = require('../controllers/public/whatsappController');

// Cursos
router.get('/cursos', cursosController.listarCursosActivos);
router.get('/cursos/:id', cursosController.obtenerCurso);
router.get('/cursos/:id/sesiones', cursosController.obtenerSesionesCurso);

// Sesiones
router.get('/sesiones/:id', reservasController.obtenerDisponibilidad);

// Reservas
router.post('/reservas', reservasController.crearReserva);
router.get('/reservas/validate-token/:token', reservasController.validarTokenCancelacion);
router.delete('/reservas/cancel/:token', reservasController.cancelarReserva);

// Newsletter
router.post('/newsletter', newsletterController.suscribir);

// WhatsApp (simulado)
router.post('/contacto/whatsapp', whatsappController.enviarContacto);

module.exports = router;