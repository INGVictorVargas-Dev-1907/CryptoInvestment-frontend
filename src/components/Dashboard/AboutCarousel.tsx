import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useEffect } from 'react';
import busquedaImage from '../../assets/busqueda.png';
import cryptoImage from '../../assets/crypto.png';
import crypto1Image from '../../assets/crypto1.png';
import crypto2Image from '../../assets/crypto2.png';
import dashboardImage from '../../assets/dashboard.png';
import graficosImage from '../../assets/grafico.png';
import graficos1Image from '../../assets/grafico2.png';
import grafico2Image from '../../assets/grafico3.png';
import portafolioImage from '../../assets/portafolio.png';

interface CarouselItem {
    title: string;
    description: string;
    image: string | null;
    renderIcon: () => JSX.Element;
    }

interface AboutCarouselProps {
    currentSlide: number;
    onNext: () => void;
    onPrev: () => void;
    onSelectSlide: (index: number) => void;
}

/**
 * Representacion de los items del carousel
 * Cada ítem representa una funcionalidad visual de la app
 * cada item tiene su respectiva imagen, tutulo, descripcion
 */
export const items: CarouselItem[] = [
    {
        title: '📊 🔍 💼 Dashboard Principal',
        description:
        'Puedes ver una imagen de como se ve la barra de navegación, una barra de búsqueda, una portafolio con ciptomonedas agregadad a el ..',
        image: dashboardImage,
        renderIcon: () => <span className="text-4xl">🔍</span>,
    },
    {
        title: '🔍 Búsqueda inteligente',
        description:
        'Puedes buscar cualquier criptomoneda disponible en la app mediante una barra de búsqueda optimizada...',
        image: busquedaImage,
        renderIcon: () => <span className="text-4xl">🔍</span>,
    },
    {
        title: '💼 Gestión de portafolio',
        description:
        'Tu portafolio se actualiza en tiempo real y muestra el estado actual de cada activo...',
        image: portafolioImage,
        renderIcon: () => <span className="text-4xl">💼</span>,
    },
    {
        title: '📊 Visualización de gráfico de lineas',
        description:
        'Cada criptomoneda cuenta con gráficos interactivos de línea, de barras y de velas...',
        image: graficosImage,
        renderIcon: () => <span className="text-4xl">📊</span>,
    },
    {
        title: '📊 Visualización de gráfico de barras',
        description:
        'Cada criptomoneda cuenta con gráficos interactivos de línea, de barras y de velas...',
        image: graficos1Image,
        renderIcon: () => <span className="text-4xl">📊</span>,
    },
    {
        title: '📊 Visualización de gráfico de velas',
        description:
        'Cada criptomoneda cuenta con gráficos interactivos de línea, de barras y de velas...',
        image: grafico2Image,
        renderIcon: () => <span className="text-4xl">📊</span>,
    },
    {
        title: '📊 Visualización de las Criptomonedas mas recientes',
        description:
        'Cada criptomoneda cuenta con sus datos como ves aqui, ademas el precio se actualiza constantemente...',
        image: cryptoImage,
        renderIcon: () => <span className="text-4xl">📊</span>,
    },
    {
        title: '📊 Visualización de las Criptomonedas mas recientes',
        description:
        'Cada criptomoneda cuenta con sus datos como ves aqui, ademas el precio se actualiza constantemente...',
        image: crypto1Image,
        renderIcon: () => <span className="text-4xl">📊</span>,
    },
    {
        title: '📊 Visualización de las Criptomonedas mas recientes',
        description:
        'Cada criptomoneda cuenta con sus datos como ves aqui, ademas el precio se actualiza constantemente...',
        image: crypto2Image,
        renderIcon: () => <span className="text-4xl">📊</span>,
    },
    {
        title: '⚙️ Tecnologías utilizadas',
        description:
        'CryptoInvestment está diseñada para ser portable entre entornos...',
        image: null,
        renderIcon: () => <span className="text-4xl">⚙️</span>,
    },
];

/**
 * Componente de carrusel visual para mostrar funcionalidades de CryptoInvestment.
 * Cada slide incluye imagen, ícono, título y descripción.
 * El carrusel avanza automáticamente y permite navegación manual.
 */
export const AboutCarousel: React.FC<AboutCarouselProps> = ({
    currentSlide,
    onNext,
    onPrev,
    onSelectSlide,
}) => {
    /**
   * Efecto que activa el autoavance del carrusel cada 6 segundos.
   * Se limpia al desmontar el componente.
   */
    useEffect(() => {
        const timer = setInterval(() => {
        onNext();
        }, 6000);
        return () => clearInterval(timer);
    }, [onNext]);

    return (
        <div className="relative overflow-hidden rounded-xl shadow-lg bg-gray-100 p-8 my-8 h-[600px] flex items-center justify-center">
        <button
            onClick={onPrev}
            className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full bg-white bg-opacity-50 hover:bg-opacity-75 transition-colors z-10"
            aria-label="Diapositiva anterior"
        >
            <ChevronLeft className="h-6 w-6 text-gray-800" />
        </button>
        <div 
            className="flex transition-transform duration-500 ease-in-out w-full"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
            {items.map((item, index) => (
            <div key={index} className="w-full flex-shrink-0">
                <div className="flex flex-col items-center text-center p-4 h-full justify-center">
                {item.image && (
                    <img
                    src={item.image}
                    alt={`Imagen de la funcionalidad: ${item.title}`}
                    className="w-full max-w-2xl h-auto rounded-xl shadow-md mb-6"
                    />
                )}
                {/* Renderiza el ícono solo si no hay imagen.
                    Esto es lo que estaba mal. Se renderizaban juntos. */}
                {/* La solución es renderizarlo siempre, o mover el renderIcon a otro lugar
                    para que la imagen no lo ocupe */}
                
                {/* Corrección: mostrar el ícono y la imagen por separado, sin que se estorben */}
                {/* Tu ícono debe mostrarse siempre */}
                <div className="mb-4">{item.renderIcon()}</div>
                
                <h2 className="text-2xl font-semibold text-gray-800 mt-2 mb-2">{item.title}</h2>
                <p className="text-gray-600 px-4">{item.description}</p>
                {item.title.includes('Tecnologías') && (
                    <ul className="list-disc list-inside text-gray-600 mt-4 mb-4 text-left">
                    <li>React + TypeScript</li>
                    <li>TailwindCSS para estilos responsivos</li>
                    <li>Socket.IO para datos en tiempo real</li>
                    <li>Recharts y lightweight-charts para visualización</li>
                    <li>Validación con Zod y documentación automática con Swagger</li>
                    </ul>
                )}
                </div>
            </div>
            ))}
        </div>
        <button
            onClick={onNext}
            className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full bg-white bg-opacity-50 hover:bg-opacity-75 transition-colors z-10"
            aria-label="Siguiente diapositiva"
        >
            <ChevronRight className="h-6 w-6 text-gray-800" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {items.map((_, index) => (
            <button
                key={index}
                onClick={() => onSelectSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === index ? 'bg-primary-500' : 'bg-gray-400 hover:bg-gray-500'
                }`}
                aria-label={`Ir a la diapositiva ${index + 1}`}
            ></button>
            ))}
        </div>
        </div>
    );
};