// frontend/src/features/repor/routes/UserActivityReportPage.jsx

import React from 'react';
// Importa tus hooks y componentes reales
import { useUserActivity } from '../hooks/useUserActivity'; 
import UserActivityTable from '../components/UserActivityTable'; 
import ReportFilters from '../components/ReportFilters'; 
import { LoadingModal } from '@/shared/components/ui/LoadingModal'; 

const UserActivityReportPage = () => {
    
    // --- Lógica del Reporte (Asumida) ---
    const {
        data: activityData, 
        isLoading,
        updateFilters,
    } = useUserActivity(); 

    const handleFiltersChange = (newFilters) => { updateFilters(newFilters); };
    const handleExport = () => { console.log('Exportando reporte...'); };
    const handleGenerateReport = (filters) => { updateFilters(filters); };
    const handleViewDetails = () => console.log('Viewing details...');
    const handleExportRecord = () => console.log('Exporting record...');
    const handlePageChange = (page) => { updateFilters({ page }); };
    // ------------------------------------

    return (
        // Usamos flex-col y flex-1 para forzar que esta página ocupe toda la altura disponible
        <div className="flex flex-col flex-1"> 
            
            {/* 1. HEADER PRINCIPAL DEL SISTEMA DE REPORTES */}
            {/* Fondo blanco y borde inferior */}
            <div className="px-6 py-6 border-b border-gray-100 bg-white">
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

            {/* 2. CONTENIDO ESPECÍFICO DEL REPORTE (Filtros y Tabla) */}
            {/* Agregamos el fondo gris (bg-gray-50) y usamos flex-1 para asegurar que ocupe el resto del espacio vertical */}
            <div className="space-y-6 p-6 bg-gray-50 flex-1"> 
                
                {/* 2.1. FILTROS Y BOTONES */}
                <ReportFilters 
                    onFiltersChange={handleFiltersChange}
                    onExport={handleExport}
                    onGenerateReport={handleGenerateReport}
                    isLoading={isLoading}
                />

                {/* Loading Modal */}
                {isLoading && <LoadingModal />}
                
                {/* 2.2. Título de la Tabla */}
                <div className="mt-4 mb-4">
                    <h2 className="text-xl font-medium text-gray-800 font-['Roboto_Flex']">
                        Detalle de Actividad de Usuario
                    </h2>
                </div>

                {/* 2.3. TABLA DE ACTIVIDAD */}
                <UserActivityTable 
                    activityData={activityData?.data || []}
                    pagination={{
                        currentPage: activityData?.pagination?.currentPage || 1,
                        totalPages: activityData?.pagination?.totalPages || 1,
                        totalElements: activityData?.pagination?.totalElements || 0,
                        pageSize: activityData?.pagination?.pageSize || 10
                    }}
                    onPageChange={handlePageChange}
                    onViewDetails={handleViewDetails}
                    onExportRecord={handleExportRecord}
                />
            </div>
        </div>
    );
};

export default UserActivityReportPage;