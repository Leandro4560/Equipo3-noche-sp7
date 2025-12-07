/// frontend/src/features/repor/components/UserActivityTable.jsx

import React from 'react';
import { Button } from '@/shared/components/ui/button';
import { MoreHorizontal, Eye, Download } from 'lucide-react';
import { Pagination } from '@/shared/components/ui/pagination';

const UserActivityTable = ({ 
  activityData = [],
  pagination = {
    currentPage: 1,
    totalPages: 1, 
    totalElements: 0,
    pageSize: 10
  },
  onPageChange = () => {},
  onViewDetails = () => {},
  onDownload = () => {}
}) => {
  const tableColumns = [
    "Fecha y Hora",
    "Tipo de Acción", 
    "Usuario",
    "Descripción/Detalles",
    "Actividad de Sesión",
    "Acciones"
  ];

  // ✅ FUNCIÓN CORREGIDA: Obtener iniciales del usuario de manera robusta
  const getUserInitials = (user) => {
    if (!user) return 'U';
    
    const name = user.name || user.userName || user.fullName;
    const email = user.email || user.userEmail;
    
    if (name) {
      const names = name.split(' ');
      if (names.length >= 2) {
        return (names[0].charAt(0) + names[1].charAt(0)).toUpperCase();
      }
      return name.charAt(0).toUpperCase();
    }
    
    if (email) {
      return email.charAt(0).toUpperCase();
    }
    
    return 'U';
  };

  // ✅ FUNCIÓN CORREGIDA: Obtener el nombre del usuario de manera robusta
  const getUserDisplayName = (user) => {
    if (!user) return 'Usuario Desconocido';
    
    return user.name || 
           user.userName || 
           user.fullName || 
           user.email || 
           user.userEmail || 
           'Usuario Desconocido';
  };

  // ✅ FUNCIÓN CORREGIDA: Obtener el badge de tipo de acción con normalización
  const getActionTypeBadge = (actionType) => {
    // Normalizar el tipo de acción
    const normalizedType = actionType?.toLowerCase()?.trim();
    
    const badgeStyles = {
      login: 'bg-green-100 text-green-800 border border-green-200',
      logout: 'bg-orange-100 text-orange-800 border border-orange-200',
      create: 'bg-blue-100 text-blue-800 border border-blue-200',
      update: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      delete: 'bg-red-100 text-red-800 border border-red-200',
      view: 'bg-gray-100 text-gray-800 border border-gray-200'
    };

    const style = badgeStyles[normalizedType] || badgeStyles.view;
    const label = {
      login: 'Inicio Sesión',
      logout: 'Cerrar Sesión',
      create: 'Creación',
      update: 'Actualización', 
      delete: 'Eliminación',
      view: 'Visualización'
    }[normalizedType] || actionType || 'Sin tipo';

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium font-['Roboto_Flex'] ${style}`}>
        {label}
      </span>
    );
  };

  // ✅ FUNCIÓN CORREGIDA: Obtener el badge de estado de sesión con normalización
  const getSessionBadge = (status) => {
    // Normalizar el estado
    const normalizedStatus = status?.toLowerCase()?.trim();
    
    const badgeStyles = {
      active: 'bg-green-100 text-green-800 border border-green-200',
      inactive: 'bg-gray-100 text-gray-800 border border-gray-200',
      expired: 'bg-red-100 text-red-800 border border-red-200'
    };

    const style = badgeStyles[normalizedStatus] || badgeStyles.inactive;
    const label = {
      active: 'Activo',
      inactive: 'Inactivo',
      expired: 'Expirado'
    }[normalizedStatus] || status || 'Sin estado';

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium font-['Roboto_Flex'] ${style}`}>
        {label}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
      {/* Table Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-base font-medium text-gray-800 font-['Roboto_Flex']">
          Detalle de Actividad de Usuario
        </h2>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {tableColumns.map((column, index) => (
                <th 
                  key={index}
                  className="px-6 py-3 text-left text-sm font-['Roboto_Flex'] font-medium text-gray-500 uppercase tracking-wider"
                  style={{ minWidth: (column === "Descripción/Detalles" ? '280px' : '150px') }}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {activityData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                {/* Fecha y Hora */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-['Roboto_Flex'] text-gray-900">
                    {item.timestamp ? new Date(item.timestamp).toLocaleString('es-ES') : '-'}
                  </div>
                </td>

                {/* Tipo de Acción */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getActionTypeBadge(item.actionType)}
                </td>

                {/* Usuario */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                      <span className="text-xs font-medium text-gray-600 font-['Roboto_Flex']">
                        {/* ✅ CORREGIDO: Uso de función helper robusta */}
                        {getUserInitials(item.user)}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-medium font-['Roboto_Flex'] text-gray-900">
                        {/* ✅ CORREGIDO: Uso de función helper para nombre */}
                        {getUserDisplayName(item.user)}
                      </div>
                      <div className="text-sm font-['Roboto_Flex'] text-gray-500">
                        {item.user?.role || item.user?.userRole || '-'}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Descripción/Detalles */}
                <td className="px-6 py-4">
                  <div 
                    className="text-sm font-['Roboto_Flex'] text-gray-900"
                    style={{ wordBreak: 'break-word', whiteSpace: 'normal' }}
                  >
                    {item.actionDescription || item.description || '-'}
                  </div>
                </td>

                {/* Actividad de Sesión */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getSessionBadge(item.sessionStatus)}
                </td>

                {/* Acciones */}
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onViewDetails(item)}
                      className="h-8 w-8 p-0"
                      title="Ver detalles"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onDownload(item)}
                      className="h-8 w-8 p-0"
                      title="Descargar"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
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

      {/* Estado Vacío */}
      {activityData.length === 0 && (
        <div className="px-6 py-8 text-center">
          <p className="text-sm text-gray-500 font-['Roboto_Flex']">
            No hay datos de actividad disponibles
          </p>
        </div>
      )}

      {/* Paginación */}
      {pagination.totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200 flex justify-center">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default UserActivityTable;