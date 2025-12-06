// frontend/src/features/repor/hooks/useReportData.js
import { useState, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userActivityService } from '../service/userActivityService';

/**
 * Hook personalizado para manejar datos de reportes
 * @param {Object} filters - Filtros aplicados al reporte
 * @returns {Object} Objeto con datos y funciones del reporte
 */
export const useReportData = (filters = {}) => {
  const [isExporting, setIsExporting] = useState(false);

  // Query para obtener datos de actividad (sin paginación)
  const {
    data,
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['reportData', filters],
    queryFn: () => userActivityService.getUserActivity(filters),
    enabled: true,
    staleTime: 5 * 60 * 1000, // 5 minutos
    cacheTime: 10 * 60 * 1000, // 10 minutos
    refetchOnWindowFocus: false,
    keepPreviousData: true
  });

  // Query para estadísticas del reporte
  const {
    data: statsData,
    isLoading: isLoadingStats,
    error: statsError
  } = useQuery({
    queryKey: ['reportStats', filters],
    queryFn: () => userActivityService.getUserActivityStats(filters),
    enabled: Object.keys(filters).length > 0, // Solo si hay filtros
    staleTime: 10 * 60 * 1000, // 10 minutos
    cacheTime: 15 * 60 * 1000, // 15 minutos
    refetchOnWindowFocus: false
  });

  /**
   * Exporta el reporte actual a PDF
   * @param {Object} exportFilters - Filtros específicos para exportación
   */
  const exportReport = useCallback(async (exportFilters = filters) => {
    try {
      setIsExporting(true);
      
      const response = await userActivityService.exportUserActivityToPDF(exportFilters);
      
      // Crear blob y descargar archivo
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      
      // Generar nombre de archivo con timestamp
      const timestamp = new Date().toISOString().split('T')[0];
      const fileName = `reporte-actividades-${timestamp}.pdf`;
      
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      return { success: true, fileName };
      
    } catch (error) {
      console.error('Error al exportar reporte:', error);
      throw new Error('Error al generar el archivo PDF. Intenta nuevamente.');
    } finally {
      setIsExporting(false);
    }
  }, [filters]);

  /**
   * Refresca los datos del reporte
   */
  const refreshData = useCallback(() => {
    refetch();
  }, [refetch]);

  /**
   * Obtiene resumen de los datos actuales
   * @returns {Object} Resumen con métricas básicas
   */
  const getDataSummary = useCallback(() => {
    if (!data || !Array.isArray(data)) {
      return {
        total: 0,
        byActionType: {},
        byStatus: {},
        dateRange: null
      };
    }

    const summary = {
      total: data.length,
      byActionType: {},
      byStatus: {},
      dateRange: null
    };

    // Contar por tipo de acción
    data.forEach(item => {
      const actionType = item.actionType || 'Sin especificar';
      summary.byActionType[actionType] = (summary.byActionType[actionType] || 0) + 1;
    });

    // Contar por estado de sesión
    data.forEach(item => {
      const status = item.sessionStatus || 'Sin especificar';
      summary.byStatus[status] = (summary.byStatus[status] || 0) + 1;
    });

    // Determinar rango de fechas
    if (data.length > 0) {
      const dates = data
        .map(item => new Date(item.timestamp))
        .filter(date => !isNaN(date.getTime()))
        .sort();
      
      if (dates.length > 0) {
        summary.dateRange = {
          start: dates[0],
          end: dates[dates.length - 1]
        };
      }
    }

    return summary;
  }, [data]);

  return {
    // Datos principales
    data: data || [],
    isLoading,
    isError,
    error,

    // Estadísticas
    statsData,
    isLoadingStats,
    statsError,

    // Estado de exportación
    isExporting,

    // Funciones
    exportReport,
    refreshData,
    getDataSummary,

    // Información derivada
    isEmpty: !data || data.length === 0,
    hasData: data && data.length > 0,
    summary: getDataSummary()
  };
};

export default useReportData;