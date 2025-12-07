// frontend/src/features/repor/components/ReportsSubmenu.jsx

import React from 'react';
import { NavLink } from 'react-router-dom';
import { BarChart3, ListChecks, ShoppingCart, Package, Users, LineChart, Calendar } from 'lucide-react';

const reportItems = [
    // El ítem activo en el diseño
    { name: 'Actividad de Usuarios', description: 'Registros de acciones del sistema', icon: ListChecks, to: '/reports/user-activity' },
    { name: 'Reporte de Ventas', description: 'Análisis de transacciones', icon: ShoppingCart, to: '/reports/sales' },
    { name: 'Reporte de Productos', description: 'Inventario y movimientos', icon: Package, to: '/reports/products' },
    { name: 'Reporte de Clientes', description: 'Base de datos de Clientes', icon: Users, to: '/reports/clients' },
    { name: 'Analíticas', description: 'Métricas y estadísticas', icon: LineChart, to: '/reports/analytics' },
    { name: 'Reporte Mensual', description: 'Resumen del periodo', icon: Calendar, to: '/reports/monthly' },
    // Nota: El último ítem 'Exportaciones' no está visible completamente, lo omitimos por ahora.
];

const ReportsSubmenu = () => {
    return (
        // Panel izquierdo fijo con ancho de 250px
        <div className="w-[250px] border-r border-gray-200 bg-white p-4 flex flex-col min-h-full">
            
            {/* Título de la Sección */}
            <div className="mb-6 pb-2 border-b border-gray-200">
                <div className="flex items-center text-sm font-semibold text-gray-700">
                    <BarChart3 className="w-5 h-5 mr-2 text-primary-600" />
                    Reportes
                </div>
                <p className="text-xs text-gray-500 mt-1">
                    Sistema de análisis
                </p>
            </div>

            {/* Ítems del Sub-menú */}
            <nav className="space-y-4">
                {reportItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        // La clase 'isActive' maneja el estilo del ítem activo (Actividad de Usuarios)
                        className={({ isActive }) => `block p-2 rounded-md transition-colors ${
                            isActive
                                ? 'bg-[#F4F5F7] text-gray-800 border-l-4 border-l-[#436086]' // Fondo Gris, Borde Izquierdo Azul Activo
                                : 'text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                        <div className="text-sm font-medium leading-tight">{item.name}</div>
                        <p className="text-xs text-gray-400 mt-0.5">{item.description}</p>
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

// ✅ CORRECCIÓN: Cambiado de "export const ReportSubMenu" a "export default"
export default ReportsSubmenu;