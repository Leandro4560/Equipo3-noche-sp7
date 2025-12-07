// frontend/src/shared/components/ui/pagination.jsx

import React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

const Pagination = ({ 
    currentPage = 1, 
    totalPages = 1, 
    totalElements = 0,
    pageSize = 10,
    onPageChange 
}) => {
    
    // Calcular rango de elementos mostrados
    const startElement = ((currentPage - 1) * pageSize) + 1;
    const endElement = Math.min(currentPage * pageSize, totalElements);
    
    // Generar números de página visibles
    const getVisiblePages = () => {
        const delta = 2; // Páginas a mostrar alrededor de la actual
        const pages = [];
        
        // Siempre mostrar página 1
        if (currentPage > delta + 2) {
            pages.push(1);
            if (currentPage > delta + 3) {
                pages.push('...');
            }
        }
        
        // Páginas alrededor de la actual
        for (let i = Math.max(1, currentPage - delta); i <= Math.min(totalPages, currentPage + delta); i++) {
            pages.push(i);
        }
        
        // Siempre mostrar última página
        if (currentPage < totalPages - delta - 1) {
            if (currentPage < totalPages - delta - 2) {
                pages.push('...');
            }
            pages.push(totalPages);
        }
        
        return pages;
    };
    
    const visiblePages = getVisiblePages();
    
    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            onPageChange(page);
        }
    };
    
    if (totalPages <= 1) return null;
    
    return (
        <div className="flex items-center justify-between w-full px-6 py-4 bg-white border-t border-gray-200">
            
            {/* ✅ Información de resultados (lado izquierdo) */}
            <div className="flex items-center text-sm text-gray-700">
                <span className="font-['Roboto_Flex']">
                    Mostrando <span className="font-medium">{startElement}</span> a{' '}
                    <span className="font-medium">{endElement}</span> de{' '}
                    <span className="font-medium">{totalElements}</span> resultados
                </span>
            </div>
            
            {/* ✅ Controles de paginación (lado derecho) */}
            <div className="flex items-center space-x-2">
                
                {/* Botón Anterior */}
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`
                        flex items-center px-3 py-2 text-sm font-medium border rounded-md transition-colors
                        ${currentPage === 1
                            ? 'text-gray-300 bg-white border-gray-200 cursor-not-allowed'
                            : 'text-gray-500 bg-white border-gray-300 hover:bg-gray-50 hover:text-gray-700'
                        }
                    `}
                >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Anterior
                </button>
                
                {/* Números de página */}
                <div className="flex items-center space-x-1">
                    {visiblePages.map((page, index) => (
                        <React.Fragment key={index}>
                            {page === '...' ? (
                                <span className="px-3 py-2 text-gray-400">
                                    <MoreHorizontal className="w-4 h-4" />
                                </span>
                            ) : (
                                <button
                                    onClick={() => handlePageChange(page)}
                                    className={`
                                        w-10 h-10 text-sm font-medium border rounded-md transition-colors
                                        ${page === currentPage
                                            ? 'text-white bg-[#436086] border-[#436086] hover:bg-[#365570]'
                                            : 'text-gray-500 bg-white border-gray-300 hover:bg-gray-50 hover:text-gray-700'
                                        }
                                    `}
                                >
                                    {page}
                                </button>
                            )}
                        </React.Fragment>
                    ))}
                </div>
                
                {/* Botón Siguiente */}
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`
                        flex items-center px-3 py-2 text-sm font-medium border rounded-md transition-colors
                        ${currentPage === totalPages
                            ? 'text-gray-300 bg-white border-gray-200 cursor-not-allowed'
                            : 'text-gray-500 bg-white border-gray-300 hover:bg-gray-50 hover:text-gray-700'
                        }
                    `}
                >
                    Siguiente
                    <ChevronRight className="w-4 h-4 ml-1" />
                </button>
            </div>
        </div>
    );
};

export { Pagination };