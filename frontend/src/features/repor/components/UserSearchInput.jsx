import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const UserSearchInput = ({ 
  placeholder = "Buscar usuario...",
  value,
  onChange,
  onSearch,
  className,
  disabled = false,
  clearable = true 
}) => {
  const [searchValue, setSearchValue] = useState(value || '');

  const handleChange = (event) => {
    const newValue = event.target.value;
    setSearchValue(newValue);
    
    if (onChange) {
      onChange(newValue);
    }
    
    // Búsqueda en tiempo real con debounce
    if (onSearch) {
      clearTimeout(handleChange.timeoutId);
      handleChange.timeoutId = setTimeout(() => {
        onSearch(newValue);
      }, 300);
    }
  };

  const handleClear = () => {
    setSearchValue('');
    if (onChange) {
      onChange('');
    }
    if (onSearch) {
      onSearch('');
    }
  };

  return (
    <div className={twMerge(
      // Design Tokens según especificaciones de Figma
      "inline-flex items-center w-full",
      "font-medium transition-all duration-200",
      "focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500",
      "text-sm font-medium leading-sm text-left", // Roboto Flex 14px/500
      "text-gray-800 bg-white", // Colores específicos
      "border border-gray-300 rounded-lg", // Border radius 8px
      "px-4 py-2", // Padding estándar
      "shadow-[0px_1px_2px_rgba(0,0,0,0.05)]", // Sombra sutil
      "hover:border-gray-400", // Hover state
      disabled && 'opacity-50 cursor-not-allowed bg-gray-50',
      className
    )}>
      <Search className="w-4 h-4 mr-3 text-gray-400 flex-shrink-0" />
      
      <input
        type="text"
        placeholder={placeholder}
        value={searchValue}
        onChange={handleChange}
        disabled={disabled}
        className={twMerge(
          "flex-1 border-0 outline-none bg-transparent",
          "placeholder-gray-400 text-gray-700",
          "text-sm font-medium", // Consistente con design tokens
          "font-roboto-flex", // Fuente específica
          disabled && 'cursor-not-allowed'
        )}
        style={{
          fontFamily: 'Roboto Flex, sans-serif',
        }}
      />

      {clearable && searchValue && !disabled && (
        <button
          type="button"
          onClick={handleClear}
          className="ml-2 p-1 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100"
          aria-label="Limpiar búsqueda"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};

export default UserSearchInput;