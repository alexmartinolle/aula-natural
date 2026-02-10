# Aula Natural - Sistema de Gestión de Talleres

Sistema completo de gestión de talleres de macrobiótica con página web pública y panel de administración.

## 🚀 Inicio Rápido

### Requisitos Previos
- Node.js 18+ instalado
- npm o yarn

### 1. Configurar Backend
```bash
cd backend
npm install
cp .env.example .env
```

### 2. Inicializar Base de Datos
```bash
# Crear base de datos y tablas
npm run db:reset

# Poblar con datos de ejemplo
npm run db:seed
```

### 3. Iniciar Backend
```bash
npm run dev
```

El backend estará disponible en `http://localhost:3000`

### 4. Configurar Frontend (nueva terminal)
```bash
cd frontend
npm install
cp .env.example .env
```

### 5. Iniciar Frontend
```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## 📝 Credenciales de Acceso

**Panel de Administración:**
- Email: `admin@aulanatural.com`
- Password: `admin123`

## 🎯 Funcionalidades

### Sitio Web Público
- ✅ Listado de talleres
- ✅ Calendario interactivo de sesiones
- ✅ Sistema de reservas
- ✅ Cancelación de reservas vía enlace
- ✅ Newsletter
- ✅ Contacto simulado (WhatsApp)

### Panel de Administración
- ✅ Dashboard con métricas
- ✅ CRUD completo de cursos
- ✅ CRUD completo de sesiones
- ✅ Gestión de participantes
- ✅ Gestión de reservas
- ✅ Visualización de emails simulados

## 🔍 Ver Emails Simulados

Los emails se registran en tres lugares:

1. **Consola del backend** - Output en tiempo real
2. **Archivo de logs** - `backend/logs/emails.log`
3. **Panel Admin** - Sección "Emails (Logs)"
4. **Base de datos** - Tabla `email_logs`

## 📁 Estructura del Proyecto
```
aulanatural-local/
├── backend/
│   ├── src/
│   │   ├── models/          # Modelos Sequelize
│   │   ├── controllers/     # Controladores API
│   │   ├── services/        # Lógica de negocio
│   │   ├── routes/          # Definición de rutas
│   │   └── middleware/      # Middleware
│   ├── database/            # Base de datos SQLite
│   ├── logs/                # Logs de emails
│   └── scripts/             # Scripts BD
│
└── frontend/
    └── src/
        ├── pages/           # Páginas
        ├── components/      # Componentes reutilizables
        ├── services/        # Cliente API
        └── context/         # Context API (Auth)
```

## 🧪 Testing
```bash
# Backend
cd backend
npm test

# Ver cobertura
npm run test:coverage
```

## 📦 Base de Datos

SQLite - Archivo único en `backend/database/aulanatural.sqlite`

**Reset completo:**
```bash
cd backend
npm run db:reset
npm run db:seed
```

## 🐛 Troubleshooting

### Puerto 3000 ocupado
```bash
# En .env del backend, cambiar:
PORT=3001
```

### Puerto 5173 ocupado
Vite asignará automáticamente el siguiente disponible (5174, 5175...)

### Errores de CORS
Verificar que `FRONTEND_URL` en backend/.env coincida con la URL del frontend

## 📚 Documentación API

Acceder a `http://localhost:3000/health` para verificar que el backend está activo

Endpoints principales:
- `GET /api/cursos` - Lista de cursos
- `POST /api/reservas` - Crear reserva
- `POST /api/auth/login` - Login admin

## 💡 Notas de Desarrollo

- Los emails son simulados (logs en consola y BD)
- WhatsApp es simulado (modal en frontend)
- Base de datos SQLite (fácil reset y portabilidad)
- JWT para autenticación (sin refresh en MVP local)

## 🔐 Seguridad

En producción, cambiar:
- `JWT_SECRET` en backend/.env
- Usar PostgreSQL en lugar de SQLite
- Implementar rate limiting
- Configurar HTTPS
- Habilitar servicios de email reales (SendGrid/AWS SES)