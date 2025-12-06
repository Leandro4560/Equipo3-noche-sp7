// frontend/src/features/repor/components/ReportFilters.jsx (VERSIÓN FINAL STOCKIA)

import React, { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input'; 
import { Select } from '@/shared/components/ui/select'; // Usa el Select simple basado en <select>

const ReportFilters = ({ onFiltersChange, onExport, isLoading }) => {
  const [filters, setFilters] = useState({
    actionType: 'Toda Actividad', 
    user: '',
    period: ''
  });

  const handleChange = (name, value) => {
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };
  
  const handleInputChange = (e) => {
    handleChange(e.target.name, e.target.value);
  }

  // Estilo sutil de borde inferior de Stockia
  const reportFilterStyle = {
    borderBottom: '1px solid #E5E7EB',
  };

  return (
    <div 
      className="bg-white pb-6" // pt/pb ajustados para espaciado
      style={reportFilterStyle}
    >
      <div className="flex items-center gap-4">
        
        {/* 1. Tipo de Acción */}
        <div className="flex-none w-[180px]"> 
          <label className="sr-only">Tipo de Acción</label>
          <Select 
            name="actionType"
            value={filters.actionType}
            onChange={handleInputChange}
            // Altura 36px y text-sm (14px) según Figma
            className="w-full h-9 border-gray-300 font-['Roboto_Flex'] text-sm"
          >
            <option value="Toda Actividad">Toda Actividad</option>
            <option value="login">Inicio de Sesión</option>
            <option value="update">Actualización</option>
            <option value="create">Creación</option>
          </Select>
        </div>

        {/* 2. Usuario */}
        <div className="flex-none w-[220px] relative"> 
          <label className="sr-only">Usuario</label>
          {/* Ícono de Lupa (Search) */}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <Input
            type="text"
            name="user"
            placeholder="Encargado de Compras" 
            value={filters.user}
            onChange={handleInputChange}
            className="w-full h-9 border-gray-300 pl-10 font-['Roboto_Flex'] text-sm"
          />
        </div>

        {/* 3. Selección de Periodo (Botón de Selección de Fecha) */}
        <div className="flex-none w-[180px]"> 
          <label className="sr-only">Selección de Periodo</label>
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white font-['Roboto_Flex'] font-medium h-9 w-full"
            onClick={() => console.log('Abrir selector de periodo')}
          >
            Seleccionar fecha
          </Button>
        </div>
        
        {/* Espaciador para empujar el botón "Ver Reporte" a la derecha */}
        <div className="flex-grow" />

        {/* 4. Botón Ver Reporte */}
        <div className="flex-none">
          <Button 
            variant="outline" 
            className="text-gray-600 border-gray-300 hover:bg-gray-50 font-['Roboto_Flex'] font-medium h-9"
            onClick={() => console.log("Ejecutar Ver Reporte")} 
          >
            Ver Reporte
          </Button>
        </div>
        
        {/* Botón Exportar (Si es necesario, aunque en esta parte de Figma no está visible) */}
        {/* <div className="flex-none">
          <Button onClick={onExport} disabled={isLoading} className="bg-blue-600 h-9 ...">
            Exportar
          </Button>
        </div> */}
      </div>
    </div>
  );
};

export default ReportFilters;