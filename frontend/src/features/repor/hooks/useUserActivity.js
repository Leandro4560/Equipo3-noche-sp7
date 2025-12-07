// frontend/src/features/repor/hooks/useUserActivity.js

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userActivityService } from '../service/userActivityService';

// Definición de la configuración de paginación
const INITIAL_PAGINATION = {
    page: 1,
    size: 10
};

export const useUserActivity = () => {
    // 1. Estado de Filtros (sin incluir paginación aquí)
    const [filters, setFilters] = useState({
        userId: '',
        actionType: '',
        startDate: '',
        endDate: '',
        user: ''
    });

    // 2. Estado de Paginación (manejo separado)
    const [pagination, setPagination] = useState(INITIAL_PAGINATION);

    // 3. Ejecución de la Consulta con Filtros
    const {
        data,
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        queryKey: ['userActivity', filters], // Removido pagination ya que no se usa
        queryFn: () => userActivityService.getUserActivity(filters),
        enabled: true,
        staleTime: 5 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
    });

    // --- Funciones de Control ---

    const updateFilters = (newFilters) => {
        setFilters(prev => ({
            ...prev,
            ...newFilters
        }));
    };

    const clearFilters = () => {
        setFilters({
            userId: '',
            actionType: '',
            startDate: '',
            endDate: '',
            user: ''
        });
    };

    const exportToPDF = async (exportFilters = filters) => {
        try {
            const response = await userActivityService.exportUserActivityToPDF(exportFilters);
            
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

    // ✅ CORRECCIÓN PRINCIPAL: El servicio retorna un array directo, no un objeto
    const formattedData = {
        activityData: data || [], // data ya es el array directamente
        pagination: {
            currentPage: 1,
            totalPages: 1,
            totalElements: data?.length || 0,
            pageSize: data?.length || 0
        }
    };

    return {
        data: formattedData,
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