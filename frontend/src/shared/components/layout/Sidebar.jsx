// frontend/src/shared/components/layout/Sidebar.jsx

import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
    Home, Package, ShoppingCart, Users, Truck, Tag, Brain, BarChart3, UserCog 
} from 'lucide-react';
import { SidebarItem } from './SidebarItem'; 

const SIDEBAR_LINKS = [
    { label: 'Inicio', path: '/home', icon: Home },
    { label: 'Ventas', path: '/sales', icon: ShoppingCart },
    { label: 'Productos', path: '/products', icon: Package },
    { label: 'Descuentos', path: '/discounts', icon: Tag },
    { label: 'Predicciones de IA', path: '/predictions-IA', icon: Brain },
    { label: 'Reportes', path: '/reports', icon: BarChart3 }, 
    { label: 'Clientes', path: '/customers', icon: Users },
    { label: 'Proveedores', path: '/suppliers', icon: Truck },
];

const SECONDARY_LINKS = [
    { label: 'Gestión de usuarios', path: '/user-management', icon: UserCog },
    { label: 'Administrador', path: '/admin', icon: UserCog },
];

const STOCKIA_NEUTRAL_50 = '#F4F5F7'; // Fondo de la sidebar

export function Sidebar() {
    const { pathname } = useLocation();
    
    const isActive = (path) => pathname.startsWith(path) && path !== '/home';

    return (
        // Contenedor principal: Ancho fijo (w-[250px]) y alto completo (h-screen)
        <div 
            className="flex flex-col w-[250px] h-screen border-r border-gray-200 shrink-0" 
            style={{ 
                backgroundColor: STOCKIA_NEUTRAL_50, 
            }}
        >
            {/* Logo de Stockia */}
            <div className="flex items-center p-6 h-16 border-b border-gray-200 bg-white">
                {/* Asegúrate que la ruta de tu logo sea correcta */}
                <img 
                    src="/stockia_logo.svg" 
                    alt="stockia" 
                    className="h-6" 
                />
            </div>
            
            {/* Navegación Principal */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                {SIDEBAR_LINKS.map((link) => (
                    <SidebarItem 
                        key={link.path}
                        link={link}
                        isActive={link.path === '/home' ? pathname === '/' || pathname === '/home' : isActive(link.path)}
                    />
                ))}
            </nav>

            {/* Links Secundarios */}
            <div className="px-4 py-4 border-t border-gray-200 space-y-1">
                <h3 className="text-sm font-medium text-gray-500 mb-2 px-3 font-['Roboto_Flex']">
                    Administrador
                </h3>
                {SECONDARY_LINKS.map((link) => (
                    <SidebarItem 
                        key={link.path}
                        link={link}
                        isActive={isActive(link.path)}
                    />
                ))}
            </div>
        </div>
    );
}