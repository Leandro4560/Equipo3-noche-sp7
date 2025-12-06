// frontend/src/features/reports/components/ActivityTypeDropdown.jsx
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const ACTIVITY_TYPES = [
  { label: "Toda Actividad", value: "all" },
  { label: "Iniciar Sesión", value: "login" },
  { label: "Cerrar Sesión", value: "logout" },
  { label: "Crear", value: "create" },
  { label: "Actualizar", value: "update" },
  { label: "Eliminar", value: "delete" },
  { label: "Ver", value: "view" }
];

const ActivityTypeDropdown = ({ 
  placeholder = "Toda Actividad",
  value,
  onChange,
  className,
  disabled = false 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (optionValue) => {
    setIsOpen(false);
    if (onChange) {
      onChange(optionValue);
    }
  };

  const selectedOption = ACTIVITY_TYPES.find(option => option.value === value);
  const displayText = selectedOption ? selectedOption.label : placeholder;

  return (
    <div className="relative">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={twMerge(
          // Design Tokens específicos para filtros
          "inline-flex items-center justify-between w-full",
          "font-medium transition-all duration-200 cursor-pointer",
          "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
          "text-sm font-medium leading-sm text-left", // Roboto Flex 14px/500
          "text-gray-800 bg-white", // Colores del sistema
          "border border-gray-300 rounded-lg", // Border radius 8px
          "px-4 py-2", // Padding consistente
          "shadow-[0px_1px_2px_rgba(0,0,0,0.05)]", // Sombra sutil
          "hover:border-gray-400", // Hover state
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="truncate text-gray-700">{displayText}</span>
        <ChevronDown 
          className={twMerge(
            "w-4 h-4 ml-2 transition-transform duration-200 text-gray-400",
            isOpen && "rotate-180"
          )} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-300 shadow-[2px_2px_4px_rgba(0,0,0,0.12)] rounded-lg z-50 max-h-60 overflow-auto">
          {ACTIVITY_TYPES.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className={twMerge(
                "w-full px-4 py-2 text-left text-sm font-medium hover:bg-gray-50 focus:bg-gray-50 focus:outline-none transition-colors",
                "first:rounded-t-lg last:rounded-b-lg",
                value === option.value && "bg-blue-50 text-blue-700"
              )}
              role="option"
              aria-selected={value === option.value}
            >
              {option.label}
            </button>
          ))}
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

export default ActivityTypeDropdown;