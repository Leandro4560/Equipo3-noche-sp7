import React from 'react';
import ReporteActividad from '../components/ReporteActividad';

// Página de desarrollo - SIN protección de autenticación
const ReportsDevPage = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header simple para desarrollo */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    🚧 DESARROLLO - Reporte de Usuario
                </h1>
                <p className="text-sm text-gray-500">
                    Vista de desarrollo sin autenticación
                </p>
            </div>

            {/* Tu componente */}
            <div className="max-w-7xl mx-auto px-6">
                <ReporteActividad />
            </div>
        </div>
    );
};

export default ReportsDevPage;
