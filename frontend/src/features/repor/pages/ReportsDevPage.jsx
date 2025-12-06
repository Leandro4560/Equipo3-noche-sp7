import React from 'react';
import ReportsPage from './ReportsPage';

// Página de desarrollo - SIMPLIFICADA para que funcione
const ReportsDevPage = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header simple para desarrollo */}
            <div className="bg-blue-600 text-white px-6 py-4 shadow-md">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-xl font-bold">🚧 DESARROLLO - Reporte de Usuarios</h1>
                    <p className="text-blue-100 text-sm">Vista sin autenticación para desarrollo</p>
                </div>
            </div>
            
            {/* Contenido principal */}
            <div className="w-full">
                <ReportsPage />
            </div>
        </div>
    );
};

export default ReportsDevPage;