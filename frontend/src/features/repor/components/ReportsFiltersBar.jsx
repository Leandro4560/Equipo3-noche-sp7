import React from 'react';
import { Filter } from 'lucide-react';
import DateRangePicker from './DateRangePicker';
import ActivityTypeDropdown from './ActivityTypeDropdown';
import UserSearchInput from './UserSearchInput';

const ReportsFiltersBar = ({
  filters,
  onFiltersChange,
  className
}) => {
  const handleDateRangeChange = (dateRange) => {
    onFiltersChange({
      ...filters,
      dateRange
    });
  };

  const handleActivityTypeChange = (activityType) => {
    onFiltersChange({
      ...filters,
      activityType
    });
  };

  const handleUserSearchChange = (userSearch) => {
    onFiltersChange({
      ...filters,
      userSearch
    });
  };

  return (
    <div className={`bg-white rounded-lg shadow-[2px_2px_4px_rgba(0,0,0,0.12)] p-6 mb-6 ${className || ''}`}>
      {/* Header de Filtros */}
      <div className="flex items-center mb-4">
        <Filter className="w-5 h-5 mr-2 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-800">
          Filtros de Reporte
        </h3>
      </div>

      {/* Grid de Filtros - Responsive */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Filtro de Rango de Fechas */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Período
          </label>
          <DateRangePicker
            placeholder="Seleccionar fechas"
            value={filters.dateRange}
            onChange={handleDateRangeChange}
          />
        </div>

        {/* Filtro de Tipo de Actividad */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Tipo de Actividad
          </label>
          <ActivityTypeDropdown
            placeholder="Toda Actividad"
            value={filters.activityType}
            onChange={handleActivityTypeChange}
          />
        </div>

        {/* Filtro de Usuario */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Usuario
          </label>
          <UserSearchInput
            placeholder="Buscar usuario..."
            value={filters.userSearch}
            onChange={handleUserSearchChange}
          />
        </div>
      </div>

      {/* Botón de Limpiar Filtros */}
      <div className="flex justify-end mt-4">
        <button
          type="button"
          onClick={() => onFiltersChange({
            dateRange: null,
            activityType: 'all',
            userSearch: ''
          })}
          className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors"
        >
          Limpiar filtros
        </button>
      </div>
    </div>
  );
};

export default ReportsFiltersBar;