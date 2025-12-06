// frontend/src/features/reports/components/DateRangePicker.jsx
import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const DateRangePicker = ({ 
  placeholder = "12 Nov 2025 - 28 Nov 2025",
  value,
  onChange,
  className,
  disabled = false 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleApply = () => {
    if (startDate && endDate) {
      const formattedRange = `${new Date(startDate).toLocaleDateString('es-ES', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      })} - ${new Date(endDate).toLocaleDateString('es-ES', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      })}`;
      
      if (onChange) {
        onChange({
          startDate,
          endDate,
          formatted: formattedRange
        });
      }
    }
    setIsOpen(false);
  };

  const displayText = value?.formatted || placeholder;

  return (
    <div className="relative">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={twMerge(
          // Design Tokens según Figma
          "inline-flex items-center justify-between w-full",
          "font-medium transition-all duration-200 cursor-pointer",
          "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
          "text-sm font-medium leading-sm text-left", // Roboto Flex 14px/500
          "text-gray-800 bg-white", // Colores específicos
          "border border-gray-300 rounded-lg", // Border radius 8px
          "px-4 py-2", // Padding estándar
          "shadow-[2px_2px_4px_rgba(0,0,0,0.12)]", // Sombra específica de Figma
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <Calendar className="w-4 h-4 mr-2 text-gray-400" />
        <span className="truncate text-gray-700">{displayText}</span>
        <svg 
          className={twMerge(
            "w-4 h-4 ml-2 transition-transform duration-200 text-gray-400",
            isOpen && "rotate-180"
          )} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-80 mt-1 bg-white border border-gray-300 shadow-[2px_2px_4px_rgba(0,0,0,0.12)] rounded-lg z-50 p-4">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha de Inicio
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha de Fin
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 font-medium"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
              >
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}

      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default DateRangePicker;