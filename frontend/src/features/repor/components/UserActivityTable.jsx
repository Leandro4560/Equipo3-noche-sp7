import React from 'react';
import { Button } from '@/shared/components/ui/button';
import { MoreHorizontal, Eye, Download, Edit } from 'lucide-react';

const UserActivityTable = ({ activityData = [] }) => {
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
      actionType: "Visualización",
      userEmail: "ana.martinez@email.com",
      actionDescription: "Consultó reporte de ventas mensual",
      sessionStatus: "Activo",
    },
    {
      id: 5,
      timestamp: "2024-01-15 14:10:15",
      actionType: "Eliminación",
      userEmail: "luis.torres@email.com",
      actionDescription: "Eliminó cliente inactivo ID: 5678",
      sessionStatus: "Activo",
    }
  ];

  const displayedData = activityData.length > 0 ? activityData : mockActivityData;

  const renderStatusBadge = (status) => {
    const isActiveSession = status === 'Activo';
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-caption font-medium ${
        isActiveSession 
          ? 'bg-green-100 text-green-800' 
          : 'bg-gray-100 text-gray-600'
      }`}>
        {status}
      </span>
    );
  };

  const renderActionTypeBadge = (actionType) => {
    const badgeColors = {
      'Inicio de Sesión': 'bg-blue-100 text-blue-800',
      'Cierre de Sesión': 'bg-red-100 text-red-800',
      'Creación': 'bg-green-100 text-green-800',
      'Actualización': 'bg-yellow-100 text-yellow-800',
      'Eliminación': 'bg-red-100 text-red-800',
      'Visualización': 'bg-purple-100 text-purple-800'
    };

    const colorClass = badgeColors[actionType] || 'bg-gray-100 text-gray-600';
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-caption font-medium ${colorClass}`}>
        {actionType}
      </span>
    );
  };

  const renderActionMenu = (recordId) => {
    return (
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => console.log(`View details for record ${recordId}`)}
        >
          <Eye className="h-4 w-4" />
          <span className="sr-only">Ver detalles</span>
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => console.log(`More actions for record ${recordId}`)}
        >
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Más acciones</span>
        </Button>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-report overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-heading-4 text-gray-800 font-roboto-flex">
          Reporte de Actividad de Usuarios
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {tableColumns.map((columnName, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-body-small font-medium text-gray-500 uppercase tracking-wider font-roboto-flex"
                >
                  {columnName}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayedData.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-body-small text-gray-900 font-roboto-flex">
                  {record.timestamp}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {renderActionTypeBadge(record.actionType)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-body-small text-gray-900 font-roboto-flex">
                  {record.userEmail}
                </td>
                <td className="px-6 py-4 text-body-small text-gray-900 font-roboto-flex max-w-xs truncate">
                  <span title={record.actionDescription}>
                    {record.actionDescription}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {renderStatusBadge(record.sessionStatus)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {renderActionMenu(record.id)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {displayedData.length === 0 && (
        <div className="px-6 py-8 text-center">
          <p className="text-body-base text-gray-500 font-roboto-flex">
            No hay datos de actividad disponibles
          </p>
        </div>
      )}
    </div>
  );
};

export default UserActivityTable;