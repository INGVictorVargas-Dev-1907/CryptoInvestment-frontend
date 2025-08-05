import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { Dashboard } from './components/Dashboard/Dashboard';
import { About } from './components/Dashboard/About';
import { toastOptions } from './config/toastOptions';
import { AuthProvider, useAuth } from './context/AuthContext';

/**
 * Componente que gestiona la lógica de autenticación.
 * Muestra formularios de login/registro o rutas protegidas según el estado del usuario.
 */
const AuthWrapper: React.FC = () => {
  const { user, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

   // Muestra pantalla de carga mientras se valida la sesión
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario autenticado, muestra login o registro
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        {isLogin ? (
          <LoginForm onToggleForm={() => setIsLogin(false)} />
        ) : (
          <RegisterForm onToggleForm={() => setIsLogin(true)} />
        )}
      </div>
    );
  }

  // Si el usuario está autenticado, renderiza las rutas protegidas
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
};

/**
 * Punto de entrada principal de la aplicación.
 * Configura el contexto de autenticación, router y toasts globales.
 */
function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-center" toastOptions={toastOptions} />
        <AuthWrapper />
      </Router>
    </AuthProvider>
  );
}

export default App;
