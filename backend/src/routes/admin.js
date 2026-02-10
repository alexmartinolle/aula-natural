const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// Controladores
const authController = require('../controllers/admin/authController');
const dashboardController = require('../controllers/admin/dashboardController');
const cursosController = require('../controllers/admin/cursosController');
const sesionesController = require('../controllers/admin/sesionesController');
const participantesController = require('../controllers/admin/participantesController');
const emailLogsController = require('../controllers/admin/emailLogsController');

// Auth (sin protección)
router.post('/auth/login', authController.login);
router.get('/auth/verify', authMiddleware, authController.verificarToken);

// Dashboard (protegido)
router.get('/admin/dashboard', authMiddleware, dashboardController.obtenerDashboard);

// Cursos (protegido)
router.get('/admin/cursos', authMiddleware, cursosController.listarTodos);
router.get('/admin/cursos/:id', authMiddleware, cursosController.obtener);
router.post('/admin/cursos', authMiddleware, cursosController.crear);
router.put('/admin/cursos/:id', authMiddleware, cursosController.actualizar);
router.delete('/admin/cursos/:id', authMiddleware, cursosController.eliminar);

// Sesiones (protegido)
router.get('/admin/sesiones/:id', authMiddleware, sesionesController.obtener);
router.post('/admin/sesiones', authMiddleware, sesionesController.crear);
router.put('/admin/sesiones/:id', authMiddleware, sesionesController.actualizar);
router.delete('/admin/sesiones/:id', authMiddleware, sesionesController.eliminar);
router.get('/admin/sesiones/:id/reservas', authMiddleware, sesionesController.obtenerReservas);

// Participantes y Reservas (protegido)
router.get('/admin/participantes', authMiddleware, participantesController.listarTodos);
router.get('/admin/participantes/:id', authMiddleware, participantesController.obtener);
router.get('/admin/reservas', authMiddleware, participantesController.listarReservas);
router.put('/admin/reservas/:id/cancelar', authMiddleware, participantesController.cancelarReservaAdmin);

// Email Logs (protegido)
router.get('/admin/email-logs', authMiddleware, emailLogsController.listarEmailLogs);
router.get('/admin/email-logs/:id', authMiddleware, emailLogsController.obtenerEmailLog);

module.exports = router;