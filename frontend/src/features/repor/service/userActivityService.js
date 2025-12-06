// ✅ Import corregido - default export
import apiClient from '@/shared/services/apiClient';

const BASE_URL = '/api/reports/user-activity';

export const userActivityService = {
  /**
   * Obtiene actividades de usuario SIN paginación
   * @param {Object} params - Parámetros de filtrado
   * @returns {Promise} Promesa con los datos de actividad
   */
  async getUserActivity(params = {}) {
    try {
      // Construir query string con filtros (sin paginación)
      const queryParams = new URLSearchParams();
      
      if (params.userId) queryParams.append('userId', params.userId);
      if (params.actionType) queryParams.append('actionType', params.actionType);
      if (params.startDate) queryParams.append('startDate', params.startDate);
      if (params.endDate) queryParams.append('endDate', params.endDate);
      if (params.user) queryParams.append('user', params.user);
      
      const queryString = queryParams.toString();
      const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL;

      const response = await apiClient.get(url);

      // Retornamos directamente el array de datos, sin estructura de paginación
      return response.data || [];
      
    } catch (error) {
      console.error('Error fetching user activity:', error);
      
      // En caso de error, retornamos datos mock para desarrollo
      return this.getMockUserActivity();
    }
  },

  /**
   * Exporta actividades de usuario a PDF
   * @param {Object} params - Parámetros de filtrado para exportación
   * @returns {Promise} Promesa con el archivo PDF
   */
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

  /**
   * Obtiene estadísticas de actividad de usuario
   * @param {Object} params - Parámetros de filtrado
   * @returns {Promise} Promesa con estadísticas
   */
  async getUserActivityStats(params = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.startDate) queryParams.append('startDate', params.startDate);
      if (params.endDate) queryParams.append('endDate', params.endDate);
      if (params.userId) queryParams.append('userId', params.userId);

      const queryString = queryParams.toString();
      const url = queryString ? `${BASE_URL}/stats?${queryString}` : `${BASE_URL}/stats`;

      const response = await apiClient.get(url);
      return response.data;
      
    } catch (error) {
      console.error('Error fetching user activity stats:', error);
      return this.getMockStats();
    }
  },

  /**
   * Datos mock para desarrollo (sin paginación)
   * @returns {Array} Array de actividades mock
   */
  getMockUserActivity() {
    return [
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
      },
      {
        id: 3,
        timestamp: "2024-01-15 14:20:45",
        actionType: "Actualización",
        userEmail: "carlos.rodriguez@email.com", 
        actionDescription: "Actualizó inventario del producto ID: 1234",
        sessionStatus: "Inactivo",
      },
      {
        id: 4,
        timestamp: "2024-01-15 14:15:30",
        actionType: "Eliminación",
        userEmail: "ana.martinez@email.com",
        actionDescription: "Eliminó producto: Mouse Inalámbrico",
        sessionStatus: "Activo",
      },
      {
        id: 5,
        timestamp: "2024-01-15 14:10:15",
        actionType: "Cierre de Sesión", 
        userEmail: "pedro.lopez@email.com",
        actionDescription: "Usuario cerró sesión correctamente",
        sessionStatus: "Inactivo",
      }
    ];
  },

  /**
   * Estadísticas mock para desarrollo
   * @returns {Object} Objeto con estadísticas mock
   */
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