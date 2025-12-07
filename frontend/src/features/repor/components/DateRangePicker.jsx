// frontend/src/features/repor/components/DateRangePicker.jsx

import React, { useState, useEffect } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Calendar } from '@/shared/components/ui/calendar';
import { CalendarDays, X } from 'lucide-react';

// El valor hexadecimal del color Stockia Primary/600 es #436086 (CORREGIDO DE B6 a 86)
const STOCKIA_PRIMARY_600 = '#436086';
// Tono un poco más oscuro para el hover, estimado.
const STOCKIA_PRIMARY_700 = '#345070'; 

const DateRangePicker = ({ onDateRangeChange, selectedRange = null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempRange, setTempRange] = useState(selectedRange);

  useEffect(() => {
        setTempRange(selectedRange);
   }, [selectedRange]);


  const presetRanges = [
    {
      label: 'Últimos 7 días',
      getValue: () => ({
        from: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        to: new Date()
      })
    },
    {
      label: 'Últimos 30 días',
      getValue: () => ({
        from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        to: new Date()
      })
    },
    {
      label: 'Este mes',
      getValue: () => {
        const now = new Date();
        return {
          from: new Date(now.getFullYear(), now.getMonth(), 1),
          to: new Date(now.getFullYear(), now.getMonth() + 1, 0)
        };
      }
    },
    {
      label: 'Mes anterior',
      getValue: () => {
        const now = new Date();
        return {
          from: new Date(now.getFullYear(), now.getMonth() - 1, 1),
          to: new Date(now.getFullYear(), now.getMonth(), 0)
        };
      }
    }
  ];

  const formatDateRange = (range) => {
    if (!range || !range.from) return 'Seleccionar fecha';
    
    const formatDate = (date) => date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });

    if (range.to) {
      return `${formatDate(range.from)} - ${formatDate(range.to)}`;
    } else {
      return formatDate(range.from);
    }
  };

  const handlePresetClick = (preset) => {
    const range = preset.getValue();
    setTempRange(range);
  };

  const handleApply = () => {
    onDateRangeChange(tempRange);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempRange(selectedRange); 
    setIsOpen(false);
  };

  const handleClear = () => {
    setTempRange(null);
    onDateRangeChange(null);
    setIsOpen(false);
  };

  return (
    <>
      {/* 1. BOTÓN PRINCIPAL (APLICANDO CLASES TAILWIND PARA COLOR Y HOVER) */}
      <Button
        onClick={() => setIsOpen(true)}
        className={`
            w-full sm:w-auto justify-start h-9 text-white font-['Roboto_Flex']
            bg-[${STOCKIA_PRIMARY_600}] 
            hover:bg-[${STOCKIA_PRIMARY_700}]
        `} 
      >
        <CalendarDays className="mr-2 h-4 w-4" />
        {formatDateRange(selectedRange)}
      </Button>

      {/* 2. MODAL (Renderizado Condicional) */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCancel();
          }}
        >
          <div 
                className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold font-['Roboto_Flex']">
                Seleccionar Rango de Fechas
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancel}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Presets (Botones Ghost) */}
                <div className="space-y-2">
                  <h4 className="font-medium text-sm font-['Roboto_Flex'] text-gray-700">
                    Rangos Predefinidos
                  </h4>
                  <div className="space-y-1">
                    {presetRanges.map((preset, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePresetClick(preset)}
                        className="w-full justify-start font-normal text-left h-8 font-['Roboto_Flex'] hover:bg-gray-100"
                      >
                        {preset.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Calendar */}
                <div className="lg:col-span-2">
                  <h4 className="font-medium text-sm font-['Roboto_Flex'] text-gray-700 mb-3">
                    Selección Personalizada
                  </h4>
                  <Calendar
                    mode="range"
                    selected={tempRange}
                    onSelect={setTempRange}
                    numberOfMonths={2}
                    className="rounded-md border"
                  />
                </div>
              </div>

              {/* Selected Range Display */}
              {tempRange && (
                <div className="mt-4 p-3 bg-gray-50 rounded-md">
                  <p className="text-sm font-['Roboto_Flex'] text-gray-600">
                    <span className="font-medium">Rango seleccionado:</span>{' '}
                    {formatDateRange(tempRange)}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t bg-gray-50">
              {/* Botón Limpiar (Outline o Ghost) */}
              <Button
                variant="outline"
                onClick={handleClear}
                className="font-['Roboto_Flex'] text-gray-700 border-gray-300 hover:bg-gray-100"
              >
                Limpiar
              </Button>
              <div className="space-x-2">
                {/* Botón Cancelar (Outline) */}
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  className="font-['Roboto_Flex'] text-gray-700 border-gray-300 hover:bg-gray-100"
                >
                  Cancelar
                </Button>
                {/* Botón Aplicar (APLICANDO CLASES TAILWIND PARA COLOR Y HOVER) */}
                <Button
                  onClick={handleApply}
                  disabled={!tempRange || !tempRange.from || !tempRange.to}
                  className={`
                        font-['Roboto_Flex'] text-white
                        bg-[${STOCKIA_PRIMARY_600}] 
                        hover:bg-[${STOCKIA_PRIMARY_700}]
                    `}
                >
                  Aplicar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DateRangePicker;