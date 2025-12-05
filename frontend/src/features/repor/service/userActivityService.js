import { apiClient } from '../../../shared/services/apiClient';

export const getUserActivity = async ({ 
  userId, 
  startDate, 
  endDate, 
  activityType, 
  page = 1, 
  size = 10 
}) => {
  const params = { userId, startDate, endDate, activityType, page, size };
  const response = await apiClient.get('/reports/user-activity', { params });
  return response.data;
};

export const exportUserActivityToPDF = async (filters) => {
  const response = await apiClient.get('/reports/user-activity/export', { 
    params: filters,
    responseType: 'blob' 
  });
  return response.data;
};