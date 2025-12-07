// frontend/src/features/repor/components/ReportHeader.jsx

import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';

const STOCKIA_NEUTRAL_50 = '#F4F5F7'; // Fondo de la barra de pestañas
const STOCKIA_PRIMARY_600 = '#4360B6'; // Color azul para línea activa

// Enlaces que aparecen en la barra superior del Reporte (Pestañas de Módulos)
const MODULE_TABS = [
    // Nota: 'Reportes' es el título principal, 'Usuarios' es la pestaña activa en el diseño
    { label: 'Ventas', to: '/sales' },
    { label: 'Productos', to: '/products' },
    { label: 'Usuarios', to: '/users' }, 
];

const TabItem = ({ label, to }) => {
    // Definimos el path de Reports para asegurar que la pestaña Usuarios se active correctamente
    // cuando la URL es /reports/user-activity (ya que no tenemos la ruta /users/reportes)
    const { pathname } = useLocation();
    
    // Asumimos que la pestaña "Usuarios" se considera activa si la ruta es /reports/*
    // Si tu app tiene rutas específicas para cada pestaña (e.g. /users, /products), ajusta aquí:
    const isActive = label === 'Usuarios' ? pathname.startsWith('/reports') : pathname.startsWith(to);

    return (
        <NavLink
            to={to}
            className={`
                px-4 h-full flex items-center text-sm font-medium transition-colors
                relative
                font-['Roboto_Flex']
                ${isActive ? 'text-[#202326]' : 'text-gray-500 hover:text-gray-700'}
            `}
            style={{ fontWeight: isActive ? 500 : 400 }} // Semibold en activo
        >
            {label}
            {/* Indicador de pestaña activa (borde inferior azul) */}
            {isActive && (
                <div 
                    className="absolute bottom-0 left-0 w-full h-1" 
                    style={{ backgroundColor: STOCKIA_PRIMARY_600 }}
                ></div>
            )}
        </NavLink>
    );
};

export function ReportHeader() {
    return (
        <div className="flex flex-col border-b border-gray-100 bg-white">
            
            {/* 1. FILA SUPERIOR: Título del Módulo y Notificaciones */}
            <div 
                className="flex items-center justify-between px-6"
                style={{ height: '56px' }} // 56px de alto según tu diseño
            >
                {/* Título de la Sección */}
                <h1 className="text-xl font-semibold text-gray-800 font-['Roboto_Flex']">
                    Reportes
                </h1>

                {/* Ícono de Notificaciones */}
                <button 
                    className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
                    aria-label="Notificaciones"
                >
                    <Bell className="w-5 h-5" />
                </button>
            </div>

            {/* 2. FILA INFERIOR: Pestañas de Navegación de Módulos */}
            <nav 
                className="flex h-12 px-6 space-x-4"
                style={{ backgroundColor: STOCKIA_NEUTRAL_50 }} // Fondo gris claro (#F4F5F7)
            >
                {MODULE_TABS.map((tab) => (
                    <TabItem 
                        key={tab.to}
                        label={tab.label}
                        to={tab.to}
                    />
                ))}
            </nav>
        </div>
    );
}