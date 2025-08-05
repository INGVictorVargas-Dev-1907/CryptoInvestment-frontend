import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

/**
 * Punto de entrada principal de la aplicación.
 * Renderiza el componente raíz <App /> dentro del contenedor DOM con ID 'root'.
 * Se utiliza <StrictMode> para activar advertencias adicionales en desarrollo.
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
