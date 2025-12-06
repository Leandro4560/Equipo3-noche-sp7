// frontend/src/features/repor/components/ReportBadge.jsx
import React from 'react';

/**
 * Componente Badge para mostrar tipos de acción con colores específicos
 * @param {Object} props - Props del componente
 * @param {string} props.type - Tipo de acción 
 * @param {string} props.children - Contenido del badge
 * @param {string} props.className - Clases CSS adicionales
 */
const ReportBadge = ({ 
  type = 'default', 
  children, 
  className = '' 
}) => {
  const getBadgeConfig = (actionType) => {
    const configs = {
      'Inicio de Sesión': {
        bg: 'bg-green-100',
        text: 'text-green-800',
        border: 'border-green-200',
        icon: '🔓'
      },
      'Cierre de Sesión': {
        bg: 'bg-red-100',
        text: 'text-red-800',
        border: 'border-red-200',
        icon: '🔒'
      },
      'Creación': {
        bg: 'bg-blue-100',
        text: 'text-blue-800',
        border: 'border-blue-200',
        icon: '➕'
      },
      'Actualización': {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        border: 'border-yellow-200',
        icon: '✏️'
      },
      'Eliminación': {
        bg: 'bg-red-100',
        text: 'text-red-800',
        border: 'border-red-200',
        icon: '🗑️'
      },
      'Visualización': {
        bg: 'bg-purple-100',
        text: 'text-purple-800',
        border: 'border-purple-200',
        icon: '👁️'
      },
      'default': {
        bg: 'bg-gray-100',
        text: 'text-gray-800',
        border: 'border-gray-200',
        icon: '📄'
      }
    };

    return configs[actionType] || configs.default;
  };

  const config = getBadgeConfig(type);
  const badgeClasses = `
    inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
    text-xs font-roboto-flex font-medium border
    ${config.bg} ${config.text} ${config.border} ${className}
  `.trim();

  return (
    <span className={badgeClasses}>
      <span className="text-xs">{config.icon}</span>
      {children || type}
    </span>
  );
};

export default ReportBadge;