import { useState, useCallback } from 'react';

export const useReportData = () => {
  const [reportData, setReportData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReportData = useCallback(async (filters = {}) => {
    setIsLoading(true);
    setError(null);

    try {
      // Here you would call your actual API
      // const response = await reportService.getActivityReport(filters);
      
      // Mock implementation
      const mockResponse = await simulateApiCall(filters);
      setReportData(mockResponse);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching report data:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const exportReport = useCallback(async (filters = {}, format = 'csv') => {
    try {
      // Here you would call your export API
      // return await reportService.exportReport(filters, format);
      
      // Mock implementation
      return await simulateExportCall(filters, format);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  return {
    reportData,
    isLoading,
    error,
    fetchReportData,
    exportReport
  };
};

// Mock API simulation functions
const simulateApiCall = (filters) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockData = [
        {
          id: 1,
          timestamp: "2024-01-15 14:30:25",
          actionType: "Inicio de Sesión",
          userEmail: "juan.perez@email.com",
          actionDescription: "Usuario inició sesión en el sistema",
          sessionStatus: "Activo",
        },
        {
          id: 2,
          timestamp: "2024-01-15 14:25:10", 
          actionType: "Creación",
          userEmail: "maria.gonzalez@email.com",
          actionDescription: "Creó nuevo producto: Laptop Dell",
          sessionStatus: "Activo",
        }
        // More mock data...
      ];

      // Apply filters to mock data
      let filteredData = mockData;
      
      if (filters.actionType) {
        filteredData = filteredData.filter(item => 
          item.actionType.toLowerCase().includes(filters.actionType.toLowerCase())
        );
      }
      
      if (filters.userSearch) {
        filteredData = filteredData.filter(item => 
          item.userEmail.toLowerCase().includes(filters.userSearch.toLowerCase())
        );
      }

      resolve(filteredData);
    }, 1000);
  });
};

const simulateExportCall = (filters, format) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        downloadUrl: '#',
        filename: `report_${new Date().toISOString().split('T')[0]}.${format}`
      });
    }, 2000);
  });
};