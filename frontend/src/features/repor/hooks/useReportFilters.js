import { useState, useCallback } from 'react';

const useReportFilters = (initialFilters = {}) => {
  const [filters, setFilters] = useState({
    dateRange: null,
    activityType: 'all',
    userSearch: '',
    ...initialFilters
  });

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      dateRange: null,
      activityType: 'all',
      userSearch: ''
    });
  }, []);

  // Construir query params para API
  const buildApiQuery = useCallback(() => {
    const query = {};
    
    if (filters.dateRange) {
      query.startDate = filters.dateRange.startDate;
      query.endDate = filters.dateRange.endDate;
    }
    
    if (filters.activityType && filters.activityType !== 'all') {
      query.activityType = filters.activityType;
    }
    
    if (filters.userSearch.trim()) {
      query.userSearch = filters.userSearch.trim();
    }
    
    return query;
  }, [filters]);

  return {
    filters,
    updateFilters,
    resetFilters,
    buildApiQuery
  };
};

export default useReportFilters;