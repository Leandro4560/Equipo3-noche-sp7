// frontend/src/features/repor/components/DateRangePicker.jsx
import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const DateRangePicker = ({ 
  placeholder = "Seleccionar periodo",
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
      const formattedRange = `${startDate} - ${endDate}`;
      onChange && onChange(formattedRange);
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setStartDate('');
    setEndDate('');
    onChange && onChange('');
    setIsOpen(false);
  };

  return (
    <div className={twMerge("relative", className)}>
      {/* Date Range Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled}
        className="w-full h-10 px-3 pr-10 bg-white border border-gray-200 rounded-lg
                 text-left text-base font-roboto-flex text-gray-700
                 hover:border-gray-300 hover:bg-blue-50 
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                 disabled:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-400
                 transition-all duration-200 flex items-center justify-between"
      >
        <span className={value ? "text-gray-900" : "text-gray-500"}>
          {value || placeholder}
        </span>
        {/* 🔵 CALENDAR ICON WITH BLUE COLOR - MODIFICACIÓN PRINCIPAL */}
        <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 
                      rounded-lg shadow-lg z-50 p-4">
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-800 font-roboto-flex">
              Seleccionar Rango de Fechas
            </h3>
            
            {/* Date Inputs */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-600 font-roboto-flex mb-1">
                  Fecha de Inicio
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 font-roboto-flex mb-1">
                  Fecha de Fin
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={handleClear}
                className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 
                         font-roboto-flex transition-colors"
              >
                Limpiar
              </button>
              <button
                type="button"
                onClick={handleApply}
                disabled={!startDate || !endDate}
                className="px-4 py-1.5 bg-blue-600 text-white text-sm font-medium 
                         rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed
                         font-roboto-flex transition-colors"
              >
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;