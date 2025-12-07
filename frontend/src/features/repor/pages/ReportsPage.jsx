// frontend/src/features/reports/pages/ReportsPage.jsx (ACTUALIZADO CON NUEVO TÍTULO)

import React from 'react';
import ReportsSubmenu from '../components/ReportsSubmenu';
import UserActivityTable from '../components/UserActivityTable';
import ReportFilters from '../components/ReportFilters';
// Asume que useReportData/useReportFilters existen
// import { useReportData } from '../hooks/useReportData';
// import { useReportFilters } from '../hooks/useReportFilters'; 
// ... (mantiene las funciones de filtros y exportación)

const ReportsPage = () => {
  // Asume que useReportFilters/useReportData están definidos
  const filters = {}; // Placeholder
  const isLoading = false; // Placeholder
  const data = []; // Placeholder

  // ... (mantiene las funciones handleFiltersChange y handleExport)

  return (
    // IMPORTANTE: Ahora ReportsPage actúa como el contenido de la página.
    // Usamos flex para poner el Submenú y el área del reporte lado a lado.
    <div className="flex w-full h-full bg-white"> 
      
      {/* 1. SUBMENU DE REPORTES (Columna de Sub-Navegación) */}
      {/* width fijo de 250px */}
      <ReportsSubmenu /> 
      
      {/* 2. ÁREA DE VISUALIZACIÓN DEL REPORTE (El contenido principal) */}
      <div className="flex-1 overflow-y-auto">
        
        {/* Header (ACTUALIZADO: Nuevo Título y Subtítulo) */}
        <div className="px-6 py-6 border-b border-gray-100 bg-gray-50"> 
          <div className="flex items-center justify-between">
            <div>
              <h1 
                className="text-gray-800 font-roboto-flex font-semibold"
                style={{ fontSize: '30px', fontWeight: 600 }}
              >
                Reporte de Actividad de Usuarios 
              </h1>
              <p 
                className="text-gray-600 font-roboto-flex mt-1"
                style={{ fontSize: '14px', fontWeight: 400 }}
              >
                Consulta de un vistazo las Actividades de los Usuarios, con reportes simples de filtrar por día, semana o mes.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content (Se mantiene el padding vertical que solía tener la página) */}
        <div className="space-y-6 p-6"> 
          {/* Filters */}
          <ReportFilters 
            onFiltersChange={() => {}}
            onExport={() => {}}
            isLoading={isLoading}
          />

          {/* Activity Table - SIN PAGINACIÓN */}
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