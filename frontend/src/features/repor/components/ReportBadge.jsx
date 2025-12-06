import React from 'react';

const ReportBadge = ({ variant = 'outline', children, className = '' }) => {
  const variants = {
    success: 'bg-green-100 text-green-800 border-green-200',
    primary: 'bg-blue-100 text-blue-800 border-blue-200', 
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    destructive: 'bg-red-100 text-red-800 border-red-200',
    secondary: 'bg-gray-100 text-gray-800 border-gray-200',
    outline: 'bg-white text-gray-700 border-gray-300'
  };

  const baseClasses = `
    inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
    border transition-colors duration-150 font-roboto-flex
    ${variants[variant]} ${className}
  `.trim();

  return (
    <span className={baseClasses}>
      {children}
    </span>
  );
};

export default ReportBadge;