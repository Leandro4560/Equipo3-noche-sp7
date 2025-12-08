// /frontend/src/features/repor/components/UserActivityTable.jsx

import React from 'react';
import { Button } from '@/shared/components/ui/button';
import { MoreHorizontal, Eye, Download, ChevronLeft, ChevronRight } from 'lucide-react';

// =======================================================
// === 🎨 VARIABLES DE DISEÑO STOCKIA (COLORES Y CLASES) ===
// =======================================================

// --- Colores Forzados con # ---
const STOCKIA_NEUTRAL_200 = '#CCD2D5'; 
const STOCKIA_NEUTRAL_300 = '#A8B3B8'; 
const STOCKIA_NEUTRAL_800_900 = '#383C41'; 
const STOCKIA_PRIMARY_100 = '#EAEEF4'; 
const STOCKIA_PRIMARY_600 = '#436086'; // Color de botón Activo
const BADGE_BG = '#E5E7EB'; 
const BADGE_TEXT = '#383C41';

const CONTAINER_BORDER = `border border-[${STOCKIA_NEUTRAL_200}]`;
const TABLE_CONTAINER_CLASSES = `rounded-[8px] ${CONTAINER_BORDER} shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] bg-white overflow-hidden`;
const TABLE_CELL_CLASSES = `px-6 py-2.5 text-sm font-['Roboto_Flex']`; 

// =======================================================
// === ⚙️ COMPONENTE DE PAGINACIÓN (StockiaPagination) ===
// =======================================================

const StockiaPagination = ({ currentPage, totalPages, onPageChange }) => {
    // Generamos las páginas hasta un máximo visible (ej: 5 páginas) si totalPages es muy grande
    const maxVisiblePages = 5;
    const startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

    // Clases Base de Tailwind que NO usan interpolación de colores
    const baseButtonClasses = `h-8 w-8 text-sm font-['Roboto_Flex'] font-medium rounded-[4px] flex items-center justify-center transition-colors duration-150`;
    
    const renderPageButton = (page) => {
        const isActive = page === currentPage;
        
        // 🚨 CORRECCIÓN: Usamos style={} para los colores de Stockia
        const style = isActive 
            ? { backgroundColor: STOCKIA_PRIMARY_600, color: 'white', borderColor: STOCKIA_PRIMARY_600 }
            : { backgroundColor: 'white', color: STOCKIA_NEUTRAL_800_900, borderColor: STOCKIA_NEUTRAL_300 };

        return (
            <Button
                key={page}
                size="sm"
                variant="outline"
                onClick={() => onPageChange(page)}
                disabled={isActive}
                className={`${baseButtonClasses} ${isActive ? 'border' : 'border hover:bg-gray-100'}`} 
                style={style} // Aplicamos los estilos corregidos
            >
                {page}
            </Button>
        );
    };

    // 🚨 CORRECCIÓN: Usamos style={} para los botones de navegación
    const navButtonStyle = { 
        color: STOCKIA_NEUTRAL_800_900, 
        borderColor: STOCKIA_NEUTRAL_300 
    };
    
    // Clases base para los botones Anterior/Siguiente
    const navButtonClasses = `h-8 px-3 font-['Roboto_Flex'] font-medium rounded-[4px] border hover:bg-gray-100`;

    return (
        <div className="flex items-center space-x-1.5 text-sm"> 
            <Button
                size="sm"
                variant="outline"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={navButtonClasses}
                style={navButtonStyle}
            >
                {/* 🚨 CORRECCIÓN: El color del ícono debe ser inline */}
                <ChevronLeft className={`h-4 w-4 mr-1`} style={{ color: STOCKIA_NEUTRAL_800_900 }} />
                Anterior
            </Button>

            {/* Renderiza los botones de página */}
            {pages.map(renderPageButton)}

            <Button
                size="sm"
                variant="outline"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={navButtonClasses}
                style={navButtonStyle}
            >
                Siguiente
                {/* 🚨 CORRECCIÓN: El color del ícono debe ser inline */}
                <ChevronRight className={`h-4 w-4 ml-1`} style={{ color: STOCKIA_NEUTRAL_800_900 }} />
            </Button>
        </div>
    );
};


// =======================================================
// === 🚀 COMPONENTE PRINCIPAL (UserActivityTable) ===
// (El resto del componente UserActivityTable se mantiene igual)
// =======================================================

