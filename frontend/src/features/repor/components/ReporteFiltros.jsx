import React, { useState } from 'react';
import { Calendar } from 'lucide-react';

const ReporteFiltros = ({ onFilterChange }) => {
    const [tipoAccion, setTipoAccion] = useState('Toda Actividad');
    const [usuario, setUsuario] = useState('');
    const [rangoFechas, setRangoFechas] = useState('19 Nov 2025 - 26 Nov 2025');

    const opcionesAccion = ['Toda Actividad', 'Login', 'Logout', 'Creación', 'Edición'];

    const handleVerReporte = () => {
        const filtros = { tipoAccion, usuario, rangoFechas };
        onFilterChange?.(filtros);
    };

    return (
        <div className="flex flex-wrap items-end gap-4 p-6 bg-white">
            {/* Tipo de Acción */}
            <div className="min-w-[160px]">
                <label className="block text-xs font-normal text-gray-600 mb-2 font-roboto-flex">
                    Tipo de Acción
                </label>
                <select 
                    value={tipoAccion}
                    onChange={(e) => setTipoAccion(e.target.value)}
                    className="w-full border border-gray-300 rounded-md py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm font-roboto-flex font-normal text-gray-800 bg-white"
                >
                    {opcionesAccion.map(op => (
                        <option key={op} value={op}>{op}</option>
                    ))}
                </select>
            </div>

            {/* Usuario */}
            <div className="min-w-[220px]">
                <label className="block text-xs font-normal text-gray-600 mb-2 font-roboto-flex">
                    Usuario
                </label>
                <input 
                    type="text"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    placeholder="Encargado de Compras"
                    className="w-full border border-gray-300 rounded-md py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm font-roboto-flex font-normal text-gray-800 placeholder:text-gray-400"
                />
            </div>

            {/* Selección de Periodo */}
            <div className="min-w-[200px]">
                <label className="block text-xs font-normal text-gray-600 mb-2 font-roboto-flex">
                    Selección de periodo
                </label>
                <div className="relative">
                    <div className="w-full border border-gray-300 rounded-md py-2.5 px-3 bg-white cursor-pointer flex items-center justify-between hover:border-gray-400 transition-colors">
                        <span className="text-sm font-medium text-gray-800 font-roboto-flex">
                            {rangoFechas}
                        </span>
                        <Calendar className="w-4 h-4 text-gray-500 ml-2 flex-shrink-0" />
                    </div>
                </div>
            </div>
            
            {/* Botón Ver Reporte */}
            <div>
                <button 
                    onClick={handleVerReporte}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md font-roboto-flex font-medium text-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    Ver reporte
                </button>
            </div>
        </div>
    );
};

export default ReporteFiltros;
