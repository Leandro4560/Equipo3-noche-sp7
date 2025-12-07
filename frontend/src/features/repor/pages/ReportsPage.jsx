// frontend/src/features/repor/pages/ReportsPage.jsx

import React from 'react';
import { Outlet } from 'react-router-dom'; 
import ReportsSubmenu from '../components/ReportsSubmenu'; 

const ReportsPage = () => {
    
    return (
        // Contenedor principal del módulo Reportes: flex para alinear Submenú y Contenido.
        <div className="flex w-full h-full bg-white">
            
            {/* 1. SUBMENU DE REPORTES (Columna izquierda) */}
            <ReportsSubmenu /> 
            
            {/* 2. ÁREA PRINCIPAL DEL REPORTE */}
            {/* Usamos flex-col y flex-1 para que ocupe el espacio restante y el contenido fluya */}
            <div className="flex flex-col flex-1 overflow-y-auto">
                
                {/* El Outlet renderiza UserActivityReportPage */}
                <Outlet /> 

            </div>
        </div>
    );
};

export default ReportsPage;