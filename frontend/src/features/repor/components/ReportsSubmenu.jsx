// frontend/src/features/repor/components/ReportsSubmenu.jsx

import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingCart, Package, Percent, BrainCircuit, FileText, Users, Truck, UserCog, Settings } from 'lucide-react';

const reportItems = [
    // ✅ SECUENCIA EXACTA - SIN DESCRIPCIONES
    { name: 'Inicio', icon: Home, to: '/dev-reports/inicio' },
    { name: 'Ventas', icon: ShoppingCart, to: '/dev-reports/ventas' },
    { name: 'Productos', icon: Package, to: '/dev-reports/productos' },
    { name: 'Descuentos', icon: Percent, to: '/dev-reports/descuentos' },
    { name: 'Predicciones de IA', icon: BrainCircuit, to: '/dev-reports/predicciones-ia' },
    { name: 'Reportes', icon: FileText, to: '/dev-reports/reportes' },
    { name: 'Clientes', icon: Users, to: '/dev-reports/clientes' },
    { name: 'Proveedores', icon: Truck, to: '/dev-reports/proveedores' },
    { name: 'Gestión de Usuarios', icon: UserCog, to: '/dev-reports/user-activity' },
    { name: 'Administrador', icon: Settings, to: '/dev-reports/administrador' },
];

const ReportsSubmenu = () => {
    return (
        <div className="w-[250px] border-r border-gray-200 bg-white p-4 flex flex-col min-h-full">
            
            {/* ✅ SIN HEADER - Solo el contenido del submenu */}
            
            {/* ✅ Navegación Principal - SIN DESCRIPCIONES */}
            <nav className="space-y-1">
                {reportItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                        <NavLink
                            key={item.name}
                            to={item.to}
                            className={({ isActive }) => 
                                `group flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ease-in-out ${
                                    isActive
                                        ? 'bg-[#F4F5F7] text-gray-800 border-l-4 border-l-[#436086] shadow-sm'
                                        : 'text-gray-600 hover:bg-[#436086] hover:text-white'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {/* Icono */}
                                    <div className="flex-shrink-0 mr-3">
                                        <IconComponent 
                                            className={`w-4 h-4 transition-colors duration-200 ${
                                                isActive 
                                                    ? 'text-[#436086]' 
                                                    : 'text-gray-500 group-hover:text-white'
                                            }`}
                                        />
                                    </div>
                                    
                                    {/* Solo el nombre */}
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-medium leading-tight truncate">
                                            {item.name}
                                        </div>
                                    </div>
                                </>
                            )}
                        </NavLink>
                    );
                })}
            </nav>
            
            {/* Espaciador */}
            <div className="flex-1"></div>
        </div>
    );
};

export default ReportsSubmenu;