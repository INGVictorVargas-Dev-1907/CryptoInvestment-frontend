import { X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { cryptoAPI } from '../../services/api';
import type { Candlestick, PriceHistory } from '../../types';

interface CryptoChartProps {
  symbol: string;
  onClose: () => void;
}

/**
 * Componente modal que muestra gráficos interactivos de una criptomoneda.
 * Permite seleccionar tipo de gráfico, período, y aplicar zoom con scroll.
 */
export const CryptoChart: React.FC<CryptoChartProps> = ({ symbol, onClose }) => {
  const [lineData, setLineData] = useState<PriceHistory[]>([]);
  const [candlestickData, setCandlestickData] = useState<Candlestick[]>([]);
  const [period, setPeriod] = useState('24h');
  const [chartType, setChartType] = useState<'line' | 'bar' | 'candlestick'>('line');
  const [loading, setLoading] = useState(true);

  const [startIndex, setStartIndex] = useState(0);
  const [endIndex, setEndIndex] = useState(0);
  const chartContainerRef = useRef<HTMLDivElement>(null);

  /**
   * Fetch de datos históricos según tipo de gráfico y período.
   * Actualiza el estado y el rango visualizado.
   */
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let history;
        if (chartType === 'candlestick') {
          history = await cryptoAPI.getCandlestickData(symbol, period);
          setCandlestickData(history);
        } else {
          history = await cryptoAPI.getPriceHistory(symbol, period);
          setLineData(history);
        }
        setStartIndex(Math.max(0, history.length - 100));
        setEndIndex(history.length);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [symbol, period, chartType]);

  /**
   * Manejador de scroll para aplicar zoom en el gráfico.
   * Calcula el nuevo rango visualizado.
   */
  const handleWheel = (e: WheelEvent) => {
    // Aquí usamos WheelEvent en lugar de React.WheelEvent
    e.preventDefault();
    const dataLength = chartType === 'candlestick' ? candlestickData.length : lineData.length;
    if (dataLength <= 0) return;

    const zoomStep = Math.max(1, Math.floor((endIndex - startIndex) / 10));
    let newStartIndex = startIndex;
    let newEndIndex = endIndex;

    if (e.deltaY > 0) { // Scroll hacia abajo (zoom out)
      newStartIndex = Math.max(0, startIndex - zoomStep);
      newEndIndex = Math.min(dataLength, endIndex + zoomStep);
    } else { // Scroll hacia arriba (zoom in)
      if (endIndex - startIndex > zoomStep * 2) {
        newStartIndex = Math.min(endIndex - zoomStep, startIndex + zoomStep);
        newEndIndex = endIndex - zoomStep;
      }
    }
    
    if (newEndIndex > newStartIndex) {
        setStartIndex(newStartIndex);
        setEndIndex(newEndIndex);
    }
  };

  /**
   * Añade el event listener para scroll con `passive: false`.
   */
  useEffect(() => {
    const chartContainer = chartContainerRef.current;
    if (chartContainer) {
      // Añadir el oyente de eventos con `passive: false`
      chartContainer.addEventListener('wheel', handleWheel, { passive: false });
      
      // Función de limpieza para eliminar el oyente cuando el componente se desmonte
      return () => {
        chartContainer.removeEventListener('wheel', handleWheel);
      };
    }
  }, [handleWheel]); // Se re-ejecuta si la función handleWheel cambia

  const formatTooltipValue = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: value < 1 ? 8 : 2
    }).format(value);
  };

  const formatYAxisTick = (value: number) => {
    const options: Intl.NumberFormatOptions = {
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    };
    if (value < 0.01) {
      options.maximumFractionDigits = 10;
    } else if (value < 1) {
      options.maximumFractionDigits = 8;
    } else if (value < 10) {
      options.maximumFractionDigits = 7;
    }
    return new Intl.NumberFormat('en-US', options).format(value);
  };
  
  const displayedLineData = lineData.slice(startIndex, endIndex).map(item => ({
    timestamp: new Date(item.timestamp).toLocaleString(),
    price: item.price
  }));

  const displayedCandlestickData = candlestickData.slice(startIndex, endIndex).map(item => ({
    timestamp: new Date(item.timestamp).toLocaleString(),
    open: item.open,
    high: item.high,
    low: item.low,
    close: item.close,
  }));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="chart-title"
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 id="chart-title" className="text-2xl font-bold text-gray-900">
              Gráfico de {symbol}
            </h2>
            <button
              type="button"
              aria-label="Cerrar gráfico"
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex space-x-2 mt-4 items-center">
            {['1h', '24h', '7d', '30d'].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  period === p
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {p}
              </button>
            ))}
            <label htmlFor="chartType" className="sr-only">Tipo de gráfico</label>
            <select
              id="chartType"
              aria-label="Tipo de gráfico"
              value={chartType}
              onChange={(e) => setChartType(e.target.value as 'line' | 'bar' | 'candlestick')}
              className="px-2 py-1 rounded-md text-sm border border-gray-300 bg-white text-gray-700"
            >
              <option value="line">Línea</option>
              <option value="bar">Barras</option>
              <option value="candlestick">Velas</option>
            </select>
          </div>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-gray-500">Cargando datos...</div>
            </div>
          ) : (
            
            <div className="h-64 sm:h-80" ref={chartContainerRef}>
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'line' ? (
                  <LineChart data={displayedLineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} interval="preserveStartEnd" />
                    <YAxis
                        tick={{ fontSize: 12 }}
                        domain={['dataMin * 0.95', 'dataMax * 1.05']}
                        tickFormatter={formatYAxisTick}
                        width={100}
                    />
                    <Tooltip formatter={(value: number) => [formatTooltipValue(value), 'Precio']} labelStyle={{ color: '#374151' }} />
                    <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  </LineChart>
                ) : chartType === 'bar' ? (
                  <BarChart data={displayedLineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} interval="preserveStartEnd" />
                    <YAxis
                        tick={{ fontSize: 12 }}
                        domain={['dataMin * 0.95', 'dataMax * 1.05']}
                        tickFormatter={formatYAxisTick}
                        width={100}
                    />
                    <Tooltip formatter={(value: number) => [formatTooltipValue(value), 'Precio']} labelStyle={{ color: '#374151' }} />
                    <Bar dataKey="price" fill="#3b82f6" />
                  </BarChart>
                ) : (
                  <BarChart data={displayedCandlestickData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} interval="preserveStartEnd" />
                    <YAxis
                        tick={{ fontSize: 12 }}
                        domain={['dataMin', 'dataMax']}
                        tickFormatter={formatYAxisTick}
                        width={100}
                    />
                    <Tooltip 
                        formatter={(value: number, name: string) => [formatTooltipValue(value), name]} 
                        labelStyle={{ color: '#374151' }} 
                    />
                    <Bar dataKey="open" name="Apertura" fill="#4CAF50" />
                    <Bar dataKey="close" name="Cierre" fill="#F44336" />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};