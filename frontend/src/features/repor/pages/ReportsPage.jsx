import React, { useState } from 'react';
import ReportFilters from '../components/ReportFilters';
import UserActivityTable from '../components/UserActivityTable';
import ExportReadyModal from '../components/ExportReadyModal';

const ReportsPage = () => {
  const [currentFilters, setCurrentFilters] = useState({
    actionType: '',
    userSearch: '',
    startDate: '',
    endDate: ''
  });
  
  const [filteredActivityData, setFilteredActivityData] = useState([]);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isLoadingReport, setIsLoadingReport] = useState(false);

  // ✅ AGREGAMOS Estado de paginación
  const [pagination, setPagination] = useState({
    currentPage: 0,
    totalPages: 1,
    totalElements: 0,
    pageSize: 10
  });

  const handleFiltersChange = (newFilters) => {
    setCurrentFilters(newFilters);
    console.log('Applying filters:', newFilters);
  };

  const handleExportRequest = async () => {
    setIsLoadingReport(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsExportModalOpen(true);
    } catch (error) {
      console.error('Error generating report:', error);
    } finally {
      setIsLoadingReport(false);
    }
  };

  const handleDownloadReport = () => {
    console.log('Downloading report with filters:', currentFilters);
    
    const reportData = 'data:text/csv;charset=utf-8,Reporte de Actividad\n';
    const encodedUri = encodeURI(reportData);
    const downloadLink = document.createElement('a');
    downloadLink.setAttribute('href', encodedUri);
    downloadLink.setAttribute('download', `reporte_actividad_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const handleCloseExportModal = () => {
    setIsExportModalOpen(false);
  };

  // ✅ AGREGAMOS función para cambio de página
  const handlePageChange = (newPage) => {
    setPagination(prev => ({
      ...prev,
      currentPage: newPage
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Container principal según especificaciones */}
      <div className="w-full max-w-[1440px] min-h-[1024px] mx-auto bg-white px-4 sm:px-6 lg:px-8 py-6">
        
        {/* CONTENEDOR CON SOMBRA exacta de especificaciones */}
        <div 
          className="w-full bg-white rounded-lg overflow-hidden"
          style={{ boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' }}
        >
          
          {/* Page Header */}
          <div className="bg-white px-6 py-6 border-b border-gray-200">
            <h1 
              className="font-roboto-flex font-semibold text-gray-800"
              style={{ fontSize: '30px', fontWeight: 600 }}
            >
              Reporte de Actividad de Usuarios
            </h1>
            <p 
              className="text-gray-600 mt-2 font-roboto-flex"
              style={{ fontSize: '16px', fontWeight: 400 }}
            >
              Consulta y exporta reportes detallados de la actividad de usuarios en el sistema
            </p>
          </div>

          {/* Filters Section */}
          <div className="bg-white">
            <ReportFilters 
              onFiltersChange={handleFiltersChange}
              onExportReport={handleExportRequest}
              isLoading={isLoadingReport}
            />
          </div>

          {/* Activity Table Section - ✅ CON TODAS LAS PROPS NECESARIAS */}
          <div className="bg-white">
            <UserActivityTable 
              activityData={filteredActivityData}
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </div>

        </div>
      </div>

      {/* Export Ready Modal */}
      <ExportReadyModal
        isOpen={isExportModalOpen}
        onClose={handleCloseExportModal}
        onDownload={handleDownloadReport}
        exportFormat="CSV"
      />

      {/* Loading Overlay */}
      {isLoadingReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center gap-4 shadow-xl">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span 
              className="font-roboto-flex text-gray-700"
              style={{ fontSize: '16px', fontWeight: 400 }}
            >
              Generando reporte...
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;