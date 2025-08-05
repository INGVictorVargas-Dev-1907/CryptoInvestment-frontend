import { Minus, Plus, TrendingDown, TrendingUp } from 'lucide-react';
import React from 'react';
import type { Cryptocurrency } from '../../types';

interface CryptoCardProps {
  crypto: Cryptocurrency;
  onAddToPortfolio: (symbol: string) => void;
  onViewChart: (symbol: string) => void;
  inPortfolio?: boolean;
  onRemoveFromPortfolio?: (symbol: string) => void;
}

/**
 * Componente visual que representa una tarjeta de criptomoneda.
 * Muestra precio, variaciones, volumen, capitalización y permite acciones como agregar al portafolio o ver gráficos.
 */
export const CryptoCard: React.FC<CryptoCardProps> = ({
  crypto,
  onAddToPortfolio,
  onViewChart,
  inPortfolio = false,
  onRemoveFromPortfolio
}) => {
  const { quote } = crypto;
  const priceChange24h = quote.USD.percent_change_24h;
  const isPositive = priceChange24h >= 0;

  /**
   * Formatea un valor numérico como moneda en USD.
   * Aplica precisión variable según el valor.
   * @param value - Valor numérico a formatear
   */
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: value < 1 ? 6 : 2
    }).format(value);
  };

  /**
   * Formatea un volumen numérico en notación abreviada (K, M, B).
   * @param value - Volumen en USD
   */
  const formatVolume = (value: number) => {
    if (value >= 1e9) {
      return `$${(value / 1e9).toFixed(2)}B`;
    } else if (value >= 1e6) {
      return `$${(value / 1e6).toFixed(2)}M`;
    } else if (value >= 1e3) {
      return `$${(value / 1e3).toFixed(2)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  return (
    <div className="card transition-shadow hover:shadow-darkHover cursor-pointer">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-600 font-bold text-sm">{crypto.symbol}</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{crypto.name}</h3>
            <p className="text-sm text-gray-500">{crypto.symbol}</p>
          </div>
        </div>
        
        {/* Botón de agregar o eliminar del portafolio */}
        <div className="flex space-x-2">
          {inPortfolio && onRemoveFromPortfolio ? (
            <button
              type="button"
              aria-label="Eliminar de portafolio"
              onClick={() => onRemoveFromPortfolio(crypto.symbol)}
              className="p-2 text-danger-500 hover:bg-danger-50 rounded-full transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              aria-label="Agregar al portafolio"
              onClick={() => onAddToPortfolio(crypto.symbol)}
              className="p-2 text-success-500 hover:bg-success-50 rounded-full transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      
      {/* Información financiera */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            {formatCurrency(quote.USD.price)}
          </span>
          <div className={`flex items-center space-x-1 ${
            isPositive ? 'text-success-500' : 'text-danger-500'
          }`}>
            {isPositive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span className="font-semibold">
              {Math.abs(priceChange24h).toFixed(2)}%
            </span>
          </div>
        </div>
        
        {/* Volumen y capitalización */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Volumen 24h</p>
            <p className="font-semibold">{formatVolume(quote.USD.volume_24h)}</p>
          </div>
          <div>
            <p className="text-gray-500">Cap. Mercado</p>
            <p className="font-semibold">{formatVolume(quote.USD.market_cap)}</p>
          </div>
        </div>
        
        {/* Variaciones porcentuales 1h y 7d */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">1h</p>
            <p className={`font-semibold ${
              quote.USD.percent_change_1h >= 0 ? 'text-success-500' : 'text-danger-500'
            }`}>
              {quote.USD.percent_change_1h.toFixed(2)}%
            </p>
          </div>
          <div>
            <p className="text-gray-500">7d</p>
            <p className={`font-semibold ${
              quote.USD.percent_change_7d >= 0 ? 'text-success-500' : 'text-danger-500'
            }`}>
              {quote.USD.percent_change_7d.toFixed(2)}%
            </p>
          </div>
        </div>

        <button
          onClick={() => onViewChart(crypto.symbol)}
          className="w-full mt-4 py-2 text-primary-500 border border-primary-500 rounded-md hover:bg-primary-50 transition-colors"
        >
          Ver Gráfico
        </button>
      </div>
    </div>
  );
};