// frontend/src/features/repor/routes/UserActivityReportPage.jsx
import React from 'react';
import { useUserActivity } from '../hooks/useUserActivity';
import UserActivityTable from '../components/UserActivityTable';
import ReportFilters from '../components/ReportFilters';
import { LoadingModal } from '@/shared/components/ui/LoadingModal';

const UserActivityReportPage = () => {
  const {
    data: activityData,
    isLoading,
    isError,
    filters,
    updateFilters,
    exportToPDF
  } = useUserActivity();

  const handleFiltersChange = (newFilters) => {
    updateFilters(newFilters);
  };

  const handleExport = async () => {
    try {
      await exportToPDF(filters);
    } catch (error) {
      console.error('Error exporting report:', error);
    }
  };

  if (isError) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-800 font-roboto-flex mb-2">
            Error al cargar el reporte
          </h3>
          <p className="text-sm text-gray-600 font-roboto-flex">
            Hubo un problema al cargar los datos. Intenta recargar la página.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Loading Modal */}
      {isLoading && <LoadingModal />}

      {/* Filters Section */}
      <div className="border-b border-gray-100">
        <ReportFilters 
          onFiltersChange={handleFiltersChange}
          onExport={handleExport}
          isLoading={isLoading}
        />
      </div>

      {/* Main Content - Table without pagination */}
      <UserActivityTable 
        activityData={activityData || []}
        isLoading={isLoading}
        filters={filters}
      />
    </div>
  );
};

export default UserActivityReportPage;