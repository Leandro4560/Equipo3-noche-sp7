// frontend/src/features/repor/components/ReportsSubmenu.jsx

import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingCart, Package, Percent, BrainCircuit, FileText, Users, Truck, UserCog, Settings } from 'lucide-react';

// ITEMS PRINCIPALES DE NAVEGACIÓN
const reportItems = [
    { name: 'Inicio', icon: Home, to: '/dev-reports/inicio' },
    { name: 'Ventas', icon: ShoppingCart, to: '/dev-reports/ventas' },
    { name: 'Productos', icon: Package, to: '/dev-reports/productos' },
    { name: 'Descuentos', icon: Percent, to: '/dev-reports/descuentos' },
    { name: 'Predicciones de IA', icon: BrainCircuit, to: '/dev-reports/predicciones-ia' },
    { name: 'Reportes', icon: FileText, to: '/dev-reports/reportes' },
    { name: 'Clientes', icon: Users, to: '/dev-reports/clientes' },
    { name: 'Proveedores', icon: Truck, to: '/dev-reports/proveedores' },
    { name: 'Gestión de Usuarios', icon: UserCog, to: '/dev-reports/user-activity' },
];

// ITEMS DEL FOOTER (ANCLADOS ABAJO)
const footerItems = [
    { name: 'Administrador', icon: Settings, to: '/dev-reports/administrador' },
];

const ReportsSubmenu = () => {
    
    // Función para renderizar el ítem del menú
    const renderMenuItem = (item) => {
        const IconComponent = item.icon;
        return (
            <NavLink
                key={item.name + item.to}
                to={item.to}
                className={({ isActive }) => 
                    `group flex items-center px-4 py-4 rounded-none transition-all duration-200 ease-in-out ${
                        isActive
                            ? 'bg-[#436086] text-white font-medium' // ESTILO FIGMA: Fondo Azul Sólido
                            : 'text-gray-600 hover:bg-[#436086] hover:text-white' // Hover Azul Sólido
                    }`
                }
            >
                {({ isActive }) => (
                    <>
                        {/* Icono */}
                        <div className="flex-shrink-0 mr-3">
                            <IconComponent 
                                className={`w-5 h-5 transition-colors duration-200 ${
                                    isActive 
                                        ? 'text-white'
                                        : 'text-gray-500 group-hover:text-white'
                                }`}
                            />
                        </div>
                        
                        {/* Nombre del Ítem */}
                        <div className="flex-1 min-w-0">
                            <div className={`text-base leading-tight truncate ${isActive ? 'font-medium' : ''}`}>
                                {item.name}
                            </div>
                        </div>
                    </>
                )}
            </NavLink>
        );
    };


    return (
        // CONTENEDOR PRINCIPAL: h-full y flex-col son cruciales para el anclaje del footer.
        <div className="w-[250px] border-r border-gray-200 bg-white flex flex-col h-full flex-shrink-0">
            
            {/* 1. SECCIÓN DE NAVEGACIÓN PRINCIPAL (ITEMS ARRIBA) */}
            <nav className="space-y-1 p-4">
                {reportItems.map(renderMenuItem)}
            </nav>
            
            {/* 2. ESPACIADOR: TOMA TODO EL ESPACIO RESTANTE */}
            <div className="flex-1"></div> 
            
            {/* 3. SECCIÓN DE FOOTER (ITEM ANCLADO ABAJO) */}
            {/* 🛑 CORRECCIÓN FINAL: Usamos mt-20 para una separación grande y estable. */}
            <nav className="space-y-1 p-4 pt-0 mt-20"> 
                 {footerItems.map(renderMenuItem)}
            </nav>
        </div>
    );
};

export default ReportsSubmenu;