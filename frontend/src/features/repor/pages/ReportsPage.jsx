import React from 'react';
import ReporteActividad from '../components/ReporteActividad';

const ReportsPage = () => {
    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">
                    Reportes
                </h1>
                
                <ReporteActividad />
            </div>
        </div>
    );
};

export default ReportsPage;
