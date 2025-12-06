// frontend/src/features/repor/hooks/useUserActivity.js
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userActivityService } from '../service/userActivityService';

export const useUserActivity = () => {
  const [filters, setFilters] = useState({
    userId: '',
    actionType: '',
    startDate: '',
    endDate: '',
    user: ''
  });

  // Query sin paginación - obtiene todos los datos
  const {
    data,
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['userActivity', filters],
    queryFn: () => userActivityService.getUserActivity({
      ...filters,
      // Removemos parámetros de paginación
      // page: 0,
      // size: 10
    }),
    enabled: true, // Siempre habilitado
    staleTime: 5 * 60 * 1000, // 5 minutos
    cacheTime: 10 * 60 * 1000, // 10 minutos
    refetchOnWindowFocus: false,
  });

  // Función para actualizar filtros
  const updateFilters = (newFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }));
  };

  // Función para limpiar filtros
  const clearFilters = () => {
    setFilters({
      userId: '',
      actionType: '',
      startDate: '',
      endDate: '',
      user: ''
    });
  };

  // Función para exportar a PDF
  const exportToPDF = async (exportFilters = filters) => {
    try {
      const response = await userActivityService.exportUserActivityToPDF(exportFilters);
      
      // Crear blob y descargar archivo
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `reporte-actividades-${new Date().toISOString().split('T')[0]}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      return response;
    } catch (error) {
      console.error('Error al exportar PDF:', error);
      throw error;
    }
  };

  return {
    data: data || [], // Siempre retorna array, sin paginación
    isLoading,
    isError,
    error,
    filters,
    updateFilters,
    clearFilters,
    exportToPDF,
    refetch
  };
};