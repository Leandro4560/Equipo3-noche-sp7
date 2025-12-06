// frontend/src/features/repor/components/UserSearchInput.jsx
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Search, X, User } from 'lucide-react';
import { Input } from '@/shared/components/ui/input';

/**
 * Componente de búsqueda de usuarios con autocompletado
 */
const UserSearchInput = ({ 
  placeholder = "Buscar usuario...",
  value = '',
  onChange,
  onUserSelect,
  users = [],
  disabled = false,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Usuarios mock para desarrollo
  const mockUsers = [
    { id: 1, email: 'juan.perez@email.com', name: 'Juan Pérez' },
    { id: 2, email: 'maria.gonzalez@email.com', name: 'María González' },
    { id: 3, email: 'carlos.rodriguez@email.com', name: 'Carlos Rodríguez' },
    { id: 4, email: 'ana.martinez@email.com', name: 'Ana Martínez' },
    { id: 5, email: 'pedro.lopez@email.com', name: 'Pedro López' },
    { id: 6, email: 'sofia.ruiz@email.com', name: 'Sofía Ruiz' },
    { id: 7, email: 'luis.fernandez@email.com', name: 'Luis Fernández' },
    { id: 8, email: 'diego.morales@email.com', name: 'Diego Morales' }
  ];

  const displayUsers = users.length > 0 ? users : mockUsers;

  // Filtrar usuarios basado en el término de búsqueda
  const filteredUsers = displayUsers.filter(user => 
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = useCallback((e) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
    onChange && onChange(newValue);
    setIsOpen(newValue.length > 0);
  }, [onChange]);

  const handleUserSelect = useCallback((user) => {
    setSearchTerm(user.email || user.name || '');
    setIsOpen(false);
    onUserSelect && onUserSelect(user);
    inputRef.current?.blur();
  }, [onUserSelect]);

  const handleClear = useCallback(() => {
    setSearchTerm('');
    setIsOpen(false);
    onChange && onChange('');
    onUserSelect && onUserSelect(null);
    inputRef.current?.focus();
  }, [onChange, onUserSelect]);

  const handleFocus = useCallback(() => {
    if (searchTerm.length > 0) {
      setIsOpen(true);
    }
  }, [searchTerm]);

  const handleBlur = useCallback((e) => {
    // Delay para permitir clicks en el dropdown
    setTimeout(() => {
      if (!dropdownRef.current?.contains(e.relatedTarget)) {
        setIsOpen(false);
      }
    }, 150);
  }, []);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputRef.current && !inputRef.current.contains(event.target) &&
        dropdownRef.current && !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Input Field */}
      <div className="relative">
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          className="w-full h-10 pl-10 pr-10 bg-white border border-gray-200 rounded-lg
                   text-base font-roboto-flex placeholder:text-gray-400
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                   hover:border-gray-300 transition-all duration-200
                   disabled:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-400"
        />
        
        {/* Search Icon */}
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 
                        w-4 h-4 text-gray-400 pointer-events-none" />
        
        {/* Clear Button */}
        {searchTerm && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 
                     w-4 h-4 text-gray-400 hover:text-gray-600 
                     transition-colors duration-150"
            aria-label="Limpiar búsqueda"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {isOpen && filteredUsers.length > 0 && (
        <div 
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 
                   rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto"
          style={{ boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' }}
        >
          {filteredUsers.map((user) => (
            <button
              key={user.id}
              type="button"
              onClick={() => handleUserSelect(user)}
              className="w-full px-4 py-3 text-left hover:bg-blue-50 
                       border-b border-gray-100 last:border-b-0
                       transition-colors duration-150
                       focus:outline-none focus:bg-blue-50"
            >
              <div className="flex items-center gap-3">
                {/* User Avatar */}
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-gray-500" />
                </div>
                
                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <p 
                    className="text-gray-900 font-roboto-flex font-medium truncate"
                    style={{ fontSize: '14px', fontWeight: 500 }}
                  >
                    {user.name || 'Sin nombre'}
                  </p>
                  <p 
                    className="text-gray-500 font-roboto-flex truncate"
                    style={{ fontSize: '12px', fontWeight: 400 }}
                  >
                    {user.email}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* No Results Message */}
      {isOpen && filteredUsers.length === 0 && searchTerm.length > 0 && (
        <div 
          className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 
                   rounded-lg shadow-lg z-50 p-4 text-center"
          style={{ boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' }}
        >
          <div className="flex flex-col items-center gap-2">
            <User className="w-6 h-6 text-gray-400" />
            <p 
              className="text-gray-600 font-roboto-flex"
              style={{ fontSize: '14px', fontWeight: 400 }}
            >
              No se encontraron usuarios
            </p>
            <p 
              className="text-gray-400 font-roboto-flex"
              style={{ fontSize: '12px', fontWeight: 400 }}
            >
              Intenta con otro término de búsqueda
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserSearchInput;