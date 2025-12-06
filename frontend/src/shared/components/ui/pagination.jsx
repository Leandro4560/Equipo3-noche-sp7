// frontend/src/shared/components/ui/pagination.jsx

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './button'; // Asumo que importas tu Button

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Función para generar los números de página visibles (ej: 1, 2, 3)
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 3;
    
    // Si hay pocas páginas, muestra todas
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    // Lógica para mostrar las páginas alrededor de la página actual
    const startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();

  // Función para manejar el clic en los botones
  const handlePageClick = (page) => {
    // Asegura que la página esté dentro de los límites
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page); // Llama al handler en UserActivityReportPage
    }
  };

  // Estilo base del botón de paginación
  const baseButtonClass = "h-9 w-9 rounded-md flex items-center justify-center text-sm font-['Roboto_Flex'] font-medium transition-colors duration-200 border";
  const disabledButtonClass = "text-gray-400 cursor-not-allowed bg-white border-gray-200";
  const defaultButtonClass = "text-gray-600 bg-white border-gray-300 hover:bg-gray-50";
  const activeButtonClass = "bg-blue-600 text-white border-blue-600 hover:bg-blue-700";

  return (
    <div className="flex items-center space-x-2">
      
      {/* Botón Anterior */}
      <Button
        variant="outline"
        className={`h-9 border-gray-300 ${currentPage === 1 ? disabledButtonClass : defaultButtonClass}`}
        onClick={() => handlePageClick(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Anterior
      </Button>

      {/* Números de Página */}
      <div className="flex items-center space-x-2">
        {pageNumbers.map((page) => (
          <button
            key={page}
            className={`${baseButtonClass} ${page === currentPage ? activeButtonClass : defaultButtonClass}`}
            onClick={() => handlePageClick(page)}
            disabled={page === currentPage}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Botón Siguiente */}
      <Button
        variant="outline"
        className={`h-9 border-gray-300 ${currentPage === totalPages ? disabledButtonClass : defaultButtonClass}`}
        onClick={() => handlePageClick(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Siguiente
        <ChevronRight className="h-4 w-4 ml-1" />
      </Button>
    </div>
  );
};

export { Pagination };