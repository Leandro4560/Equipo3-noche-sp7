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
    // 1. Estado de Filtros
    const [filters, setFilters] = useState({
        userId: '',
        actionType: '',
        startDate: '',
        endDate: '',
        user: ''
    });

    // 2. Estado de Paginación
    const [pagination, setPagination] = useState(INITIAL_PAGINATION);

    // 3. Ejecución de la Consulta
    const {
        data,
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        queryKey: ['userActivity', filters, pagination.page, pagination.size], 
        queryFn: () => userActivityService.getUserActivity({
            ...filters,
            page: pagination.page,
            size: pagination.size
        }),
        enabled: true,
        staleTime: 5 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
    });

    // --- Funciones de Control ---

    const updateFilters = (newFilters) => {
        if (newFilters.page !== undefined || newFilters.size !== undefined) {
            setPagination(prev => ({
                ...prev,
                page: newFilters.page !== undefined ? newFilters.page : prev.page,
                size: newFilters.size !== undefined ? newFilters.size : prev.size,
            }));
            delete newFilters.page;
            delete newFilters.size;
        }

        if (Object.keys(newFilters).length > 0) {
            setPagination(prev => ({ ...prev, page: 1 })); 
            setFilters(prev => ({
                ...prev,
                ...newFilters
            }));
        }
    };

    const clearFilters = () => {
        setFilters({
            userId: '',
            actionType: '',
            startDate: '',
            endDate: '',
            user: ''
        });
        setPagination(INITIAL_PAGINATION);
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

    // ✅ CORRECCIÓN PRINCIPAL: Estructura de datos corregida
    const formattedData = {
        // ✅ CORREGIDO: El servicio devuelve directamente el array, no { data: [...] }
        activityData: Array.isArray(data) ? data : [],
        pagination: {
            // ✅ CORREGIDO: Como no hay paginación real del backend, simulamos
            currentPage: pagination.page,
            totalPages: Array.isArray(data) ? Math.ceil(data.length / pagination.size) : 1,
            totalElements: Array.isArray(data) ? data.length : 0,
            pageSize: pagination.size
        }
    };

    return {
        // ✅ CORREGIDO: Devolver la data formateada correctamente
        data: formattedData,
        isLoading,
        isError,
        error,
        filters: { ...filters, ...pagination },
        updateFilters,
        clearFilters,
        exportToPDF,
        refetch
    };
};