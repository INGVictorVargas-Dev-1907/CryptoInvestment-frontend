import axios from 'axios';
// Importa todos los tipos desde el archivo de tipos centralizado
import type { Cryptocurrency, PriceHistory, Portfolio, Candlestick } from '../types';

/**
 * URL base del backend para todas las peticiones HTTP.
 */
const API_BASE_URL = 'http://localhost:3001/api';

/**
 * Cliente Axios configurado con base URL y cabeceras.
 * Incluye interceptor para agregar token JWT automáticamente.
 * Se reutiliza en todos los módulos API.
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Interceptor de petición para agregar el token JWT automáticamente.
 * El token se obtiene desde localStorage y se añade en la cabecera Authorization.
 */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * API para autenticación de usuarios.
 * Incluye login y registro con persistencia de sesión.
 */
export const authAPI = {

  /**
   * Inicia sesión con email y contraseña.
   * @param email - Correo electrónico del usuario
   * @param password - Contraseña del usuario
   * @returns Objeto con token y datos del usuario
   */
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  /**
   * Registra un nuevo usuario.
   * @param name - Nombre del usuario
   * @param email - Correo electrónico
   * @param password - Contraseña
   * @returns Objeto con token y datos del usuario
   */
  register: async (name: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  }
};

/**
 * API para obtener datos de criptomonedas.
 * Incluye listado, búsqueda, históricos y velas japonesas.
 */
export const cryptoAPI = {

  /**
   * Obtiene la lista de criptomonedas más recientes.
   * @returns Arreglo de objetos `Cryptocurrency`
   */
  getCryptocurrencies: async (): Promise<Cryptocurrency[]> => {
    const response = await api.get('/crypto/latest');
    return response.data;
  },
  
  /**
   * Busca criptomonedas por nombre o símbolo.
   * @param query - Texto de búsqueda
   * @returns Arreglo de criptomonedas que coinciden con el query
   */
  searchCryptocurrencies: async (query: string): Promise<Cryptocurrency[]> => {
    const response = await api.get(`/crypto/search?q=${query}`);
    return response.data;
  },
  
  /**
   * Obtiene el historial de precios de una criptomoneda.
   * @param symbol - Símbolo de la criptomoneda (ej. "BTC")
   * @param period - Período de consulta (ej. "1h", "24h", "7d", "30d")
   * @returns Arreglo de objetos `PriceHistory`
   */
  getPriceHistory: async (symbol: string, period: string = '24h'): Promise<PriceHistory[]> => {
    const response = await api.get(`/crypto/history/${symbol}?period=${period}`);
    return response.data;
  },

  /**
   * Obtiene los datos de velas (OHLC) de una criptomoneda desde el backend.
   * @param symbol - Símbolo de la criptomoneda (ej. "BTC")
   * @param period - Período de consulta (ej. "1h", "24h", "7d", "30d")
   * @returns Arreglo de objetos `Candlestick` con datos OHLC
   */
  getCandlestickData: async (symbol: string, period: string = '24h'): Promise<Candlestick[]> => {
    const response = await api.get(`/crypto/candlestick/${symbol}?period=${period}`);
    return response.data;
  }
};

/**
 * API para gestión del portafolio del usuario.
 * Permite obtener, agregar y eliminar activos.
 */
export const portfolioAPI = {

  /**
   * Obtiene el portafolio actual del usuario autenticado.
   * @returns Arreglo de objetos `Portfolio`
   */
  getPortfolio: async (): Promise<Portfolio[]> => {
    const response = await api.get('/portfolio');
    return response.data;
  },
  
  /**
   * Agrega una criptomoneda al portafolio del usuario.
   * @param symbol - Símbolo de la criptomoneda (ej. "ETH")
   * @param amount - Cantidad a agregar
   * @returns Objeto `Portfolio` recién agregado
   */
  addToPortfolio: async (symbol: string, amount: number): Promise<Portfolio> => {
    const response = await api.post('/portfolio', { symbol, amount });
    return response.data;
  },
  
  /**
   * Elimina un activo del portafolio por ID.
   * @param id - ID del activo en el portafolio
   */
  removeFromPortfolio: async (id: number): Promise<void> => {
    await api.delete(`/portfolio/${id}`);
  }
};

export default api;