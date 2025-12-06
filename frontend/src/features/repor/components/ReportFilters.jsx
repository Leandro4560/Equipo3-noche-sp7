import React, { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Calendar, Filter, Download, ChevronDown } from 'lucide-react';

const ReportFilters = ({ onFiltersChange, onExport, isLoading = false }) => {
  const [filters, setFilters] = useState({
    actionType: '',
    user: '',
    startDate: '',
    endDate: ''
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    if (onFiltersChange) {
      onFiltersChange(newFilters);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-report border border-gray-100">
      {/* Header de Filtros */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Filter className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-medium text-gray-900 font-roboto-flex">
                Filtros de Reporte
              </h2>
              <p className="text-sm text-gray-500 font-roboto-flex">
                Configura los parámetros para generar tu reporte
              </p>
            </div>
          </div>
          
          <Button
            variant="stokia"
            onClick={onExport}
            disabled={isLoading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white 
                     px-4 py-2.5 rounded-lg transition-all duration-200 
                     shadow-sm hover:shadow-md disabled:opacity-50 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium font-roboto-flex">
              {isLoading ? 'Generando...' : 'Exportar Reporte'}
            </span>
          </Button>
        </div>
      </div>

      {/* Grid de Filtros - Completamente Responsivo */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          
          {/* Filtro de Tipo de Acción */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-700 font-medium font-roboto-flex">
              Tipo de Acción
            </label>
            <div className="relative">
              <select 
                value={filters.actionType}
                onChange={(e) => handleFilterChange('actionType', e.target.value)}
                className="w-full h-10 px-3 pr-8 bg-white border border-gray-200 rounded-lg
                         text-base text-gray-900 font-roboto-flex
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         hover:border-gray-300 transition-all duration-200
                         disabled:bg-gray-50 disabled:cursor-not-allowed
                         appearance-none cursor-pointer"
              >
                <option value="" className="text-gray-500">Seleccionar tipo</option>
                <option value="login">Inicio de Sesión</option>
                <option value="logout">Cierre de Sesión</option>
                <option value="create">Creación</option>
                <option value="update">Actualización</option>
                <option value="delete">Eliminación</option>
                <option value="view">Visualización</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 
                                   w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Filtro de Usuario */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-700 font-medium font-roboto-flex">
              Usuario
            </label>
            <Input
              type="text"
              placeholder="Buscar usuario..."
              value={filters.user}
              onChange={(e) => handleFilterChange('user', e.target.value)}
              className="w-full h-10 px-3 bg-white border border-gray-200 rounded-lg
                       text-base text-gray-900 font-roboto-flex placeholder:text-gray-400
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       hover:border-gray-300 transition-all duration-200"
            />
          </div>

          {/* Fecha de Inicio */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-700 font-medium font-roboto-flex">
              Fecha de Inicio
            </label>
            <div className="relative">
              <Input
                type="date"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                className="w-full h-10 px-3 pr-10 bg-white border border-gray-200 rounded-lg
                         text-base text-gray-900 font-roboto-flex
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         hover:border-gray-300 transition-all duration-200
                         [&::-webkit-calendar-picker-indicator]:opacity-0"
              />
              {/* 🔵 CALENDAR ICON WITH BLUE COLOR - AQUÍ ESTÁ LA MODIFICACIÓN PRINCIPAL */}
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 
                                w-[18px] h-[18px] text-blue-600 pointer-events-none" />
            </div>
          </div>

          {/* Fecha de Fin */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-700 font-medium font-roboto-flex">
              Fecha de Fin
            </label>
            <div className="relative">
              <Input
                type="date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                className="w-full h-10 px-3 pr-10 bg-white border border-gray-200 rounded-lg
                         text-base text-gray-900 font-roboto-flex
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         hover:border-gray-300 transition-all duration-200
                         [&::-webkit-calendar-picker-indicator]:opacity-0"
              />
              {/* 🔵 CALENDAR ICON WITH BLUE COLOR - AQUÍ ESTÁ LA MODIFICACIÓN PRINCIPAL */}
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 
                                w-[18px] h-[18px] text-blue-600 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Botón de Limpiar Filtros */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={() => {
              const clearedFilters = {
                actionType: '',
                user: '',
                startDate: '',
                endDate: ''
              };
              setFilters(clearedFilters);
              if (onFiltersChange) onFiltersChange(clearedFilters);
            }}
            className="text-sm text-gray-500 hover:text-blue-600 
                     font-roboto-flex transition-colors duration-200
                     underline decoration-dotted underline-offset-4
                     hover:decoration-solid"
          >
            Limpiar todos los filtros
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportFilters;