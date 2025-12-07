// frontend/src/shared/components/layout/TopBar.jsx

import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Bell, User } from 'lucide-react';

// Colores Stockia (basados en las imágenes)
const STOCKIA_NEUTRAL_50 = '#F4F5F7'; // Fondo de la barra
const STOCKIA_NEUTRAL_600_ACTIVE = '#545F66'; // Texto de pestañas activas
const STOCKIA_NEUTRAL_950 = '#202326'; // Texto oscuro

// Enlaces que aparecen en la barra superior (Pestañas de Módulos)
const MODULE_TABS = [
    { label: 'Ventas', to: '/sales' },
    { label: 'Productos', to: '/products' },
    { label: 'Usuarios', to: '/users' }, // Asumimos esta ruta para el ejemplo
];

const TabItem = ({ label, to }) => {
    const { pathname } = useLocation();
    
    // La pestaña está activa si la ruta comienza con el 'to'
    const isActive = pathname.startsWith(to);

    return (
        <NavLink
            to={to}
            className={`
                px-4 h-full flex items-center text-sm font-medium transition-colors
                relative
                ${isActive ? 'text-[#202326]' : 'text-gray-500 hover:text-gray-700'}
            `}
        >
            {label}
            {/* Indicador de pestaña activa (borde inferior azul) */}
            {isActive && (
                <div 
                    className="absolute bottom-0 left-0 w-full h-1 bg-blue-600" 
                    style={{ backgroundColor: '#4360B6' }} // Stockia Primary/600
                ></div>
            )}
        </NavLink>
    );
};

export function TopBar() {
    // Nota: El título 'DESARROLLO - Reporte de Usuarios' se ve en las imágenes
    const currentTitle = "DESARROLLO - Reporte de Usuarios";

    return (
        // Contenedor principal: Altura fija (h-20 o h-16, usamos h-16 para coincidir con el logo)
        // Fondo blanco (bg-white) y borde inferior gris claro.
        <header className="flex flex-col w-full shadow-sm sticky top-0 z-10 bg-white">
            
            {/* 1. SECCIÓN PRINCIPAL (Título y Acciones) */}
            <div 
                className="flex items-center justify-between px-6 py-2 border-b border-gray-100"
                style={{ height: '64px' }} // Altura fija de 64px vista en las imágenes
            >
                {/* Título de Desarrollo */}
                <h1 className="text-xl font-semibold text-blue-700 truncate">
                    {currentTitle}
                </h1>

                {/* Íconos de Notificaciones y Perfil */}
                <div className="flex items-center space-x-4">
                    <button 
                        className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
                        aria-label="Notificaciones"
                    >
                        <Bell className="w-5 h-5" />
                    </button>
                    <div 
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600"
                        title="Perfil de Usuario"
                    >
                        U
                    </div>
                </div>
            </div>

            {/* 2. BARRA DE NAVEGACIÓN SECUNDARIA (Pestañas de Módulos) */}
            <nav 
                className="flex h-12 px-6 border-b border-gray-100 space-x-4"
                style={{ backgroundColor: STOCKIA_NEUTRAL_50 }} // Fondo gris claro
            >
                {MODULE_TABS.map((tab) => (
                    <TabItem 
                        key={tab.to}
                        label={tab.label}
                        to={tab.to}
                    />
                ))}
            </nav>
        </header>
    );
}