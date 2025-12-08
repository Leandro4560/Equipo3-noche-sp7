// frontend/src/features/repor/components/ReportFilters.jsx

import React, { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input'; 
import { NativeSelect } from '@/shared/components/ui/native-select';
import DateRangePicker from './DateRangePicker';
import { Search, FileText, Download, X } from 'lucide-react';

// Definir el mapeo de los valores internos a las etiquetas de visualización
const actionTypeLabels = {
    'login': 'Inicio de Sesión',
    'logout': 'Cierre de Sesión',
    'create': 'Creación',
    'update': 'Actualización',
    'delete': 'Eliminación',
    'view': 'Consulta',
    'export': 'Exportación',
    '': 'Toda Actividad', 
};

const ReportFilters = ({ 
    onFiltersChange = () => {}, 
    onExport = () => {}, 
    onGenerateReport = () => {},
    isLoading = false 
}) => {
    // Estado de los filtros
    const [filters, setFilters] = useState({
        actionType: '',
        user: '',
        dateRange: null
    });

    const handleChange = (name, value) => {
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };
    
    const handleInputChange = (e) => {
        handleChange(e.target.name, e.target.value);
    };

    const handleDateRangeChange = (dateRange) => {
        handleChange('dateRange', dateRange);
    };

    const handleGenerateReport = () => {
        onGenerateReport(filters);
    };

    const handleClearFilters = () => {
        const clearedFilters = {
            actionType: '',
            user: '',
            dateRange: null
        };
        setFilters(clearedFilters);
        onFiltersChange(clearedFilters);
    };

    const isFilterApplied = () => {
        return filters.actionType || filters.user || filters.dateRange;
    };

    const formatDateRangeForDisplay = (range) => {
        if (!range || !range.from) return null;
        
        const formatDate = (date) => date.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit'
        });

        if (range.to) {
            return `${formatDate(range.from)} - ${formatDate(range.to)}`;
        } else {
            return formatDate(range.from);
        }
    };
    
    const getActionTypeLabel = (value) => {
        return actionTypeLabels[value] || value; 
    };

    // 🛑 INICIO DEL RETURN DENTRO DE LA FUNCIÓN
    return (
        <div className="bg-white border-b border-gray-200 pb-6">
            <div className="flex flex-wrap items-center gap-4">
                
                {/* 1. Tipo de Acción */}
                <div className="flex-none w-full sm:w-[180px]"> 
                    <label className="sr-only">Tipo de Acción</label>
                    <NativeSelect 
                        name="actionType"
                        value={filters.actionType}
                        onChange={handleInputChange}
                        className="w-full h-9 border-gray-300 font-['Roboto_Flex'] text-sm rounded-md"
                    >
                        <option value="">Toda Actividad</option>
                        <option value="login">Inicio de Sesión</option> 
                        <option value="logout">Cierre de Sesión</option>
                        <option value="create">Creación</option>
                        <option value="update">Actualización</option>
                        <option value="delete">Eliminación</option>
                        <option value="view">Consulta</option>
                        <option value="export">Exportación</option>
                    </NativeSelect>
                </div>

                {/* 2. Usuario (Input de búsqueda) */}
                <div className="flex-none w-full sm:w-[220px] relative"> 
                    <label className="sr-only">Buscar Usuario</label>
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                        type="text"
                        name="user"
                        placeholder="Buscar por usuario..." 
                        value={filters.user}
                        onChange={handleInputChange}
                        className="w-full h-9 border-gray-300 pl-10 font-['Roboto_Flex'] text-sm"
                    />
                </div>

                {/* 3. Selector de Fecha (CON ESTILOS DE DISEÑO APLICADOS) */}
                <div className="flex-none w-full sm:w-[220px]"> 
                    <label className="sr-only">Selección de Periodo</label>
                    <DateRangePicker
                        selectedRange={filters.dateRange}
                        onDateRangeChange={handleDateRangeChange}
                        // Estilos basados en especificaciones:
                        // border-radius: 8px -> rounded-lg
                        // border: 1px solid #A8B3B8 (Neutral-300)
                        // background: #436086 (Primary-600 Activo)
                        // box-shadow: 2px 2px 4px 0 rgba(0, 0, 0, 0.12) -> shadow-md shadow-black/20
                        className="w-full h-9 rounded-lg border border-[#A8B3B8] 
                                    bg-[#436086] text-white shadow-md shadow-black/20 
                                    font-['Roboto_Flex'] text-sm hover:bg-[#344D71]" // Se añade un hover oscuro para UX
                    />
                </div>
                
                {/* Espaciador y Botones */}
                <div className="flex-grow hidden sm:block" />
                
                {/* 4. Botón Ver Reporte */}
                <div className="flex-none w-full sm:w-auto">
                    <Button 
                        onClick={handleGenerateReport}
                        disabled={isLoading}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-['Roboto_Flex'] font-medium h-9 min-w-[120px]"
                    >
                        {isLoading ? (
                            <div className="flex items-center">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Generando...
                            </div>
                        ) : (
                            <>
                                <FileText className="mr-2 h-4 w-4" />
                                Ver Reporte
                            </>
                        )}
                    </Button>
                </div>
                
                {/* 5. Botón Exportar */}
                <div className="flex-none w-full sm:w-auto">
                    <Button 
                        variant="outline"
                        onClick={onExport} 
                        disabled={isLoading || !isFilterApplied()}
                        className="w-full sm:w-auto text-gray-600 border-gray-300 hover:bg-gray-50 font-['Roboto_Flex'] font-medium h-9 min-w-[100px]"
                    >
                        <Download className="mr-2 h-4 w-4" />
                        Exportar
                    </Button>
                </div>

                {/* 6. Botón Limpiar Filtros */}
                {isFilterApplied() && (
                    <div className="flex-none w-full sm:w-auto">
                        <Button 
                            variant="ghost"
                            onClick={handleClearFilters}
                            className="w-full sm:w-auto text-gray-500 hover:text-gray-700 font-['Roboto_Flex'] font-medium h-9"
                        >
                            <X className="mr-2 h-4 w-4" />
                            Limpiar
                        </Button>
                    </div>
                )}
            </div>

            {/* Indicador de filtros aplicados */}
            {isFilterApplied() && (
                <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-xs font-medium text-gray-500 font-['Roboto_Flex']">
                        Filtros aplicados:
                    </span>
                    
                    {filters.actionType && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 font-['Roboto_Flex']">
                            **Acción:** {getActionTypeLabel(filters.actionType)}
                            <button
                                onClick={() => handleChange('actionType', '')}
                                className="ml-1 text-blue-600 hover:text-blue-800"
                            >
                                ×
                            </button>
                        </span>
                    )}
                    
                    {filters.user && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 font-['Roboto_Flex']">
                            **Usuario:** {filters.user}
                            <button
                                onClick={() => handleChange('user', '')}
                                className="ml-1 text-green-600 hover:text-green-800"
                            >
                                ×
                            </button>
                        </span>
                    )}
                    
                    {filters.dateRange && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 font-['Roboto_Flex']">
                            **Fecha:** {formatDateRangeForDisplay(filters.dateRange)}
                            <button
                                onClick={() => handleChange('dateRange', null)}
                                className="ml-1 text-purple-600 hover:text-purple-800"
                            >
                                ×
                            </button>
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}; // 🛑 FIN DE LA FUNCIÓN

export default ReportFilters;