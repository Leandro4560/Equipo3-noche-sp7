// frontend/src/features/repor/components/ActivityTypeDropdown.jsx
import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Filter } from 'lucide-react';

/**
 * Componente dropdown para seleccionar tipos de actividad
 */
const ActivityTypeDropdown = ({
  value = '',
  onChange,
  placeholder = 'Tipo de Acción',
  disabled = false,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activityTypes = [
    { value: '', label: 'Todos los tipos', icon: '📋', color: 'text-gray-600' },
    { value: 'login', label: 'Inicio de Sesión', icon: '🔓', color: 'text-green-600' },
    { value: 'logout', label: 'Cierre de Sesión', icon: '🔒', color: 'text-red-600' },
    { value: 'create', label: 'Creación', icon: '➕', color: 'text-blue-600' },
    { value: 'update', label: 'Actualización', icon: '✏️', color: 'text-yellow-600' },
    { value: 'delete', label: 'Eliminación', icon: '🗑️', color: 'text-red-600' },
    { value: 'view', label: 'Visualización', icon: '👁️', color: 'text-purple-600' }
  ];

  const selectedOption = activityTypes.find(type => type.value === value) || activityTypes[0];

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelect = (option) => {
    onChange && onChange(option.value);
    setIsOpen(false);
  };

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        className="w-full h-10 px-3 pr-8 bg-white border border-gray-200 rounded-lg
                 text-left text-base font-roboto-flex text-gray-700
                 hover:border-gray-300 hover:bg-gray-50 
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                 disabled:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-400
                 transition-all duration-200 flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm">{selectedOption.icon}</span>
          <span className={selectedOption.value ? selectedOption.color : 'text-gray-500'}>
            {selectedOption.label}
          </span>
        </div>
        
        <ChevronDown 
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'transform rotate-180' : ''
          }`} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 
                   rounded-lg shadow-lg z-50 py-1 max-h-60 overflow-y-auto"
          style={{ boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' }}
        >
          {activityTypes.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option)}
              className={`w-full px-4 py-2 text-left hover:bg-blue-50 
                       transition-colors duration-150
                       focus:outline-none focus:bg-blue-50 
                       ${value === option.value ? 'bg-blue-50 border-r-2 border-blue-500' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm">{option.icon}</span>
                <span 
                  className={`font-roboto-flex ${
                    value === option.value ? 'font-medium text-blue-700' : option.color
                  }`}
                  style={{ fontSize: '14px', fontWeight: value === option.value ? 500 : 400 }}
                >
                  {option.label}
                </span>
                {value === option.value && (
                  <span className="ml-auto text-blue-500">
                    ✓
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityTypeDropdown;