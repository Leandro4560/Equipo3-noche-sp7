// frontend/src/features/repor/components/ReportsSubmenuItem.jsx (AJUSTADO)

import React from 'react';
import { NavLink } from 'react-router-dom';

const ReportsSubmenuItem = ({ to, label, description }) => {
    
    // Clases base para padding, redondeo y transición
    const baseClasses = "flex flex-col p-3 rounded-md transition duration-150 ease-in-out cursor-pointer relative";
    
    // Estado Activo: Fondo sutil, fuente negrita y la línea vertical a la izquierda
    const activeClasses = "bg-gray-100 border-l-4 border-l-[#436086] font-semibold"; 
    
    // Estado Inactivo: Fondo transparente, hover sutil
    const inactiveClasses = "text-gray-700 hover:bg-gray-50 border-l-4 border-l-transparent"; 

    return (
        <NavLink 
            to={to} 
            className={({ isActive }) => 
                `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
            }
        >
            {/* Título (Actividad de Usuarios) */}
            <span className={`text-base leading-snug ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>
                {label}
            </span>
            
            {/* Descripción (Registros de acciones del sistema) */}
            <span className={`text-xs mt-0.5 leading-snug ${isActive ? 'text-gray-600' : 'text-gray-500'}`}>
                {description}
            </span>
        </NavLink>
    );
};