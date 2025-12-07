// frontend/src/features/repor/routes/UserActivityReportPage.jsx

import React, { useState } from 'react';
import { useUserActivity } from '../hooks/useUserActivity';
import ReportFilters from '../components/ReportFilters';
import UserActivityTable from '../components/UserActivityTable';
import ExportReadyModal from '../components/ExportReadyModal';
import { Button } from '@/shared/components/ui/button';
import { toast } from 'sonner';
import { FileDown, RefreshCcw } from 'lucide-react';

const UserActivityReportPage = () => {
  const {
    data,
    isLoading,
    isError,
    error,
    filters,
    updateFilters,
    clearFilters,
    exportToPDF,
    refetch
  } = useUserActivity();

  const [showExportModal, setShowExportModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Manejador para aplicar filtros
  const handleApplyFilters = (newFilters) => {
    updateFilters(newFilters);
  };

  // Manejador para limpiar filtros
  const handleClearFilters = () => {
    clearFilters();
    toast.success('Filtros limpiados correctamente');
  };

  // Manejador para exportar a PDF
  const handleExportPDF = async () => {
    setIsExporting(true);
    setShowExportModal(true);
    
    try {
      await exportToPDF();
      toast.success('Reporte exportado correctamente');
    } catch (error) {
      toast.error('Error al exportar el reporte');
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
      setTimeout(() => {
        setShowExportModal(false);
      }, 2000);
    }
  };

  // Manejador para refrescar datos
  const handleRefresh = () => {
    refetch();
    toast.success('Datos actualizados');
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Reporte de Actividades de Usuario
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Monitorea y analiza las actividades realizadas por los usuarios en el sistema
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isLoading}
                className="flex items-center gap-2"
              >
                <RefreshCcw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                Actualizar
              </Button>
              
              <Button
                onClick={handleExportPDF}
                disabled={isLoading || isExporting}
                className="flex items-center gap-2"
              >
                <FileDown className="h-4 w-4" />
                Exportar PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white border-b">
        <div className="px-6 py-4">
          <ReportFilters
            filters={filters}
            onApplyFilters={handleApplyFilters}
            onClearFilters={handleClearFilters}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="flex-1 px-6 py-4 overflow-auto">
        {isError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <h3 className="text-red-800 font-medium">Error al cargar los datos</h3>
            <p className="text-red-600 text-sm mt-1">
              {error?.message || 'Ocurrió un error inesperado'}
            </p>
          </div>
        )}

        {/* ✅ CORRECCIÓN: Pasamos activityData directamente */}
        <UserActivityTable 
          activityData={data.activityData || []}
          pagination={data.pagination}
          isLoading={isLoading}
        />
      </div>

      {/* Modal de Exportación */}
      {showExportModal && (
        <ExportReadyModal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          isLoading={isExporting}
          title="Exportando Reporte de Actividades"
          message={isExporting 
            ? "Generando el archivo PDF..." 
            : "¡Reporte generado exitosamente!"
          }
        />
      )}
    </div>
  );
};

export default UserActivityReportPage;