// frontend/src/features/repor/routes/UserActivityReportPage.jsx

import React from 'react';
import { useUserActivity } from '../hooks/useUserActivity'; 
import UserActivityTable from '../components/UserActivityTable'; 
import ReportFilters from '../components/ReportFilters'; 
import { LoadingModal } from '@/shared/components/ui/LoadingModal'; 

const UserActivityReportPage = () => {
    
    const {
        data: activityData, 
        isLoading,
        updateFilters,
    } = useUserActivity(); 

    // ✅ DEBUG: Ver qué datos llegan
    console.log('📊 Datos completos activityData:', activityData);
    console.log('📄 Paginación específica:', activityData?.pagination);

    const handleFiltersChange = (newFilters) => { updateFilters(newFilters); };
    const handleExport = () => { console.log('Exportando reporte...'); };
    const handleGenerateReport = (filters) => { updateFilters(filters); };
    const handleViewDetails = (item) => console.log('Viewing details:', item);
    const handleExportRecord = (item) => console.log('Exporting record:', item);
    const handlePageChange = (page) => { 
        console.log('🔄 Cambio de página solicitado:', page);
        updateFilters({ page }); 
    };

    // ✅ DATOS DE PAGINACIÓN CON FALLBACK PARA TESTING
    const paginationData = {
        currentPage: activityData?.pagination?.currentPage || 1,
        totalPages: activityData?.pagination?.totalPages || 5, // ✅ TEMPORAL: 5 páginas para testing
        totalElements: activityData?.pagination?.totalElements || 47, // ✅ TEMPORAL: 47 elementos para testing
        pageSize: activityData?.pagination?.pageSize || 10
    };

    // ✅ DATOS DE ACTIVIDAD CON FALLBACK PARA TESTING
    const activityDataWithFallback = activityData?.activityData || [
        // ✅ DATOS TEMPORALES PARA TESTING
        {
            user: 'admin@stokia.com',
            action: 'Inicio de sesión',
            timestamp: new Date().toISOString(),
            ip: '192.168.1.100',
            status: 'success'
        },
        {
            user: 'usuario@stokia.com',
            action: 'Consulta de productos',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            ip: '192.168.1.101',
            status: 'success'
        },
        {
            user: 'vendedor@stokia.com',
            action: 'Creación de venta',
            timestamp: new Date(Date.now() - 7200000).toISOString(),
            ip: '192.168.1.102',
            status: 'success'
        }
    ];

    console.log('🎯 Datos que se enviarán a la tabla:');
    console.log('  - activityData:', activityDataWithFallback);
    console.log('  - pagination:', paginationData);

    return (
        <div className="flex flex-col flex-1"> 
            
            {/* CONTENIDO DEL REPORTE */}
            <div className="space-y-6 p-6 bg-gray-50 flex-1"> 
                
                <ReportFilters 
                    onFiltersChange={handleFiltersChange}
                    onExport={handleExport}
                    onGenerateReport={handleGenerateReport}
                    isLoading={isLoading}
                />

                {isLoading && <LoadingModal />}
                
                <div className="mt-4 mb-4">
                    <h2 className="text-xl font-medium text-gray-800 font-['Roboto_Flex']">
                        Detalle de Actividad de Usuario
                    </h2>
                </div>

                {/* ✅ TABLA CON DATOS TEMPORALES Y PAGINACIÓN */}
                <UserActivityTable 
                    activityData={activityDataWithFallback}
                    pagination={paginationData}
                    onPageChange={handlePageChange}
                    onViewDetails={handleViewDetails}
                    onExportRecord={handleExportRecord}
                />
            </div>
        </div>
    );
};

export default UserActivityReportPage;