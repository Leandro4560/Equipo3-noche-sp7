import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingCart, Package, Percent, BrainCircuit, FileText, Users, Truck, UserCog, Settings } from 'lucide-react';
import StockiaLogoUrl from '../../../assets/stockia-nombre.svg';

const reportItems = [
    { name: 'Inicio', icon: Home, to: '/dev-reports/inicio' },
    { name: 'Ventas', icon: ShoppingCart, to: '/dev-reports/ventas' },
    { name: 'Productos', icon: Package, to: '/dev-reports/productos' },
    { name: 'Reportes', icon: FileText, to: '/dev-reports/reportes' },
    { name: 'Clientes', icon: Users, to: '/dev-reports/clientes' },
    { name: 'Proveedores', icon: Truck, to: '/dev-reports/proveedores' },
    { name: 'Gestión de Usuarios', icon: UserCog, to: '/dev-reports/user-activity' },
];

const footerItems = [
    { name: 'Preguntas Frecuentes', icon: Settings, to: '/dev-reports/administrador' },
    { name: 'Cerrar Sesion', icon: Settings, to: '/dev-reports/administrador' },
];

const ReportsSubmenu = () => {
    
    const renderMenuItem = (item) => {
        const IconComponent = item.icon;
        return (
            <NavLink
                key={item.name + item.to}
                to={item.to}
                className={({ isActive }) => 
                    `group flex items-center px-4 py-3 sm:py-4 rounded-none transition-all duration-200 ease-in-out ${
                       
                        isActive
                            ? 'bg-[#436086] text-white font-medium'
                            : 'text-gray-600 hover:bg-[#436086] hover:text-white'
                    }`
                }
            >
                {({ isActive }) => (
                    <>
                        <div className="flex-shrink-0 mr-3">
                            <IconComponent 
                                className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-200 ${
                                    isActive 
                                        ? 'text-white'
                                        : 'text-gray-500 group-hover:text-white'
                                }`}
                            />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                            <div className={`text-sm sm:text-base leading-tight truncate ${isActive ? 'font-medium' : ''}`}>
                                {item.name}
                            </div>
                        </div>
                    </>
                )}
            </NavLink>
        );
    };

    return (
        <div className="w-[200px] sm:w-[250px] border-r border-gray-200 bg-white flex flex-col h-screen max-h-screen flex-shrink-0 overflow-hidden">
       
            <div className="flex items-center justify-center px-3 py-4 sm:px-4 sm:py-6 border-b border-gray-200 bg-gray-50 flex-shrink-0">
                <img 
                    src={StockiaLogoUrl} 
                    alt="Stockia" 
                    className="h-6 sm:h-8" 
                />
            </div>
            
            <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
                
                <nav className="flex-1 overflow-y-auto overscroll-contain space-y-1 py-2 sm:py-4">
                    
                    <div className="px-2 sm:px-0">
                        {reportItems.map(renderMenuItem)}
                    </div>
                </nav>
                
                <nav className="flex-shrink-0 border-t border-gray-200 bg-white">
                    <div className="px-2 sm:px-0 py-2">
                        {footerItems.map(renderMenuItem)}
                    </div>
                </nav>
            </div>
        </div>
    );
};

export default ReportsSubmenu;
