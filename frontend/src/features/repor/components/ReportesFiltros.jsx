import React, { useState } from 'react';
import { Calendar } from 'lucide-react';

const ReporteFiltros = ({ onFilterChange }) => { // ← Agregar prop para comunicación
    const [tipoAccion, setTipoAccion] = useState('Toda Actividad');
    const [usuario, setUsuario] = useState('');
    const [rangoFechas, setRangoFechas] = useState('19 Nov 2025 - 26 Nov 2025');

    const opcionesAccion = ['Toda Actividad', 'Login', 'Logout', 'Creación', 'Edición'];

    const handleVerReporte = () => {
        const filtros = { tipoAccion, usuario, rangoFechas };
        onFilterChange?.(filtros); 
    };

    const baseInputClasses = "border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm font-roboto-flex";
    const baseLabelClasses = "text-xs font-normal text-gray-600 mb-1 block";

    return (
        <div className="flex flex-wrap items-end gap-4 p-4">
            {/* Tus inputs existentes... */}
            
            <button 
                onClick={handleVerReporte} 
                className="bg-blue-600 text-white px-4 py-2 rounded-md h-[42px] hover:bg-blue-700 transition duration-150 text-sm font-medium font-roboto-flex"
            >
                Ver reporte
            </button>
        </div>
    );
};

export default ReporteFiltros;