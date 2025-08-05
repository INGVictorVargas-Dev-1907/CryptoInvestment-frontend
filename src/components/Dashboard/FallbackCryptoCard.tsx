import React from 'react';
import { Minus } from 'lucide-react';
import type { Portfolio } from '../../types';

interface FallbackCryptoCardProps {
    item: Portfolio;
    onRemoveFromPortfolio: (symbol: string) => void;
}

/**
 * Componente visual para mostrar una criptomoneda del portafolio
 * que no tiene datos de precio disponibles.
 * Permite al usuario eliminarla del portafolio.
 */
export const FallbackCryptoCard: React.FC<FallbackCryptoCardProps> = ({
    item,
    onRemoveFromPortfolio
}) => {
    return (
        <div className="card bg-gray-100 border border-gray-300 p-4 rounded-md">
        <div className="flex items-center justify-between mb-4">
            <div>
            <h3 className="font-semibold text-gray-700">{item.symbol}</h3>
            <p className="text-sm text-gray-500">Datos no disponibles</p>
            </div>
            <button
            type="button"
            aria-label="Eliminar de portafolio"
            onClick={() => onRemoveFromPortfolio(item.symbol)}
            className="p-2 text-danger-500 hover:bg-danger-50 rounded-full transition-colors"
            >
            <Minus className="h-4 w-4" />
            </button>
        </div>
        <p className="text-sm text-gray-500">
            Esta criptomoneda está en tu portafolio pero no tiene datos de precio disponibles actualmente.
        </p>
        </div>
    );
};
