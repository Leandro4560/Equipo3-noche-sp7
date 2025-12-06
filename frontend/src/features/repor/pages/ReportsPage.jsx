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

  return (
    <div className="min-h-full bg-white">
      {/* Container responsivo con padding adecuado */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Page Header */}
        <div className="bg-white">
          <h1 className="text-2xl lg:text-3xl font-semibold text-gray-900 font-roboto-flex">
            Reportes de Actividad
          </h1>
          <p className="text-gray-600 mt-2 text-sm lg:text-base font-roboto-flex">
            Consulta y exporta reportes detallados de la actividad de usuarios en el sistema
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <ReportFilters 
            onFiltersChange={handleFiltersChange}
            onExportReport={handleExportRequest}
            isLoading={isLoadingReport}
          />
        </div>

        {/* Activity Table Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <UserActivityTable 
            activityData={filteredActivityData}
          />
        </div>

      </div>

      {/* Export Ready Modal */}
      <ExportReadyModal
        isOpen={isExportModalOpen}
        onClose={handleCloseExportModal}
        onDownload={handleDownloadReport}
        exportFormat="CSV"
      />

      {/* Loading Overlay for Report Generation */}
      {isLoadingReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center gap-4 shadow-xl">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="text-base font-roboto-flex text-gray-700">
              Generando reporte...
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;