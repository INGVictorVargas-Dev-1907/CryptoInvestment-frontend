import { Info, LayoutDashboard, LogOut, TrendingUp, User } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * Componente de navegación superior.
 * Muestra el logo, enlaces de navegación, nombre del usuario y botón de logout.
 */
export const Header: React.FC = () => {
  const { user, logout } = useAuth(); // Hook de autenticación

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo y título */}
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-8 w-8 text-primary-500" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">CryptoInvestment</h1>
              <p className="text-sm text-gray-500">Panel de Control</p>
            </div>
          </div>

          {/* Navegación y usuario */}
          <div className="flex items-center space-x-4">
            {/* Enlace al dashboard */}
            <Link
              to="/"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-gray-100 rounded-md transition-colors"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>

            {/* Enlace a la sección "Acerca de" */}
            <Link
              to="/about"
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-gray-100 rounded-md transition-colors"
            >
              <Info className="h-4 w-4" />
              <span>Acerca de</span>
            </Link>

            {/* Información del usuario */}
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-gray-400" />
              <span className="text-gray-700">{user?.name}</span>
            </div>

            {/* Botón de logout */}
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-red-900 hover:bg-gray-100 rounded-md transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