const UserActivityTable = ({ 
    activityData = [],
    pagination = {
        currentPage: 1,
        totalPages: 1, 
        totalElements: 0,
        pageSize: 10
    },
    onPageChange = () => {},
    onViewDetails = () => {},
    onDownload = () => {}
}) => {
    const BASE_COLUMNS = [
        "FECHA Y HORA", 
        "TIPO DE ACCIÓN", 
        "USUARIO",
        "DESCRIPCIÓN/OBJETO", 
        "ACTIVIDAD DE SESIÓN"
    ];

    const showActionColumn = activityData.length > 0;
    const tableColumns = showActionColumn 
        ? [...BASE_COLUMNS, "ACCIONES"] 
        : BASE_COLUMNS;

    // --- Funciones de utilería (placeholders y badges) ---
    const getUserInitials = (user) => { 
        if (!user || (!user.displayName && !user.name)) return '-';
        return (user.displayName || user.name).split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };
    
    const getActionTypeBadge = (actionType) => { 
        return (
            <span 
                className="px-2 py-1 text-xs font-medium rounded-full"
                style={{ backgroundColor: BADGE_BG, color: BADGE_TEXT }}
            >
                {actionType}
            </span>
        );
    };

    const getPlaceholderBadge = (type) => { 
        const width = type === 'action' ? 'w-[100px]' : 'w-[60px]';
        const bgColor = type === 'action' ? STOCKIA_NEUTRAL_200 : 'white';
        return (
            <div 
                className={`h-[20px] ${width} rounded-full flex items-center justify-center`} 
                style={{ backgroundColor: bgColor }}
            >
                <span className={`text-sm`} style={{ color: STOCKIA_NEUTRAL_800_900 }}>-</span>
            </div>
        );
    };
    
    const getSessionStatusText = (status) => { 
        return (
            <span 
                className={`text-sm font-medium font-['Roboto_Flex']`} 
                style={{ color: STOCKIA_NEUTRAL_800_900 }}
            >
                {status || '-'}
            </span>
        );
    };
    
    const dataToRender = activityData.length > 0 
        ? activityData 
        : Array(6).fill(null); 

    const EmptyRow = ({ index, isLast }) => {
        const BASE_EMPTY_CELL_CLASSES = `${TABLE_CELL_CLASSES} text-center`; 
        const BADGE_CELL_CONTENT_CLASSES = "flex items-center justify-center"; 
        
        const cellBorderStyle = isLast 
            ? {} 
            : { borderBottom: `1px solid ${STOCKIA_NEUTRAL_200}` }; 

        return (
            <tr key={`empty-${index}`} className={`transition-colors duration-150`}>
                <td className={`${BASE_EMPTY_CELL_CLASSES} whitespace-nowrap`} style={cellBorderStyle}>-</td>
                <td className={`${BASE_EMPTY_CELL_CLASSES}`} style={cellBorderStyle}>
                    <div className={BADGE_CELL_CONTENT_CLASSES}>
                        {getPlaceholderBadge('action')}
                    </div>
                </td>
                <td className={`${BASE_EMPTY_CELL_CLASSES} whitespace-nowrap`} style={cellBorderStyle}>-</td>
                <td className={`${BASE_EMPTY_CELL_CLASSES}`} style={cellBorderStyle}>-</td> 
                <td className={`${BASE_EMPTY_CELL_CLASSES}`} style={cellBorderStyle}>
                    <div className={BADGE_CELL_CONTENT_CLASSES}>
                        {getPlaceholderBadge('session')}
                    </div>
                </td>
                {showActionColumn && (
                    <td className={`${BASE_EMPTY_CELL_CLASSES}`} style={cellBorderStyle}>-</td>
                )}
            </tr>
        );
    };

    return (
    <div className={TABLE_CONTAINER_CLASSES}>
      <div className="overflow-x-auto">
        
        <table className="min-w-full table-auto border-collapse user-activity-table">
            
           {/* ENCABEZADO */}
           <thead className={`text-sm font-medium font-semibold`} style={{ backgroundColor: STOCKIA_PRIMARY_100 }}>
            <tr>
             {tableColumns.map((column, index) => {
                const isDescriptionColumn = column.includes("DESCRIPCIÓN");
                const isActionColumn = column === "ACCIONES";
                
                const alignment = isDescriptionColumn || isActionColumn
                    ? 'left' 
                    : 'center'; 

                return (
                  <th      
                    key={index}
                    style={{ 
                        padding: '10px 24px', 
                        fontFamily: 'Roboto Flex, system-ui, sans-serif',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        textAlign: alignment,
                        borderTopLeftRadius: index === 0 ? '8px' : '0',
                        borderTopRightRadius: index === tableColumns.length - 1 ? '8px' : '0',
                        minWidth: (isDescriptionColumn ? '280px' : '150px'),
                        color: STOCKIA_NEUTRAL_800_900, 
                        fontWeight: '600',
                        fontSize: '14px',
                    }}
                  >
                    {column}
                  </th>
                );
              })}
            </tr>
            </thead>
            
          <tbody className="bg-white">
            {dataToRender.map((item, index) => {
                const isLastRow = index === dataToRender.length - 1;
                const cellBorderStyle = isLastRow 
                    ? {} 
                    : { borderBottom: `1px solid ${STOCKIA_NEUTRAL_200}` };

                if (item === null) {
                    return <EmptyRow key={`empty-${index}`} index={index} isLast={isLastRow} />;
                }

                return (
                    <tr key={item.id || index} className={`hover:bg-gray-50 transition-colors duration-150`}>
                        {/* FECHA Y HORA */}
                        <td className={`${TABLE_CELL_CLASSES} text-center whitespace-nowrap`} style={{ color: STOCKIA_NEUTRAL_800_900, ...cellBorderStyle }}>
                            {item.timestamp ? new Date(item.timestamp).toLocaleString('es-ES') : '-'}
                        </td>

                        {/* TIPO DE ACCIÓN */}
                        <td className={`px-6 py-2.5 whitespace-nowrap text-center`} style={cellBorderStyle}>
                            {getActionTypeBadge(item.actionType || '-')}
                        </td>

                        {/* USUARIO */}
                        <td className={`px-6 py-2.5 whitespace-nowrap`} style={cellBorderStyle}>
                            <div className="flex items-center justify-center">
                                <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                                    <span className="text-xs font-medium text-gray-600 font-['Roboto_Flex']">
                                        {getUserInitials(item.user)}
                                    </span>
                                </div>
                                <div>
                                    <div className={`text-sm font-medium font-['Roboto_Flex']`} style={{ color: STOCKIA_NEUTRAL_800_900 }}>
                                        {item.user?.displayName || item.user?.name || '-'}
                                    </div>
                                    <div className="text-sm font-['Roboto_Flex'] text-gray-500">
                                        {item.user?.role || item.user?.userRole || '-'}
                                    </div>
                                </div>
                            </div>
                        </td>

                        {/* DESCRIPCIÓN/OBJETO */}
                        <td className={`px-6 py-2.5`} style={cellBorderStyle}>
                            <div className={`text-sm font-['Roboto_Flex']`} style={{ wordBreak: 'break-word', whiteSpace: 'normal', color: STOCKIA_NEUTRAL_800_900 }}>
                                {item.actionDescription || item.description || '-'}
                            </div>
                        </td>

                        {/* ACTIVIDAD DE SESIÓN */}
                        <td className={`px-6 py-2.5 whitespace-nowrap text-center bg-white`} style={cellBorderStyle}>
                            {getSessionStatusText(item.sessionStatus)}
                        </td>

                        {/* ACCIONES */}
                        {showActionColumn && (
                            <td className={`px-6 py-2.5 whitespace-nowrap text-right`} style={cellBorderStyle}>
                                <div className="flex items-center justify-end space-x-2">
                                    <Button size="sm" variant="ghost" onClick={() => onViewDetails(item)} className="h-8 w-8 p-0" title="Ver detalles">
                                        <Eye className={`h-4 w-4`} style={{ color: STOCKIA_NEUTRAL_800_900 }} />
                                    </Button>
                                    <Button size="sm" variant="ghost" onClick={() => onDownload(item)} className="h-8 w-8 p-0" title="Descargar">
                                        <Download className={`h-4 w-4`} style={{ color: STOCKIA_NEUTRAL_800_900 }} />
                                    </Button>
                                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0" title="Más opciones">
                                        <MoreHorizontal className={`h-4 w-4`} style={{ color: STOCKIA_NEUTRAL_800_900 }} />
                                    </Button>
                                </div>
                            </td>
                        )}
                    </tr>
                );
            })}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {/*  muestra si hay más de 1 página */}
      {/*{(activityData.length > 0 || pagination.totalPages >= 1) && ( */}
      {pagination.totalPages > 1 && (
        <div className={`px-6 py-4 flex justify-center border-t border-[${STOCKIA_NEUTRAL_200}]`}>
          <StockiaPagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default UserActivityTable;