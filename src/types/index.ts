/**
 * Representa un usuario autenticado en la aplicación.
 */
export interface User {
  id: number;
  email: string;
  name: string;
}

/**
 * Representa una criptomoneda con cotización en USD.
 */
export interface Cryptocurrency {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  quote: {
    USD: {
      price: number;
      percent_change_1h: number;
      percent_change_24h: number;
      percent_change_7d: number;
      volume_24h: number;
      market_cap: number;
      last_updated: string;
    };
  };
}

/**
 * Registro histórico de precios de una criptomoneda.
 */
export interface PriceHistory {
  id: number;
  symbol: string;
  price: number;
  timestamp: Date;
}

/**
 * Representa un activo dentro del portafolio del usuario.
 */
export interface Portfolio {
  id: number;
  userId: number;
  symbol: string;
  amount: number;
  createdAt: Date;
}

/**
 * Estructura del contexto global de autenticación.
 * Proporciona funciones y estado para login, registro y logout.
 */
export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

/**
 * Datos de velas japonesas (OHLC) para gráficos financieros.
 */
export interface Candlestick {
  timestamp: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}