import React, { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Select } from '@/shared/components/ui/select'; // ← SOLO Select
import { Calendar, Filter, Download } from 'lucide-react';

const ReportFilters = ({ onFiltersChange, onExport }) => {
  const [filters, setFilters] = useState({
    actionType: '',
    user: '',
    startDate: '',
    endDate: ''
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  return (
    <div className="bg-white rounded-lg shadow-report p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-heading-4 text-gray-800 font-roboto-flex">
          Filtros de Reporte
        </h2>
        <Button
          variant="stokia"
          onClick={onExport}
          className="flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span className="text-button">Exportar Reporte</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Filtro de Tipo de Acción */}
        <div>
          <label className="block text-body-small text-gray-600 mb-2 font-roboto-flex">
            Tipo de Acción
          </label>
          <Select 
            value={filters.actionType}
            onChange={(e) => handleFilterChange('actionType', e.target.value)}
          >
            <option value="">Seleccionar tipo</option>
            <option value="login">Inicio de Sesión</option>
            <option value="logout">Cierre de Sesión</option>
            <option value="create">Creación</option>
            <option value="update">Actualización</option>
            <option value="delete">Eliminación</option>
            <option value="view">Visualización</option>
          </Select>
        </div>

        {/* Filtro de Usuario */}
        <div>
          <label className="block text-body-small text-gray-600 mb-2 font-roboto-flex">
            Usuario
          </label>
          <Input
            type="text"
            placeholder="Buscar usuario..."
            value={filters.user}
            onChange={(e) => handleFilterChange('user', e.target.value)}
            className="w-full"
          />
        </div>

        {/* Fecha de Inicio */}
        <div>
          <label className="block text-body-small text-gray-600 mb-2 font-roboto-flex">
            Fecha de Inicio
          </label>
          <div className="relative">
            <Input
              type="date"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
              className="w-full pr-10"
            />
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Fecha de Fin */}
        <div>
          <label className="block text-body-small text-gray-600 mb-2 font-roboto-flex">
            Fecha de Fin
          </label>
          <div className="relative">
            <Input
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              className="w-full pr-10"
            />
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportFilters;