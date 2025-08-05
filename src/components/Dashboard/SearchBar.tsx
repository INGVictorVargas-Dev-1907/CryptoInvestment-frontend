import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { cryptoAPI } from '../../services/api';
import type { Cryptocurrency } from '../../types';
import toast from 'react-hot-toast';

interface SearchBarProps {
  onAddToPortfolio: (symbol: string) => void;
  portfolio: string[];
}

/**
 * Componente de búsqueda de criptomonedas.
 * Permite buscar por nombre o símbolo y agregar al portafolio.
 * Implementa debounce, validación contra duplicados y cierre automático.
 */
export const SearchBar: React.FC<SearchBarProps> = ({ onAddToPortfolio, portfolio }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Cryptocurrency[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  /**
   * Ejecuta búsqueda con debounce de 300ms.
   * Filtra resultados sin cotización en USD.
   */
  useEffect(() => {
    let isCancelled = false;

    const searchCrypto = async () => {
      if (query.length < 2) {
        setResults([]);
        setShowResults(false);
        return;
      }

      setLoading(true);
      try {
        const data = await cryptoAPI.searchCryptocurrencies(query);
        const filtered = data.filter(crypto => crypto.quote?.USD);
        if (!isCancelled) {
          setResults(filtered);
          setShowResults(true);
        }
      } catch (error) {
        console.error('Error searching cryptocurrencies:', error);
        if (!isCancelled) {
          setResults([]);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    const debounceTimer = setTimeout(searchCrypto, 300);
    return () => {
      clearTimeout(debounceTimer);
      isCancelled = true;
    };
  }, [query]);

  /**
   * Cierra el dropdown si se hace clic fuera del componente.
   */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowResults(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAddCrypto = (symbol: string) => {
    if (portfolio.includes(symbol)) {
      toast.error(`"${symbol}" ya está en tu portafolio`);
      return;
    }

    onAddToPortfolio(symbol);
    setQuery('');
    setShowResults(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && results.length > 0) {
      handleAddCrypto(results[0].symbol);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Buscar criptomonedas..."
          className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        {query && (
          <button
            type="button"
            aria-label="Limpiar búsqueda"
            onClick={() => {
              setQuery('');
              setShowResults(false);
            }}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Espacio para que el dropdown no tape */}
      <div className="mt-2">
        {showResults && (
          <div className="relative z-10 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto animate-fade-slide">
            {loading ? (
              <div className="p-4 text-center text-gray-500">Buscando...</div>
            ) : results.length > 0 ? (
              results.map((crypto) => (
                <div
                  key={crypto.id}
                  className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                  onClick={() => handleAddCrypto(crypto.symbol)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-bold text-xs">{crypto.symbol}</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{crypto.name}</div>
                        <div className="text-sm text-gray-500">{crypto.symbol}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        ${crypto.quote?.USD?.price?.toFixed(4) ?? 'N/A'}
                      </div>
                      <div
                        className={`text-sm ${
                          (crypto.quote?.USD?.percent_change_24h ?? 0) >= 0
                            ? 'text-success-500'
                            : 'text-danger-500'
                        }`}
                      >
                        {crypto.quote?.USD?.percent_change_24h !== undefined
                          ? `${crypto.quote.USD.percent_change_24h.toFixed(2)}%`
                          : 'N/A'}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500">No se encontraron resultados</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
