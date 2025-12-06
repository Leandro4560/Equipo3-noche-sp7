// frontend/src/features/repor/components/UserActivityTable.jsx (VERSIÓN FINAL STOCKIA)

import React from 'react';
import { Button } from '@/shared/components/ui/button';
import { MoreHorizontal, Eye, Download } from 'lucide-react';
import { Pagination } from '@/shared/components/ui/pagination'; // Tu componente de paginación

const UserActivityTable = ({ 
  activityData = [],
  pagination = {
    currentPage: 1, // La paginación de Stockia parece empezar en 1
    totalPages: 3, 
    totalElements: 0,
    pageSize: 10
  },
  onPageChange = () => {}
}) => {
  // Columnas según la imagen de Stockia
  const tableColumns = [
    "Fecha y Hora",
    "Tipo de Acción", 
    "Usuario",
    "Descripción/Detalles", // Asumo que es Descripción/Objeto o Descripción/Detalles
    "Actividad de Sesión",
    "Acciones"
  ];

  // La tabla de Stockia no tiene una sombra fuerte, pero usaremos el border para el contenedor
  
  // ... (getBadge functions se mantienen igual) ...

  return (
    <div 
        className="bg-white rounded-lg overflow-hidden border border-gray-200" 
    >
      {/* Table Header - Título de la Sección de la Tabla: 16px Medium */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-base font-medium text-gray-800 font-['Roboto_Flex']">
          Detalle de Actividad
        </h2>
      </div>

      {/* Table Container - RESPONSIVIDAD (Scroll Horizontal) */}
      <div className="overflow-x-auto"> 
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {tableColumns.map((column, index) => (
                <th 
                  key={index}
                  // Cabeceras: 14px Medium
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
                
                {/* Celdas de Datos: 14px Regular */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-['Roboto_Flex'] text-gray-900"> 
                    {item.timestamp || '-'}
                  </div>
                </td>
                {/* ... (Las celdas de badges/usuario se mantienen igual) ... */}
                
                {/* 4. Descripción/Detalles (Salto de Línea Forzado) */}
                <td className="px-6 py-4"> 
                  <div 
                    className="text-sm font-['Roboto_Flex'] text-gray-900"
                    style={{ wordBreak: 'break-word', whiteSpace: 'normal' }}
                  >
                    {item.actionDescription || '-'}
                  </div>
                </td>
                
                {/* ... (Actividad de Sesión se mantiene igual) ... */}
                
                {/* 6. Acciones (Botones) */}
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  {/* ... (La implementación de botones se mantiene igual) ... */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Estado Vacío - Coincide con la imagen de Stockia si activityData está vacío */}
      {activityData.length === 0 && (
        <div className="px-6 py-8 text-center">
          <p className="text-sm text-gray-500 font-['Roboto_Flex']">
            No hay datos de actividad disponibles
          </p>
        </div>
      )}

      {/* PAGINACIÓN DE STOCKIA (CENTRADA) */}
      {pagination.totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200 flex justify-center">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={onPageChange}
            // Asumo que tu componente maneja los estilos para que se vea centrado y con Anterior/Siguiente
          />
        </div>
      )}
    </div>
  );
};

export default UserActivityTable;