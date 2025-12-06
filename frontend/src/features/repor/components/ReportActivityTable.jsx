import React from 'react';
import { Calendar, Download, Search } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';

const UserActivityTable = ({ 
  activityData = [], 
  isLoading = false,
  filters = {}
}) => {
  const tableColumns = [
    "Fecha y Hora",
    "Tipo de Acción", 
    "Usuario",
    "Descripción/Detalles",
    "Actividad de Sesión",
    "Acciones"
  ];

  return (
    <div className="w-full bg-white">
      {/* Header Section - MEJORADO */}
      <div className="px-6 py-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 
              className="text-gray-800 font-roboto-flex font-semibold"
              style={{ fontSize: '30px', fontWeight: 600, lineHeight: '36px' }}
            >
              Reporte de Actividad de Usuarios
            </h1>
            <p 
              className="text-gray-600 font-roboto-flex mt-1"
              style={{ fontSize: '14px', fontWeight: 400, lineHeight: '20px' }}
            >
              Visualiza y analiza las actividades de los usuarios del sistema
            </p>
          </div>
          
          {/* Export Button - SIN MODIFICAR */}
          <Button 
            variant="outline" 
            className="flex items-center gap-2 px-4 py-2 border-gray-200 text-gray-700 hover:bg-gray-50 font-roboto-flex text-sm font-medium"
          >
            <Download className="h-4 w-4" />
            Exportar Reporte
          </Button>
        </div>
      </div>

      {/* Filters Section - EXACTO COMO LA IMAGEN */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
        <div className="grid grid-cols-4 gap-4">
          {/* User Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar usuario..."
              className="w-full h-10 px-3 pr-10 border border-gray-200 rounded-lg text-base font-roboto-flex placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>

          {/* Action Type Filter */}
          <div>
            <select className="w-full h-10 px-3 pr-8 border border-gray-200 rounded-lg text-base font-roboto-flex text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white appearance-none">
              <option value="">Tipo de Acción</option>
              <option value="login">Inicio de Sesión</option>
              <option value="logout">Cierre de Sesión</option>
              <option value="create">Creación</option>
              <option value="update">Actualización</option>
              <option value="delete">Eliminación</option>
              <option value="view">Visualización</option>
            </select>
          </div>

          {/* Date Range Picker - CON ICONO AZUL COMO ESPECIFICASTE */}
          <div>
            <div className="relative">
              <input
                type="date"
                className="w-full h-10 px-3 pr-10 border border-gray-200 rounded-lg text-base font-roboto-flex text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Fecha inicio"
              />
              {/* 🔵 CALENDAR ICON WITH BLUE COLOR AS REQUESTED */}
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-blue-600" />
            </div>
          </div>

          {/* Search Button */}
          <Button className="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white font-roboto-flex text-sm font-medium rounded-lg">
            Buscar
          </Button>
        </div>
      </div>

      {/* Table Container - CON SOMBRA EXACTA */}
      <div 
        className="mx-6 mt-6 bg-white rounded-lg overflow-hidden"
        style={{ boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' }}
      >
        {/* Table Header */}
        <div className="border-b border-gray-100 px-6 py-4">
          <h2 
            className="text-gray-800 font-roboto-flex font-medium"
            style={{ fontSize: '20px', fontWeight: 500, lineHeight: '24px' }}
          >
            Actividades de Usuarios
          </h2>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {tableColumns.map((column, index) => (
                  <th 
                    key={index}
                    className="px-6 py-4 text-left font-roboto-flex font-medium text-gray-600 uppercase tracking-wider"
                    style={{ fontSize: '12px', fontWeight: 400 }}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white">
              {/* EMPTY STATE - EXACTO COMO LA IMAGEN */}
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center">
                    {/* Empty State Icon - Simplificado */}
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                      <svg 
                        className="w-6 h-6 text-gray-400" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={1.5} 
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                        />
                      </svg>
                    </div>
                    
                    {/* Empty State Text - TIPOGRAFÍA EXACTA */}
                    <h3 
                      className="text-gray-800 font-roboto-flex font-medium mb-1"
                      style={{ fontSize: '16px', fontWeight: 500 }}
                    >
                      No se encontraron actividades
                    </h3>
                    <p 
                      className="text-gray-600 font-roboto-flex max-w-md"
                      style={{ fontSize: '14px', fontWeight: 400, lineHeight: '20px' }}
                    >
                      No hay actividades de usuario que coincidan con los filtros aplicados.
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 🚫 NO PAGINATION SECTION - COMPLETAMENTE REMOVIDO */}
      </div>
    </div>
  );
};

export default UserActivityTable;