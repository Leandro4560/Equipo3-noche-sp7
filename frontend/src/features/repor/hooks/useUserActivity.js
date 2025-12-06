// frontend/src/features/repor/hooks/useUserActivity.js

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userActivityService } from '../service/userActivityService';

// Definición de la configuración de paginación
const INITIAL_PAGINATION = {
    page: 1, // La API de paginación casi siempre usa base 1 para el frontend
    size: 10 // Número de elementos por página (configurable)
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

    // 3. Ejecución de la Consulta con Filtros y Paginación
    const {
        data,
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        // La queryKey debe cambiar si los filtros o la página cambian
        queryKey: ['userActivity', filters, pagination.page, pagination.size], 
        queryFn: () => userActivityService.getUserActivity({
            ...filters,
            page: pagination.page, // 🎯 Parámetro clave: página actual
            size: pagination.size  // 🎯 Parámetro clave: tamaño de página
        }),
        enabled: true,
        staleTime: 5 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
    });

    // --- Funciones de Control ---

    // Función para actualizar filtros o paginación (unificada)
    const updateFilters = (newFilters) => {
        // Verificar si la actualización incluye parámetros de paginación
        if (newFilters.page !== undefined || newFilters.size !== undefined) {
            setPagination(prev => ({
                ...prev,
                page: newFilters.page !== undefined ? newFilters.page : prev.page,
                size: newFilters.size !== undefined ? newFilters.size : prev.size,
            }));
            // Si solo es paginación, no actualizamos el estado de `filters`
            delete newFilters.page;
            delete newFilters.size;
        }

        // Si hay otros filtros (no de paginación), actualizar el estado de `filters`
        if (Object.keys(newFilters).length > 0) {
            // Cuando se aplica un nuevo filtro, volvemos a la página 1.
            setPagination(prev => ({ ...prev, page: 1 })); 
            setFilters(prev => ({
                ...prev,
                ...newFilters
            }));
        }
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
        setPagination(INITIAL_PAGINATION); // Resetear paginación también
    };

    // Función para exportar a PDF (Lógica de descarga intacta)
    const exportToPDF = async (exportFilters = filters) => {
        try {
            // Nota: Aquí no se envían los parámetros de paginación (page, size)
            const response = await userActivityService.exportUserActivityToPDF(exportFilters);
            
            // Crear blob y descargar archivo (omitiendo detalle del DOM para brevedad)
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

    // Estructura de datos de salida esperada para el componente UserActivityTable:
    // { data: [...actividades], currentPage: 1, totalPages: 10, totalElements: 100 }
    const formattedData = {
        activityData: data?.data || [], // Asumiendo que el cuerpo de la respuesta es { data: [...], pagination: {...} }
        pagination: {
            currentPage: data?.pagination?.page || INITIAL_PAGINATION.page,
            totalPages: data?.pagination?.totalPages || 1,
            totalElements: data?.pagination?.totalElements || 0,
            pageSize: pagination.size
        }
    };

    return {
        data: formattedData,
        isLoading,
        isError,
        error,
        filters: { ...filters, ...pagination }, // Devolvemos filtros + paginación juntos
        updateFilters,
        clearFilters,
        exportToPDF,
        refetch
    };
};