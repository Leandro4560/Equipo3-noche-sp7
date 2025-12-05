import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getUserActivity } from '../services/userActivityService';

export const useUserActivity = () => {
  const [filters, setFilters] = useState({
    userId: null,
    startDate: null,
    endDate: null,
    activityType: 'all'
  });

  const { data, isLoading } = useQuery({
    queryKey: ['userActivity', filters],
    queryFn: () => getUserActivity(filters),
    enabled: !!filters.startDate && !!filters.endDate
  });

  return {
    data,
    loading: isLoading,
    filters,
    updateFilters: setFilters
  };
};