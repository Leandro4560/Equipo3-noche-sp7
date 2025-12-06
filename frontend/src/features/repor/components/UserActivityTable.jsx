import React from 'react';
import { Button } from '@/shared/components/ui/button';
import { MoreHorizontal, Eye, Download, Edit } from 'lucide-react';
import { Pagination } from '@/shared/components/ui/pagination';

const UserActivityTable = ({ 
  activityData = [], 
  pagination = {
    currentPage: 0,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0
  },
  onPageChange = () => {}
}) => {
  const tableColumns = [
    "Fecha y Hora",
    "Tipo de Acción", 
    "Usuario",
    "Descripción/Detalles",
    "Actividad de Sesión",
    "Acciones"
  ];

  // Mock data if no data is provided
  const mockActivityData = [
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

  // Use provided data or mock data
  const displayedData = activityData.length > 0 ? activityData : mockActivityData;

  const getActionTypeBadge = (actionType) => {
    const badgeConfig = {
      "Inicio de Sesión": "bg-green-100 text-green-800 border border-green-200",
      "Cierre de Sesión": "bg-red-100 text-red-800 border border-red-200",
      "Creación": "bg-blue-100 text-blue-800 border border-blue-200",
      "Actualización": "bg-yellow-100 text-yellow-800 border border-yellow-200",
      "Eliminación": "bg-red-100 text-red-800 border border-red-200",
    };

    const badgeClasses = badgeConfig[actionType] || "bg-gray-100 text-gray-800 border border-gray-200";

    return (
      <span className={`px-3 py-1 rounded-full text-body-small font-roboto-flex font-medium ${badgeClasses}`}>
        {actionType}
      </span>
    );
  };

  const getSessionStatusBadge = (status) => {
    const isActive = status === "Activo";
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-body-small font-roboto-flex font-medium ${
        isActive 
          ? 'bg-green-100 text-green-800 border border-green-200' 
          : 'bg-gray-100 text-gray-600 border border-gray-200'
      }`}>
        <div className={`w-2 h-2 rounded-full ${
          isActive ? 'bg-green-500' : 'bg-gray-400'
        }`}></div>
        {status}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-report overflow-hidden">
      {/* Table Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-heading-4 text-gray-800 font-roboto-flex font-medium">
          Reporte de Actividad de Usuarios
        </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {tableColumns.map((column, index) => (
                <th 
                  key={index}
                  className="px-6 py-3 text-left text-body-small font-roboto-flex font-medium text-gray-500 uppercase tracking-wider"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayedData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                {/* Fecha y Hora */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-body-base font-roboto-flex text-gray-900">
                    {item.timestamp}
                  </div>
                </td>
                
                {/* Tipo de Acción */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getActionTypeBadge(item.actionType)}
                </td>
                
                {/* Usuario */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-body-base font-roboto-flex text-gray-900">
                    {item.userEmail}
                  </div>
                </td>
                
                {/* Descripción/Detalles */}
                <td className="px-6 py-4">
                  <div className="text-body-base font-roboto-flex text-gray-900 max-w-xs truncate">
                    {item.actionDescription}
                  </div>
                </td>
                
                {/* Actividad de Sesión */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getSessionStatusBadge(item.sessionStatus)}
                </td>
                
                {/* Acciones */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-body-small font-roboto-flex font-medium">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      title="Ver detalles"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      title="Descargar"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      title="Más opciones"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {displayedData.length === 0 && (
        <div className="px-6 py-8 text-center">
          <p className="text-body-base text-gray-500 font-roboto-flex">
            No hay datos de actividad disponibles
          </p>
        </div>
      )}

      {/* ✅ PAGINACIÓN AGREGADA */}
      {displayedData.length > 0 && pagination.totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={onPageChange}
            totalElements={pagination.totalElements}
            pageSize={pagination.pageSize}
            showInfo={true}
          />
        </div>
      )}
    </div>
  );
};

export default UserActivityTable;