import React, { useState } from 'react';
import { Dialog, DialogContent } from '@/shared/components/ui/dialog'; 
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input'; 
import { NativeSelect } from '@/shared/components/ui/native-select';
import DateRangePicker from './DateRangePicker';
import { Search, FileText, Download, X } from 'lucide-react';

const DARK_BLUE_COLOR = '#436086';
const DARK_BLUE_CLASS = `bg-[${DARK_BLUE_COLOR}] hover:bg-[#344D71] focus:ring-blue-300`;
const DARK_BLUE_TEXT_CLASS = `text-[${DARK_BLUE_COLOR}] border-[${DARK_BLUE_COLOR}]`;


const ExportModal = ({ show, onClose, onExport, filters, isFilterApplied }) => {

    
    const filtersDisplay = (
        <div className="p-4 bg-gray-50 rounded-md border border-gray-200 mt-2 max-h-32 overflow-y-auto">
            <h4 className="text-sm font-semibold mb-2 text-gray-800">Filtros Activos:</h4>
            <ul className="text-xs space-y-1 text-gray-700">
                <li>**Tipo de Acción:** {filters.actionType || 'Toda Actividad'}</li>
                <li>**Usuario:** {filters.user || 'Todos'}</li>
                <li>**Rango de Fecha:** {(filters.dateRange && filters.dateRange.from) ? 'Aplicado' : 'No Aplicado'}</li>
            </ul>
        </div>
    );
    
    return (
        <Dialog open={show} onOpenChange={onClose}>
           
            <DialogContent className="sm:max-w-sm p-4 pt-6 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start border-b pb-3 mb-4">
                    <h3 className="text-lg font-bold text-gray-800">Ver Reporte</h3>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={onClose} 
                        className="rounded-full h-8 w-8 text-gray-500 hover:bg-gray-100"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>

                <p className="text-sm text-gray-600 mb-4">
                    Se generará y descargará el reporte de actividad. ¿Deseas exportar los datos usando los filtros actuales?
                </p>
                
                {isFilterApplied() ? filtersDisplay : (
                    <p className="text-sm font-medium text-red-600 bg-red-50 p-3 rounded-md">
                         No hay filtros aplicados. Se exportarán todos los datos.
                    </p>
                )}

                
                <div className="pt-4 flex justify-end gap-3 border-t mt-4">
                    <Button 
                        variant="ghost"
                        onClick={onClose}
                        className="text-gray-500 hover:bg-gray-100"
                    >
                        Cancelar
                    </Button>
               
                    <Button 
                        onClick={() => { 
                            onExport(filters); 
                            onClose(); 
                        }} 
                        className={`text-white font-medium h-9 min-w-[120px] shadow-sm ${DARK_BLUE_CLASS}`}
                    >
                        <Download className="mr-2 h-4 w-4" />
                        Exportar
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};



const actionTypeLabels = {
    'login': 'Inicio de Sesión',
    'logout': 'Cierre de Sesión',
    'create': 'Creación',
    'update': 'Actualización',
    'delete': 'Eliminación',
    'view': 'Alta de registro',
    'export': 'Exportación',
    '': 'Toda Actividad', 
};

const ReportFilters = ({ 
    onFiltersChange = () => {}, 
    onExport = () => {}, 
    onGenerateReport = () => {}, 
    isLoading = false 
}) => {

    const [filters, setFilters] = useState({
        actionType: '',
        user: '',
        dateRange: null
    });
    
    
    const [showExportModal, setShowExportModal] = useState(false);

    const handleChange = (name, value) => {
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };
    
    const handleInputChange = (e) => {
        handleChange(e.target.name, e.target.value);
    };

    const handleDateRangeChange = (dateRange) => {
        handleChange('dateRange', dateRange);
    };

    const handleClearFilters = () => {
        const clearedFilters = {
            actionType: '',
            user: '',
            dateRange: null
        };
        setFilters(clearedFilters);
        onFiltersChange(clearedFilters);
    };

    const isFilterApplied = () => {
        return filters.actionType || filters.user || filters.dateRange;
    };

    const formatDateRangeForDisplay = (range) => {
        if (!range || !range.from) return null;
        
        const formatDate = (date) => date.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit'
        });

        if (range.to) {
            return `${formatDate(range.from)} - ${formatDate(range.to)}`;
        } else {
            return formatDate(range.from);
        }
    };
    
    const getActionTypeLabel = (value) => {
        return actionTypeLabels[value] || value; 
    };

    return (
        <div className="bg-white border-b border-gray-200 pb-4 sm:pb-6">
           
            <div className="flex flex-col space-y-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:space-y-0">
                
               
                <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:gap-4 sm:space-y-0 w-full sm:w-auto">
                    
                   
                    <div className="w-full sm:w-[180px] lg:w-[200px]"> 
                        <label className="sr-only">Tipo de Acción</label>
                        <NativeSelect 
                            name="actionType"
                            value={filters.actionType}
                            onChange={handleInputChange}
                            className="w-full h-10 sm:h-9 border-gray-300 font-['Roboto_Flex'] text-sm rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value=""> Toda Actividad</option>
                            <option value="login"> Inicio de Sesión</option> 
                            <option value="logout"> Cierre de Sesión</option>
                            <option value="create"> Creación</option>
                            <option value="update"> Actualización</option>
                            <option value="delete"> Eliminación</option>
                            <option value="view"> Alta de registro</option>
                            <option value="export"> Exportación</option>
                        </NativeSelect>
                    </div>

       
                    <div className="w-full sm:w-[220px] lg:w-[250px] relative"> 
                        <label className="sr-only">Buscar Usuario</label>
                        <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <Input
                            type="text"
                            name="user"
                            placeholder=" Buscar por usuario..." 
                            value={filters.user}
                            onChange={handleInputChange}
                            className="w-full h-10 sm:h-9 border-gray-300 pl-10 font-['Roboto_Flex'] text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

              
                    <div className="w-full sm:w-[220px] lg:w-[250px]"> 
                        <label className="sr-only">Selección de Periodo</label>
                        <DateRangePicker
                            selectedRange={filters.dateRange}
                            onDateRangeChange={handleDateRangeChange}
                            className={`w-full h-10 sm:h-9 rounded-lg border border-[#A8B3B8] 
                                        bg-[${DARK_BLUE_COLOR}] text-white shadow-md shadow-black/20 
                                        font-['Roboto_Flex'] text-sm hover:bg-[#344D71] 
                                        focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50`}
                        />
                    </div>
                </div>
                
             
                <div className="hidden lg:flex-grow" />
                
               
                <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0 w-full sm:w-auto">
                    
                   
                    <Button 
                       
                        onClick={() => setShowExportModal(true)}
                        disabled={isLoading}
                        
                        className={`w-full sm:w-auto bg-white border ${DARK_BLUE_TEXT_CLASS} 
                                   font-['Roboto_Flex'] font-medium h-10 sm:h-9 min-w-[140px] sm:min-w-[120px] shadow-sm 
                                   focus:bg-[${DARK_BLUE_COLOR}] focus:text-white active:bg-[${DARK_BLUE_COLOR}] active:text-white 
                                   hover:bg-[#f0f4f7] transition-colors duration-150`}
                    >
                        {isLoading ? (
                            <div className="flex items-center justify-center">
                                
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                                <span className="sm:hidden">Abriendo...</span>
                                <span className="hidden sm:inline">Ver Reporte</span>
                            </div>
                        ) : (
                            <>
                                <FileText className="mr-2 h-4 w-4" />
                                <span className="sm:hidden">Ver Reporte Completo</span>
                                <span className="hidden sm:inline">Ver Reporte</span>
                            </>
                        )}
                    </Button>
                    
                    
                    {isFilterApplied() && (
                        <Button 
                            variant="ghost"
                            onClick={handleClearFilters}
                            className="w-full sm:w-auto text-gray-500 hover:text-gray-700 hover:bg-gray-100 font-['Roboto_Flex'] font-medium h-10 sm:h-9 border border-gray-200 sm:border-0"
                        >
                            <X className="mr-2 h-4 w-4" />
                            <span className="sm:hidden">Limpiar Todos los Filtros</span>
                            <span className="hidden sm:inline">Limpiar</span>
                        </Button>
                    )}
                </div>
            </div>

      
            {isFilterApplied() && (
                <div className="mt-4 p-3 sm:p-0 sm:mt-4 bg-gray-50 sm:bg-transparent rounded-lg sm:rounded-none">
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-2">
                        <span className="text-xs font-medium text-gray-500 font-['Roboto_Flex'] mb-2 sm:mb-0 sm:mr-3">
                             Filtros activos:
                        </span>
                        
                     
                        {filters.actionType && (
                            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                                 {getActionTypeLabel(filters.actionType)}
                            </span>
                        )}
                        
                        {filters.user && (
                            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                                 Usuario: "{filters.user}"
                            </span>
                        )}
                        
                        {filters.dateRange && formatDateRangeForDisplay(filters.dateRange) && (
                            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-purple-100 text-purple-800 border border-purple-200">
                                 {formatDateRangeForDisplay(filters.dateRange)}
                            </span>
                        )}
                    </div>
                </div>
            )}

        
            <div className="mt-3 sm:hidden">
                <p className="text-xs text-gray-500 font-['Roboto_Flex'] text-center px-4 py-2 bg-blue-50 rounded-lg border border-blue-100">
                    <strong>Tip:</strong> Aplica filtros y luego presiona "Ver Reporte" para generar tu consulta personalizada.
                </p>
            </div>
            
          
            <ExportModal 
                show={showExportModal}
                onClose={() => setShowExportModal(false)}
                onExport={onExport}
                filters={filters}
                isFilterApplied={isFilterApplied}
            />
        </div>
    );
};

export default ReportFilters;
            

