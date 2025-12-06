import { apiClient } from '@/shared/services/apiClient';

class ReportService {
  async getActivityReport(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.actionType) queryParams.append('actionType', filters.actionType);
      if (filters.userSearch) queryParams.append('user', filters.userSearch);
      if (filters.startDate) queryParams.append('startDate', filters.startDate);
      if (filters.endDate) queryParams.append('endDate', filters.endDate);

      const response = await apiClient.get(`/api/reports/activity?${queryParams}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching activity report:', error);
      throw new Error('Failed to fetch activity report');
    }
  }

  async exportActivityReport(filters = {}, format = 'csv') {
    try {
      const response = await apiClient.post('/api/reports/activity/export', {
        filters,
        format
      });
      
      return response.data;
    } catch (error) {
      console.error('Error exporting report:', error);
      throw new Error('Failed to export report');
    }
  }

  async downloadReport(downloadUrl, filename) {
    try {
      const response = await fetch(downloadUrl);
      const blob = await response.blob();
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading report:', error);
      throw new Error('Failed to download report');
    }
  }
}

export const reportService = new ReportService();