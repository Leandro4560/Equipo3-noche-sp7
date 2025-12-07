// ✅ CORRECCIÓN
export const userActivityService = {
  async getUserActivity(params = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.userId) queryParams.append('userId', params.userId);
      if (params.actionType) queryParams.append('actionType', params.actionType);
      if (params.startDate) queryParams.append('startDate', params.startDate);
      if (params.endDate) queryParams.append('endDate', params.endDate);
      if (params.user) queryParams.append('user', params.user);
      if (params.page) queryParams.append('page', params.page);
      if (params.size) queryParams.append('size', params.size);
      
      const queryString = queryParams.toString();
      const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL;

      const response = await apiClient.get(url);

      // ✅ Retornar estructura consistente con paginación
      return {
        data: response.data?.data || response.data || [],
        pagination: {
          page: params.page || 1,
          totalPages: response.data?.totalPages || 1,
          totalElements: response.data?.totalElements || 0,
          size: params.size || 10
        }
      };
      
    } catch (error) {
      console.error('Error fetching user activity:', error);
      return this.getMockUserActivityWithPagination(params);
    }
  },

  // ✅ Nuevo método para datos mock con paginación
  getMockUserActivityWithPagination(params = {}) {
    const mockData = this.getMockUserActivity();
    const page = params.page || 1;
    const size = params.size || 10;
    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    
    return {
      data: mockData.slice(startIndex, endIndex),
      pagination: {
        page: page,
        totalPages: Math.ceil(mockData.length / size),
        totalElements: mockData.length,
        size: size
      }
    };
  },

  // ✅ Corregir datos mock para que coincidan con el componente
  getMockUserActivity() {
    return [
      {
        id: 1,
        timestamp: "2024-01-15T14:30:25",
        actionType: "login", // ✅ Cambiar a valores que coincidan con el mapeo
        user: { // ✅ Estructura correcta de usuario
          name: "Juan Pérez",
          email: "juan.perez@email.com",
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
          email: "maria.gonzalez@email.com",
          role: "Editor"
        },
        actionDescription: "Creó nuevo producto: Laptop Dell",
        sessionStatus: "active",
      },
      {
        id: 3,
        timestamp: "2024-01-15T14:20:45",
        actionType: "update",
        user: {
          name: "Carlos Rodríguez",
          email: "carlos.rodriguez@email.com",
          role: "Editor"
        },
        actionDescription: "Actualizó inventario del producto ID: 1234",
        sessionStatus: "inactive",
      },
      {
        id: 4,
        timestamp: "2024-01-15T14:15:30",
        actionType: "delete",
        user: {
          name: "Ana Martínez",
          email: "ana.martinez@email.com",
          role: "Moderador"
        },
        actionDescription: "Eliminó producto: Mouse Inalámbrico",
        sessionStatus: "active",
      },
      {
        id: 5,
        timestamp: "2024-01-15T14:10:15",
        actionType: "login",
        user: {
          name: "Pedro López",
          email: "pedro.lopez@email.com",
          role: "Usuario"
        },
        actionDescription: "Usuario cerró sesión correctamente",
        sessionStatus: "inactive",
      }
    ];
  }
};