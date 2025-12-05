import React, { useState } from 'react';
import ReporteFiltros from './ReporteFiltros';

const ReporteActividad = () => {
    const [filtrosActivos, setFiltrosActivos] = useState(null);
    
    const shadowStyle = { boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' };
    const titleClasses = "text-xl font-medium font-roboto-flex text-gray-800";
    const descriptionClasses = "text-sm font-normal font-roboto-flex text-gray-500 mb-6";

    const handleFilterChange = (filtros) => {
        setFiltrosActivos(filtros);
        // Aquí harás la llamada a la API cuando implementes el backend
        console.log('Filtros aplicados:', filtros);
    };

    return (
        <div className="bg-white p-6 rounded-lg" style={shadowStyle}>
            <h2 className={titleClasses}>
                Reporte de Actividad de Usuarios
            </h2>
            <p className={descriptionClasses}>
                Consulta de un resumen de las actividades de los usuarios, con reportes amplios de filtrar por día, semana o mes.
            </p>

            <ReporteFiltros onFilterChange={handleFilterChange} />

            <div className="mt-8 border-t border-gray-200 pt-4">
                {filtrosActivos ? (
                    <div className="text-center text-gray-600 p-10 font-roboto-flex">
                        <p>Filtros aplicados: {JSON.stringify(filtrosActivos)}</p>
                        <p className="mt-2">Aquí irá la tabla con los resultados...</p>
                    </div>
                ) : (
                    <p className="text-center text-gray-400 p-10 font-roboto-flex">
                        Selecciona filtros y haz clic en "Ver reporte" para mostrar los datos.
                    </p>
                )}
            </div>
        </div>
    );
};

export default ReporteActividad;