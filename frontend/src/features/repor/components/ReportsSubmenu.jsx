// frontend/src/features/repor/pages/ReportsPage.jsx

import React from 'react';
import ReportsSubmenu from '../components/ReportsSubmenu'; // Tu Submenú de Reportes
import UserActivityTable from '../components/UserActivityTable'; // Asume que existe
import ReportFilters from '../components/ReportFilters'; // Asume que existe
// ... (imports de hooks si los tienes)

const ReportsPage = () => {
    // Estas son variables dummy; reemplázalas con tus hooks reales (useReportFilters, useReportData)
    const filters = {}; 
    const isLoading = false; 
    const data = []; 

    // Funciones dummy; reemplázalas con tus funciones reales
    const handleFiltersChange = () => {};
    const handleExport = () => {};

    return (
        // Contenedor interno: usa flex para alinear el Submenú y el Contenido de la Tabla
        // Nota: Eliminamos el h-screen para que se ajuste al contenedor del AppLayout
        <div className="flex w-full h-full bg-white">
            
            {/* 1. SUBMENU DE REPORTES (Columna izquierda de esta vista) */}
            <ReportsSubmenu /> 
            
            {/* 2. ÁREA PRINCIPAL DEL REPORTE */}
            <div className="flex-1 overflow-y-auto">
                
                {/* Header de la Página de Reportes */}
                <div className="px-6 py-6 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 
                                className="text-gray-800 font-roboto-flex font-semibold"
                                style={{ fontSize: '30px', fontWeight: 600 }}
                            >
                                Reportes del Sistema
                            </h1>
                            <p 
                                className="text-gray-600 font-roboto-flex mt-1"
                                style={{ fontSize: '14px', fontWeight: 400 }}
                            >
                                Analiza y monitorea las actividades del sistema
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Content (Filtros y Tabla) */}
                <div className="space-y-6 p-6">
                    <ReportFilters 
                        onFiltersChange={handleFiltersChange}
                        onExport={handleExport}
                        isLoading={isLoading}
                    />

                    <UserActivityTable 
                        activityData={data || []}
                        isLoading={isLoading}
                        filters={filters}
                    />
                </div>
            </div>
        </div>
    );
};

export default ReportsPage;