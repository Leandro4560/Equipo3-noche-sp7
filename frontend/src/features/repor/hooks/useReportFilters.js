// frontend/src/features/repor/hooks/useReportFilters.js
import { useState, useCallback } from 'react';

/**
 * Hook personalizado para manejar filtros de reportes
 * @returns {Object} Objeto con filtros y funciones para manejarlos
 */
export const useReportFilters = () => {
  const [filters, setFilters] = useState({
    actionType: '',
    user: '',
    startDate: '',
    endDate: '',
    userId: ''
  });

  /**
   * Actualiza filtros específicos
   * @param {Object} newFilters - Nuevos filtros a aplicar
   */
  const updateFilters = useCallback((newFilters) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      ...newFilters
    }));
  }, []);

  /**
   * Actualiza un filtro específico
   * @param {string} key - Clave del filtro
   * @param {*} value - Nuevo valor del filtro
   */
  const updateFilter = useCallback((key, value) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [key]: value
    }));
  }, []);

  /**
   * Limpia todos los filtros
   */
  const clearFilters = useCallback(() => {
    setFilters({
      actionType: '',
      user: '',
      startDate: '',
      endDate: '',
      userId: ''
    });
  }, []);

  /**
   * Verifica si hay filtros activos
   * @returns {boolean} True si hay al menos un filtro activo
   */
  const hasActiveFilters = useCallback(() => {
    return Object.values(filters).some(value => value !== '');
  }, [filters]);

  /**
   * Obtiene solo los filtros que tienen valor
   * @returns {Object} Filtros con valores no vacíos
   */
  const getActiveFilters = useCallback(() => {
    return Object.entries(filters).reduce((acc, [key, value]) => {
      if (value !== '') {
        acc[key] = value;
      }
      return acc;
    }, {});
  }, [filters]);

  return {
    filters,
    updateFilters,
    updateFilter,
    clearFilters,
    hasActiveFilters,
    getActiveFilters
  };
};

export default useReportFilters;