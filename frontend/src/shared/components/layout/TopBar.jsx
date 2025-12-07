// frontend/src/shared/components/layout/TopBar.jsx (AJUSTE FINAL)

import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';

// Colores Stockia
const STOCKIA_NEUTRAL_50 = '#F4F5F7';
const STOCKIA_NEUTRAL_600_ACTIVE = '#545F66'; // Nota: Este color no se usa directamente aquí, sino el #436086 para la línea
const STOCKIA_NEUTRAL_950 = '#202326';

// ✅ ORDEN: Ventas → Productos → Usuarios
const MODULE_TABS = [
    { label: 'Ventas', to: '/sales' },
    { label: 'Productos', to: '/products' },
    { label: 'Usuarios', to: '/dev-reports/user-activity' },
];

const TabItem = ({ label, to }) => {
    const { pathname } = useLocation();
    const isActive = pathname.startsWith(to);

    return (
        <NavLink
            to={to}
            className={`
                h-full flex items-center text-sm font-medium transition-colors
                relative
                ${isActive ? 'text-[#202326]' : 'text-gray-500 hover:text-gray-700'}
            `}
            style={{
                width: '108px',      
                justifyContent: 'center', 
                // 🛑 CORRECCIÓN: Se añade padding-bottom para separar el texto de la línea activa.
                // Los 12px dan un buen espacio visual por encima del indicador de 4px.
                paddingBottom: '12px', 
            }}
        >
            {label}
            {isActive && (
                <div 
                    className="absolute bottom-0 left-0 w-full h-1"
                    // El color #436086 (Stockia Primary) es el correcto para la línea activa
                    style={{ backgroundColor: '#436086' }} 
                ></div>
            )}
        </NavLink>
    );
};

export function TopBar() {
    return (
        <header className="flex flex-col w-full shadow-sm sticky top-0 z-10 bg-white">
            
            {/* SECCIÓN PRINCIPAL */}
            <div 
                className="flex items-center justify-between px-6 py-2 border-b border-gray-100"
                style={{ height: '64px' }}
            >
                {/* LOGO STOKIA */}
                <div className="flex items-center">
                    <img 
                        src="/assets/stockia-nombre.svg" 
                        alt="Stokia Logo" 
                        className="h-10 w-auto max-w-[150px]"
                    />
                </div>

                {/* BOTÓN DE NOTIFICACIONES */}
                <div className="flex items-center">
                    <button 
                        className="flex items-center justify-center gap-2 text-gray-700 hover:bg-gray-50 transition-colors"
                        style={{
                            display: 'flex',
                            width: '143px',
                            minHeight: '36px',
                            padding: '7.5px 16px',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '8px',
                            borderRadius: '8px',
                            border: '1px solid #D4D4D4',
                            background: 'rgba(255, 255, 255, 0.10)',
                            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.10), 0 1px 2px -1px rgba(0, 0, 0, 0.10)'
                        }}
                        aria-label="Ver notificaciones"
                    >
                        <Bell className="w-4 h-4" />
                        <span className="text-sm font-medium">Notificaciones</span>
                    </button>
                </div>
            </div>

            {/* ✅ BARRA DE NAVEGACIÓN CENTRADA CON DIMENSIONES EXACTAS */}
            <div 
                className="flex items-center justify-center border-b border-gray-100"
                style={{ 
                    backgroundColor: STOCKIA_NEUTRAL_50,
                    width: '100%', 
                    height: '59px' 
                }}
            >
                {/* ✅ CONTENEDOR CENTRADO CON ANCHO ESPECÍFICO */}
                <nav 
                    className="flex items-center"
                    style={{ 
                        width: '601px', 
                        height: '100%',
                        justifyContent: 'center', 
                    }}
                >
                    {/* ✅ CONTENEDOR DE PESTAÑAS CON ANCHO ESPECÍFICO */}
                    <div 
                        className="flex"
                        style={{ 
                            width: '324px', 
                        }}
                    >
                        {MODULE_TABS.map((tab) => (
                            <TabItem 
                                key={tab.to}
                                label={tab.label}
                                to={tab.to}
                            />
                        ))}
                    </div>
                </nav>
            </div>
        </header>
    );
}