import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { io, Socket } from 'socket.io-client';
import { cryptoAPI, portfolioAPI } from '../../services/api';
import type { Cryptocurrency, Portfolio } from '../../types';
import { CryptoCard } from './CryptoCard';
import { CryptoChart } from './CryptoChart';
import { FallbackCryptoCard } from './FallbackCryptoCard';
import { Header } from './Header';
import { SearchBar } from './SearchBar';

/**
 * Componente principal del dashboard.
 * Muestra el portafolio del usuario y criptomonedas destacadas.
 * Actualiza precios en tiempo real vía WebSocket.
 */
export const Dashboard: React.FC = () => {
  const [cryptocurrencies, setCryptocurrencies] = useState<Cryptocurrency[]>([]);
  const [portfolio, setPortfolio] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedChart, setSelectedChart] = useState<string | null>(null);
  const [showPortfolio, setShowPortfolio] = useState(true);
  const socketRef = useRef<Socket | null>(null);

  /**
   * Conexión al WebSocket para recibir actualizaciones de precios.
   * Carga inicial de datos del portafolio y criptomonedas.
   */
  useEffect(() => {
    const socket = io('http://localhost:3001');
    socketRef.current = socket;

    socket.on('priceUpdate', (data: Cryptocurrency[]) => {
      if (Array.isArray(data)) {
        setCryptocurrencies(data);
      } else {
        console.warn('WebSocket priceUpdate payload malformado:', data);
      }
    });

    loadInitialData();

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  /**
   * Carga inicial de criptomonedas y portafolio.
   * Muestra errores con toast y limpia estados si falla.
   */
  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [cryptoData, portfolioData] = await Promise.all([
        cryptoAPI.getCryptocurrencies(),
        portfolioAPI.getPortfolio()
      ]);

      if (Array.isArray(cryptoData)) setCryptocurrencies(cryptoData);
      if (Array.isArray(portfolioData)) setPortfolio(portfolioData);
    } catch (error) {
      console.error('Error al cargar datos iniciales:', error);
      toast.error('Error al cargar datos. Intenta nuevamente.');
      setCryptocurrencies([]);
      setPortfolio([]);
    } finally {
      setLoading(false);
    }
  };

  /**
   * agrega una criptomoneda al portafolio
   * muestra notificaciones con toast exito o error
   * @param symbol - simbolo de la criptomoneda
   */
  const handleAddToPortfolio = async (symbol: string) => {
    const alreadyExists = portfolio.some(p => p.symbol === symbol);
    if (alreadyExists) return;

    try {
      const newItem = await portfolioAPI.addToPortfolio(symbol, 1);
      if (newItem) {
        setPortfolio(prev => [...prev, newItem]);
        toast.success(`"${symbol}" fue agregado al portafolio`);
      } else {
        toast.error(`No se pudo agregar "${symbol}"`);
      }
    } catch (error) {
      console.error(`Error agregando ${symbol} al portafolio:`, error);
      toast.error(`Error al agregar "${symbol}" al portafolio`);
    }
  };

  /**
   * elimina una criptomoneda del porafolio
   * muestra notificaciones con toast de exito o error
   * @param symbol - simbolo de la criptomoneda
   */
  const handleRemoveFromPortfolio = async (symbol: string) => {
    const item = portfolio.find(p => p.symbol === symbol);
    if (!item) return;

    try {
      await portfolioAPI.removeFromPortfolio(item.id);
      setPortfolio(prev => prev.filter(p => p.id !== item.id));
      toast.success(`"${symbol}" fue eliminado del portafolio`);
    } catch (error) {
      console.error(`Error eliminando ${symbol} del portafolio:`, error);
      toast.error(`Error al eliminar "${symbol}" del portafolio`);
    }
  };

  const portfolioSymbols = portfolio.map(p => p.symbol);
  const portfolioCryptos = cryptocurrencies.filter(c => portfolioSymbols.includes(c.symbol));
  const missingCryptos = portfolio.filter(p =>
    !cryptocurrencies.some(c => c.symbol === p.symbol)
  );
  const otherCryptos = cryptocurrencies.filter(c => !portfolioSymbols.includes(c.symbol));

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando datos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <SearchBar
            onAddToPortfolio={handleAddToPortfolio}
            portfolio={portfolioSymbols}
          />
        </div>

        {/* Botón para mostrar/ocultar portafolio */}
        {(portfolioCryptos.length > 0 || missingCryptos.length > 0) && (
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setShowPortfolio(prev => !prev)}
              className="relative group px-4 py-2 bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 transition-colors"
            >
              {showPortfolio ? 'Ocultar' : 'Mostrar'} Portafolio
              <span className="absolute right-full ml-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-sm text-gray-600 transition-opacity">
                Ocultar portafolio
              </span>
            </button>
          </div>
        )}

        {/* Sección del portafolio */}
        {showPortfolio && (portfolioCryptos.length > 0 || missingCryptos.length > 0) && (
          <section className="mb-12">
            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-r-4 border-indigo-500 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span role="img" aria-label="portfolio">📊</span> Mi Portafolio
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {portfolioCryptos.map(crypto => (
                  <CryptoCard
                    key={crypto.id}
                    crypto={crypto}
                    onAddToPortfolio={handleAddToPortfolio}
                    onViewChart={setSelectedChart}
                    inPortfolio
                    onRemoveFromPortfolio={handleRemoveFromPortfolio}
                  />
                ))}
                {missingCryptos.map(item => (
                  <FallbackCryptoCard
                    key={item.id}
                    item={item}
                    onRemoveFromPortfolio={handleRemoveFromPortfolio}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Sección de criptos destacadas */}
        <section>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-r-4 border-yellow-500 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span role="img" aria-label="top cryptos">🚀</span> Top Criptomonedas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {otherCryptos.slice(0, 20).map(crypto => (
                <CryptoCard
                  key={crypto.id}
                  crypto={crypto}
                  onAddToPortfolio={handleAddToPortfolio}
                  onViewChart={setSelectedChart}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {selectedChart && (
        <CryptoChart symbol={selectedChart} onClose={() => setSelectedChart(null)} />
      )}
    </div>
  );
};
