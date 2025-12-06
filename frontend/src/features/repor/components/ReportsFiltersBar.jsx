// frontend/src/features/repor/components/ReportsFiltersBar.jsx
import React from 'react';
import { Button } from '@/shared/components/ui/button';
import { Download, Filter, X } from 'lucide-react';
import UserSearchInput from './UserSearchInput';
import ActivityTypeDropdown from './ActivityTypeDropdown';
import DateRangePicker from './DateRangePicker';


const ReportsFiltersBar = ({
  filters = {},
  onFiltersChange,
  onExport,
  onClearFilters,
  isLoading = false,
  isExporting = false,
  className = ''
}) => {
  const handleFilterChange = (key, value) => {
    onFiltersChange && onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '' && value !== null);

  return (
    <div className={`bg-gray-50 border-b border-gray-100 ${className}`}>
      <div className="px-6 py-4">
        <div className="flex flex-col gap-4">
          {/* Header Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Filter className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 
                  className="text-gray-800 font-roboto-flex font-medium"
                  style={{ fontSize: '18px', fontWeight: 500 }}
                >
                  Filtros de Búsqueda
                </h2>
                <p 
                  className="text-gray-500 font-roboto-flex"
                  style={{ fontSize: '12px', fontWeight: 400 }}
                >
                  Configura los parámetros para personalizar tu reporte
                </p>
              </div>
            </div>

            {/* Export Button */}
            <Button
              onClick={onExport}
              disabled={isLoading || isExporting}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white 
                       font-roboto-flex text-sm font-medium rounded-lg transition-colors
                       disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              {isExporting ? 'Exportando...' : 'Exportar'}
            </Button>
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* User Search */}
            <div className="space-y-1">
              <label 
                className="block text-sm font-medium text-gray-700 font-roboto-flex"
                style={{ fontSize: '12px', fontWeight: 500 }}
              >
                Usuario
              </label>
              <UserSearchInput
                value={filters.user || ''}
                onChange={(value) => handleFilterChange('user', value)}
                placeholder="Buscar usuario..."
              />
            </div>

            {/* Activity Type */}
            <div className="space-y-1">
              <label 
                className="block text-sm font-medium text-gray-700 font-roboto-flex"
                style={{ fontSize: '12px', fontWeight: 500 }}
              >
                Tipo de Acción
              </label>
              <ActivityTypeDropdown
                value={filters.actionType || ''}
                onChange={(value) => handleFilterChange('actionType', value)}
              />
            </div>

            {/* Date Range */}
            <div className="space-y-1">
              <label 
                className="block text-sm font-medium text-gray-700 font-roboto-flex"
                style={{ fontSize: '12px', fontWeight: 500 }}
              >
                Periodo
              </label>
              <DateRangePicker
                value={filters.dateRange || ''}
                onChange={(value) => handleFilterChange('dateRange', value)}
                placeholder="Seleccionar periodo"
              />
            </div>

            {/* Search Button - Column 4 */}
            <div className="space-y-1">
              <label className="block text-sm font-medium text-transparent">
                Acciones
              </label>
              <div className="flex gap-2">
                <Button
                  onClick={() => onFiltersChange && onFiltersChange(filters)}
                  disabled={isLoading}
                  className="flex-1 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white 
                           font-roboto-flex text-sm font-medium rounded-lg transition-colors
                           disabled:opacity-50"
                >
                  Buscar
                </Button>
                
                {hasActiveFilters && (
                  <Button
                    variant="outline"
                    onClick={onClearFilters}
                    className="h-10 px-3 border-gray-200 text-gray-600 hover:bg-gray-50 
                             rounded-lg transition-colors"
                    title="Limpiar filtros"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Active Filters Summary */}
          {hasActiveFilters && (
            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center gap-2 flex-wrap">
                <span 
                  className="text-gray-600 font-roboto-flex font-medium"
                  style={{ fontSize: '12px', fontWeight: 500 }}
                >
                  Filtros activos:
                </span>
                
                {filters.user && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 
                                 rounded-full text-xs font-roboto-flex font-medium">
                    Usuario: {filters.user}
                    <button
                      onClick={() => handleFilterChange('user', '')}
                      className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                
                {filters.actionType && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 
                                 rounded-full text-xs font-roboto-flex font-medium">
                    Acción: {filters.actionType}
                    <button
                      onClick={() => handleFilterChange('actionType', '')}
                      className="ml-1 hover:bg-green-200 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                
                {filters.dateRange && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-800 
                                 rounded-full text-xs font-roboto-flex font-medium">
                    Periodo: {filters.dateRange}
                    <button
                      onClick={() => handleFilterChange('dateRange', '')}
                      className="ml-1 hover:bg-purple-200 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportsFiltersBar;