import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// Layouts
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingContactButton } from './components/layout/FloatingContactButton';
import { AdminLayout } from './components/layout/AdminLayout';

// Páginas Públicas
import { Home } from './pages/public/Home';
import { TalleresListado } from './pages/public/TalleresListado';
import { TallerDetalle } from './pages/public/TallerDetalle';
import { ReservaFormulario } from './pages/public/ReservaFormulario';
import { ReservaConfirmacion } from './pages/public/ReservaConfirmacion';
import { Cancelacion } from './pages/public/Cancelacion';
import { Servicios } from './pages/public/Servicios';
import { SobreNosotros } from './pages/public/SobreNosotros';
import { FAQ } from './pages/public/FAQ';

// Páginas Admin
import { Login } from './pages/admin/Login';
import { Dashboard } from './pages/admin/Dashboard';
import { CursosList } from './pages/admin/CursosList';
import { CursoForm } from './pages/admin/CursoForm';
import { SesionesList } from './pages/admin/SesionesList';
import { SesionForm } from './pages/admin/SesionForm';
import { ReservasPorSesion } from './pages/admin/ReservasPorSesion';
import { ParticipantesList } from './pages/admin/ParticipantesList';
import { ReservasList } from './pages/admin/ReservasList';
import { EmailLogs } from './pages/admin/EmailLogs';

// Componente de Ruta Protegida
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminLayout>{children}</AdminLayout>;
};

// Componente de Layout Público
const PublicLayout = ({ children }) => {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {children}
      </main>
      <FloatingContactButton />
      <Footer />
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/talleres" element={<PublicLayout><TalleresListado /></PublicLayout>} />
          <Route path="/talleres/:id" element={<PublicLayout><TallerDetalle /></PublicLayout>} />
          <Route path="/reservar/:sesionId" element={<PublicLayout><ReservaFormulario /></PublicLayout>} />
          <Route path="/reserva-confirmada/:id" element={<PublicLayout><ReservaConfirmacion /></PublicLayout>} />
          <Route path="/cancel/:token" element={<PublicLayout><Cancelacion /></PublicLayout>} />
          <Route path="/servicios" element={<PublicLayout><Servicios /></PublicLayout>} />
          <Route path="/sobre-nosotros" element={<PublicLayout><SobreNosotros /></PublicLayout>} />
          <Route path="/faq" element={<PublicLayout><FAQ /></PublicLayout>} />

          {/* Login Admin */}
          <Route path="/admin/login" element={<Login />} />

          {/* Rutas Admin Protegidas */}
          <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/admin/cursos" element={<ProtectedRoute><CursosList /></ProtectedRoute>} />
          <Route path="/admin/cursos/nuevo" element={<ProtectedRoute><CursoForm /></ProtectedRoute>} />
          <Route path="/admin/cursos/:id/editar" element={<ProtectedRoute><CursoForm /></ProtectedRoute>} />
          <Route path="/admin/cursos/:cursoId/sesiones" element={<ProtectedRoute><SesionesList /></ProtectedRoute>} />
          <Route path="/admin/cursos/:cursoId/sesiones/nueva" element={<ProtectedRoute><SesionForm /></ProtectedRoute>} />
          <Route path="/admin/cursos/:cursoId/sesiones/:sesionId/editar" element={<ProtectedRoute><SesionForm /></ProtectedRoute>} />
          <Route path="/admin/sesiones/:sesionId/reservas" element={<ProtectedRoute><ReservasPorSesion /></ProtectedRoute>} />
          <Route path="/admin/participantes" element={<ProtectedRoute><ParticipantesList /></ProtectedRoute>} />
          <Route path="/admin/reservas" element={<ProtectedRoute><ReservasList /></ProtectedRoute>} />
          <Route path="/admin/email-logs" element={<ProtectedRoute><EmailLogs /></ProtectedRoute>} />

          {/* Ruta por defecto */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;