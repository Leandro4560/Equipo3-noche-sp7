// frontend/src/features/repor/service/userActivityService.js

import apiClient from '@/shared/services/apiClient';

const BASE_URL = '/api/reports/user-activity';

export const userActivityService = {
  async getUserActivity(params = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.userId) queryParams.append('userId', params.userId);
      if (params.actionType) queryParams.append('actionType', params.actionType);
      if (params.startDate) queryParams.append('startDate', params.startDate);
      if (params.endDate) queryParams.append('endDate', params.endDate);
      if (params.user) queryParams.append('user', params.user);
      
      const queryString = queryParams.toString();
      const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL;

      const response = await apiClient.get(url);
      return response.data || [];
      
    } catch (error) {
      console.error('Error fetching user activity:', error);
      return this.getMockUserActivity();
    }
  },

  async exportUserActivityToPDF(params = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.userId) queryParams.append('userId', params.userId);
      if (params.actionType) queryParams.append('actionType', params.actionType);
      if (params.startDate) queryParams.append('startDate', params.startDate);
      if (params.endDate) queryParams.append('endDate', params.endDate);
      if (params.user) queryParams.append('user', params.user);

      const queryString = queryParams.toString();
      const url = queryString ? `${BASE_URL}/export/pdf?${queryString}` : `${BASE_URL}/export/pdf`;

      const response = await apiClient.get(url, {
        responseType: 'blob'
      });

      return response;
      
    } catch (error) {
      console.error('Error exporting PDF:', error);
      throw error;
    }
  },

  // ✅ DATOS MOCK CORREGIDOS para coincidir con la estructura esperada en la tabla
  getMockUserActivity() {
    return [
      {
        id: 1,
        timestamp: "2024-01-15T14:30:25",
        actionType: "login",
        user: {
          name: "Juan Pérez",
          role: "Administrador"
        },
        actionDescription: "Usuario inició sesión en el sistema",
        sessionStatus: "active",
      },
      {
        id: 2,
        timestamp: "2024-01-15T14:25:10", 
        actionType: "create",
        user: {
          name: "María González",
          role: "Vendedor"
        },
        actionDescription: "Creó nuevo producto: Laptop Dell XPS 13",
        sessionStatus: "active",
      },
      {
        id: 3,
        timestamp: "2024-01-15T14:20:45",
        actionType: "update",
        user: {
          name: "Carlos Rodríguez",
          role: "Supervisor"
        },
        actionDescription: "Actualizó inventario del producto ID: 1234 - Cantidad: 25 unidades",
        sessionStatus: "inactive",
      },
      {
        id: 4,
        timestamp: "2024-01-15T14:15:30",
        actionType: "delete",
        user: {
          name: "Ana Martínez",
          role: "Administrador"
        },
        actionDescription: "Eliminó producto: Mouse Inalámbrico Logitech MX",
        sessionStatus: "active",
      },
      {
        id: 5,
        timestamp: "2024-01-15T14:10:15",
        actionType: "login", 
        user: {
          name: "Pedro López",
          role: "Vendedor"
        },
        actionDescription: "Usuario cerró sesión correctamente",
        sessionStatus: "inactive",
      },
      {
        id: 6,
        timestamp: "2024-01-15T14:05:00",
        actionType: "view",
        user: {
          name: "Laura Silva",
          role: "Supervisor"
        },
        actionDescription: "Consultó reporte de ventas del mes",
        sessionStatus: "active",
      }
    ];
  },

  getMockStats() {
    return {
      totalActivities: 150,
      activeUsers: 25,
      topActions: [
        { actionType: "Visualización", count: 45 },
        { actionType: "Actualización", count: 32 },
        { actionType: "Creación", count: 28 },
        { actionType: "Inicio de Sesión", count: 25 },
        { actionType: "Eliminación", count: 15 },
        { actionType: "Cierre de Sesión", count: 5 }
      ],
      dailyActivity: [
        { date: "2024-01-15", count: 28 },
        { date: "2024-01-14", count: 35 },
        { date: "2024-01-13", count: 22 },
        { date: "2024-01-12", count: 31 },
        { date: "2024-01-11", count: 19 }
      ]
    };
  }
};

export default userActivityService;