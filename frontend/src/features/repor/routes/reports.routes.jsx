// frontend/src/features/repor/routes/reports.routes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ReportsPage from '../pages/ReportsPage';
import UserActivityReportPage from './UserActivityReportPage';
import ReportsDevPage from '../pages/ReportsDevPage';

/**
 * Configuración de rutas para el módulo de reportes
 * Todas las rutas sin paginación según los requerimientos
 */
const ReportsRoutes = () => {
  return (
    <Routes>
      {/* Ruta principal de reportes */}
      <Route 
        index 
        element={<ReportsPage />} 
      />
      
      {/* Ruta específica para reporte de actividades de usuario */}
      <Route 
        path="user-activity" 
        element={<UserActivityReportPage />} 
      />
      
      {/* Ruta de desarrollo para pruebas */}
      <Route 
        path="dev" 
        element={<ReportsDevPage />} 
      />
      
      {/* Ruta catch-all para reportes no encontrados */}
      <Route 
        path="*" 
        element={
          <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="text-center">
              <h2 
                className="text-gray-800 font-roboto-flex font-semibold mb-2"
                style={{ fontSize: '24px', fontWeight: 600 }}
              >
                Reporte no encontrado
              </h2>
              <p 
                className="text-gray-600 font-roboto-flex mb-4"
                style={{ fontSize: '14px', fontWeight: 400 }}
              >
                El reporte que buscas no existe o ha sido movido.
              </p>
              <button
                onClick={() => window.history.back()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                         font-roboto-flex text-sm font-medium transition-colors"
              >
                Volver
              </button>
            </div>
          </div>
        } 
      />
    </Routes>
  );
};

export default ReportsRoutes;