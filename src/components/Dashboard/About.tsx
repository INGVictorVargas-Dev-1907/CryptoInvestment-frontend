import React, { useState } from 'react';
import { AboutCarousel, items } from './AboutCarousel';
import { Header } from './Header';

/**
 * Componente de página informativa "Acerca de".
 * Presenta las funcionalidades clave de la plataforma CryptoInvestment,
 * incluyendo un carrusel visual y secciones descriptivas.
 */
export const About: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const totalSlides = items.length; // Obtiene el número total de diapositivas

    /**
   * Avanza al siguiente slide del carrusel.
   * Reinicia al primer slide si está en el último.
   */
    const handleNext = () => {
        setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    };

    /**
   * Retrocede al slide anterior del carrusel.
   * Vuelve al último slide si está en el primero.
   */
    const handlePrev = () => {
        setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
    };

    return (
        <>
            <Header />
            <main className="max-w-4xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Acerca de CryptoInvestment</h1>
                <p className="text-gray-700 text-lg mb-6">
                    CryptoInvestment es una plataforma moderna para visualizar, gestionar y analizar tu portafolio de criptomonedas
                    con una experiencia profesional, accesible y clara.
                </p>

                <AboutCarousel
                    currentSlide={currentSlide}
                    onNext={handleNext}
                    onPrev={handlePrev}
                    onSelectSlide={(index) => setCurrentSlide(index)}
                />

                <main className="max-w-4xl mx-auto px-4 py-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Acerca de CryptoInvestment</h1>
                    <p className="text-gray-700 text-lg mb-6">
                        CryptoInvestment es una plataforma moderna para visualizar, gestionar y analizar tu portafolio de criptomonedas
                        con una experiencia profesional, accesible y clara.
                    </p>
                    
                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">🔍 Búsqueda inteligente</h2>
                    <p className="text-gray-600 mb-4">
                        Puedes buscar cualquier criptomoneda disponible en la app mediante una barra de búsqueda optimizada.
                        La interfaz previene duplicados y te permite agregar activos a tu portafolio con tan solo un clic.
                    </p>
                    
                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">📊 Visualización de gráficos</h2>
                    <p className="text-gray-600 mb-4">
                        Cada criptomoneda cuenta con gráficos interactivos de línea y de barras. Puedes seleccionar el tipo de gráfico
                        y el rango de tiempo que deseas visualizar: <strong>1 hora, 24 horas, 7 días o 30 días</strong>. Esto te permite
                        analizar tendencias y tomar decisiones informadas.
                    </p>
                        
                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">💼 Gestión de portafolio</h2> <p className="text-gray-600 mb-4">
                        Tu portafolio se actualiza en tiempo real y muestra el estado actual de cada activo. La app incluye feedback visual
                        inmediato para acciones exitosas, duplicados o errores, asegurando una experiencia transparente y controlable.
                    </p>
                    
                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">⚙️ Tecnologías utilizadas</h2>
                    <ul className="list-disc list-inside text-gray-600 mb-4">
                        <li>React + TypeScript</li>
                        <li>TailwindCSS para estilos responsivos</li>
                        <li>Socket.IO para datos en tiempo real</li>
                        <li>Recharts y lightweight-charts para visualización</li>
                        <li>Validación con Zod y documentación automática con Swagger</li>
                    </ul>
                    
                    <p className="text-gray-600">
                        CryptoInvestment está diseñada para ser portable entre entornos, accesible para todos los usuarios y lista para producción
                        con una arquitectura limpia y documentada.
                    </p>
                </main>
            </main>
        </>
    );
};