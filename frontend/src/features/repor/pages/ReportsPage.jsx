// frontend/src/features/repor/pages/ReportsPage.jsx
import React from 'react';
import { UserActivityTable } from '../components/UserActivityTable';
import { ReportFilters } from '../components/ReportFilters';
import { useReportData } from '../hooks/useReportData';
import { useReportFilters } from '../hooks/useReportFilters';

const ReportsPage = () => {
  const { filters, updateFilters, clearFilters } = useReportFilters();
  const { data, isLoading, isError, exportReport } = useReportData(filters);

  const handleFiltersChange = (newFilters) => {
    updateFilters(newFilters);
  };

  const handleExport = async () => {
    try {
      await exportReport(filters);
    } catch (error) {
      console.error('Error al exportar reporte:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="px-6 py-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 
              className="text-gray-800 font-roboto-flex font-semibold"
              style={{ fontSize: '30px', fontWeight: 600 }}
            >
              Reportes del Sistema
            </h1>
            <p 
              className="text-gray-600 font-roboto-flex mt-1"
              style={{ fontSize: '14px', fontWeight: 400 }}
            >
              Analiza y monitorea las actividades del sistema
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-6">
        {/* Filters */}
        <ReportFilters 
          onFiltersChange={handleFiltersChange}
          onExport={handleExport}
          isLoading={isLoading}
        />

        {/* Activity Table - SIN PAGINACIÓN */}
        <UserActivityTable 
          activityData={data || []}
          isLoading={isLoading}
          filters={filters}
        />
      </div>
    </div>
  );
};

export default ReportsPage;