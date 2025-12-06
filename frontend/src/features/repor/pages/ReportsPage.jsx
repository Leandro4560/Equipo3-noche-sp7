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
    // Here you would normally call an API to fetch filtered data
    console.log('Applying filters:', newFilters);
    
    // Mock implementation - in real app, call your API service
    // Example: fetchFilteredReports(newFilters).then(setFilteredActivityData);
  };

  const handleExportRequest = async () => {
    setIsLoadingReport(true);
    
    try {
      // Mock delay to simulate report generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would call your export API
      // Example: await generateReportExport(currentFilters);
      
      setIsExportModalOpen(true);
    } catch (error) {
      console.error('Error generating report:', error);
      // Handle error - show toast, etc.
    } finally {
      setIsLoadingReport(false);
    }
  };

  const handleDownloadReport = () => {
    // Here you would implement the actual download logic
    console.log('Downloading report with filters:', currentFilters);
    
    // Mock download implementation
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
    <div className="max-w-report-frame mx-auto min-h-report-frame bg-gray-50 p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-heading-3 text-gray-800 font-roboto-flex font-semibold">
          Reportes de Actividad
        </h1>
        <p className="text-body-base text-gray-600 mt-2 font-roboto-flex">
          Consulta y exporta reportes detallados de la actividad de usuarios en el sistema
        </p>
      </div>

      {/* Filters Section */}
      <ReportFilters 
        onFiltersChange={handleFiltersChange}
        onExportReport={handleExportRequest}
        isLoading={isLoadingReport}
      />

      {/* Activity Table Section */}
      <UserActivityTable 
        activityData={filteredActivityData}
      />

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
          <div className="bg-white rounded-lg p-6 flex items-center gap-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-report-blue"></div>
            <span className="text-body-base font-roboto-flex">
              Generando reporte...
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;