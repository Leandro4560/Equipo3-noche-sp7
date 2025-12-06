import React from 'react';
import { Pagination } from '@/shared/components/ui/pagination';

const UserActivityTable = ({ 
  activityData = [], 
  pagination = { currentPage: 0, totalPages: 1, totalElements: 0, pageSize: 10 },
  onPageChange = () => {}
}) => {

  // ✅ SIN DATOS - Como en la imagen de Figma
  const displayedData = [];

  // ✅ BADGES exactos según Figma
  const getActionTypeBadge = (tipo) => {
    const badgeConfig = {
      login: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', label: 'Inicio de Sesión' },
      logout: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', label: 'Cierre de Sesión' },
      create: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', label: 'Creación' },
      update: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', label: 'Actualización' },
      delete: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', label: 'Eliminación' },
      view: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', label: 'Visualización' }
    };

    const config = badgeConfig[tipo] || { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200', label: tipo };

    return (
      <span 
        className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${config.bg} ${config.text} ${config.border}`}
        style={{ fontSize: '12px', fontWeight: 400 }}
      >
        {config.label}
      </span>
    );
  };

  // ✅ ESTADO DE SESIÓN según Figma
  const getActivityStatus = (estado) => {
    const isActive = estado === 'Activa';
    return (
      <span 
        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border ${
          isActive 
            ? 'bg-green-50 text-green-700 border-green-200'
            : 'bg-gray-50 text-gray-600 border-gray-200'
        }`}
        style={{ fontSize: '12px', fontWeight: 400 }}
      >
        <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
        {estado}
      </span>
    );
  };

  return (
    // ✅ FRAME PRINCIPAL según especificaciones (1440px x 1024px) - FONDO BLANCO
    <div className="w-full max-w-[1440px] min-h-[1024px] mx-auto bg-white p-8">
      
      {/* ✅ CONTENEDOR PRINCIPAL con sombra exacta */}
      <div 
        className="w-full bg-white rounded-lg overflow-hidden"
        style={{ boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' }}
      >
        
        {/* ✅ TÍTULO PRINCIPAL según Figma */}
        <div className="px-6 py-6 border-b border-gray-200">
          <h1 
            className="text-gray-800 font-semibold"
            style={{ 
              fontSize: '30px', 
              fontWeight: 600,
              fontFamily: 'Roboto Flex, sans-serif'
            }}
          >
            Reporte de Actividad de Usuarios
          </h1>
        </div>

        {/* ✅ TABLA con 6 COLUMNAS exactas según Figma */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th 
                  className="px-6 py-4 text-left text-gray-700 font-medium"
                  style={{ 
                    fontSize: '16px', 
                    fontWeight: 500,
                    fontFamily: 'Roboto Flex, sans-serif'
                  }}
                >
                  Fecha y Hora
                </th>
                <th 
                  className="px-6 py-4 text-left text-gray-700 font-medium"
                  style={{ 
                    fontSize: '16px', 
                    fontWeight: 500,
                    fontFamily: 'Roboto Flex, sans-serif'
                  }}
                >
                  Tipo de Acción
                </th>
                <th 
                  className="px-6 py-4 text-left text-gray-700 font-medium"
                  style={{ 
                    fontSize: '16px', 
                    fontWeight: 500,
                    fontFamily: 'Roboto Flex, sans-serif'
                  }}
                >
                  Usuario
                </th>
                <th 
                  className="px-6 py-4 text-left text-gray-700 font-medium"
                  style={{ 
                    fontSize: '16px', 
                    fontWeight: 500,
                    fontFamily: 'Roboto Flex, sans-serif'
                  }}
                >
                  Descripción/Detalles
                </th>
                <th 
                  className="px-6 py-4 text-left text-gray-700 font-medium"
                  style={{ 
                    fontSize: '16px', 
                    fontWeight: 500,
                    fontFamily: 'Roboto Flex, sans-serif'
                  }}
                >
                  Actividad de Sesión
                </th>
                <th 
                  className="px-6 py-4 text-left text-gray-700 font-medium"
                  style={{ 
                    fontSize: '16px', 
                    fontWeight: 500,
                    fontFamily: 'Roboto Flex, sans-serif'
                  }}
                >
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
                            {/* ✅ ESTADO VACÍO - Como en la imagen de Figma */}
              {displayedData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center space-y-3">
                      {/* ✅ ICONO DE ESTADO VACÍO */}
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                        <svg 
                          className="w-8 h-8 text-gray-400" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                          />
                        </svg>
                      </div>
                      
                      {/* ✅ MENSAJE DE ESTADO VACÍO según Figma */}
                      <div className="text-center">
                        <h3 
                          className="text-gray-900 font-medium mb-1"
                          style={{ 
                            fontSize: '16px', 
                            fontWeight: 500,
                            fontFamily: 'Roboto Flex, sans-serif'
                          }}
                        >
                          No hay actividad registrada
                        </h3>
                        <p 
                          className="text-gray-500"
                          style={{ 
                            fontSize: '14px', 
                            fontWeight: 400,
                            fontFamily: 'Roboto Flex, sans-serif'
                          }}
                        >
                          Los datos de actividad aparecerán aquí cuando estén disponibles
                        </p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                // ✅ AQUÍ IRÍAN LOS DATOS SI EXISTIERAN (pero no hay datos)
                displayedData.map((activity, index) => (
                  <tr key={activity.id} className="hover:bg-gray-50 border-b border-gray-100">
                    <td className="px-6 py-4">{activity.fechaHora}</td>
                    <td className="px-6 py-4">{getActionTypeBadge(activity.tipoAccion)}</td>
                    <td className="px-6 py-4">{activity.usuario}</td>
                    <td className="px-6 py-4">{activity.descripcion}</td>
                    <td className="px-6 py-4">{getActivityStatus(activity.actividadSesion)}</td>
                    <td className="px-6 py-4">
                      <button 
                        className="text-blue-600 hover:text-blue-900 font-medium transition-colors"
                        style={{ 
                          fontSize: '14px', 
                          fontWeight: 500,
                          fontFamily: 'Roboto Flex, sans-serif'
                        }}
                      >
                        Ver detalles
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ✅ PIE DE TABLA - Solo se muestra si hay paginación */}
        {displayedData.length > 0 && pagination.totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div 
                className="text-gray-700"
                style={{ 
                  fontSize: '14px', 
                  fontWeight: 400,
                  fontFamily: 'Roboto Flex, sans-serif'
                }}
              >
                Mostrando {(pagination.currentPage * pagination.pageSize) + 1} - {Math.min((pagination.currentPage + 1) * pagination.pageSize, pagination.totalElements)} de {pagination.totalElements} registros
              </div>
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={onPageChange}
                totalElements={pagination.totalElements}
                pageSize={pagination.pageSize}
              />
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default UserActivityTable;