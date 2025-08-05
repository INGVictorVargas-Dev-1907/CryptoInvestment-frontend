// src/config/toastOptions.tsx

/**
 * Configuración visual para toasts personalizados.
 * Define estilos e íconos para mensajes de éxito, error e informativos.
 */
const iconBase = 'h-5 w-5'; // Tamaño estándar para íconos SVG

export const toastOptions = {
  /**
   * Estilos e ícono para mensajes de éxito.
   */
  success: {
    style: {
      background: '#e6fffa',
      color: '#2c7a7b',
      border: '1px solid #b2f5ea',
      padding: '12px 16px',
      fontWeight: '500',
      borderRadius: '8px',
    },
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${iconBase} text-teal-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  
  /**
   * Estilos e ícono para mensajes de error.
   */
  error: {
    style: {
      background: '#fff5f5',
      color: '#c53030',
      border: '1px solid #fed7d7',
      padding: '12px 16px',
      fontWeight: '500',
      borderRadius: '8px',
    },
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${iconBase} text-red-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
  },

  /**
   * Estilos e ícono para mensajes informativos o personalizados.
   */
  custom: {
    style: {
      background: '#ebf8ff',
      color: '#2b6cb0',
      border: '1px solid #bee3f8',
      padding: '12px 16px',
      fontWeight: '500',
      borderRadius: '8px',
    },
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${iconBase} text-blue-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M12 20h.01" />
      </svg>
    ),
  },
};
