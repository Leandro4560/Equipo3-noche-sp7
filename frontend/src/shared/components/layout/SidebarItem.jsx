// frontend/src/shared/components/layout/SidebarItem.jsx

import React from 'react';
import { Link } from 'react-router-dom';

// Colores Stockia
const STOCKIA_PRIMARY_600 = '#4360B6';

export function SidebarItem({ link, isActive }) {

    // ACTIVO: Fondo azul oscuro, texto e ícono blancos.
    // INACTIVO: Fondo transparente, texto gris oscuro, hover en gris muy claro.
    const linkClasses = isActive
        ? "text-white shadow-md rounded-lg" 
        : "text-gray-800 hover:bg-gray-100 rounded-lg"; 

    // Estilo en línea para el color azul del activo
    const activeStyle = isActive 
        ? { 
            backgroundColor: STOCKIA_PRIMARY_600, 
        } 
        : {};

    // Estilo del ícono (se vuelve blanco cuando el ítem está activo)
    const iconColor = isActive ? "text-white" : "text-gray-500"; 

    return (
        <Link 
            to={link.path} 
            className={`
                flex items-center px-3 py-2 transition-colors duration-150 ease-in-out
                font-medium text-sm font-['Roboto_Flex']
                ${linkClasses}
            `}
            style={activeStyle}
        >
            {/* Ícono */}
            <link.icon className={`w-5 h-5 mr-3 ${iconColor}`} />
            {/* Texto */}
            {link.label}
        </Link>
    );
}