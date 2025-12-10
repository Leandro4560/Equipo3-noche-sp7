import React from 'react';
import ReportsSubmenu from '../components/ReportsSubmenu.jsx';
import UserActivityTable from '../components/UserActivityTable';
import ReportFilters from '../components/ReportFilters';
import { TopBar } from '@/shared/components/layout/TopBar';

const ReportsPage = () => {
  const filters = {}; 
  const isLoading = false; 
  const data = []; 

  return (
    <div className="flex w-full h-full bg-white"> 
      
     
      <ReportsSubmenu /> 
      
      
      <div className="flex-1 flex flex-col">
        
       
        <TopBar />
        
       
        <div className="flex-1 overflow-y-auto">
          
         
          <div className="px-6 py-6 border-b border-gray-100 bg-gray-50"> 
            <div className="flex items-center justify-between">
              <div>
                <h1 
                  className="text-gray-800 font-roboto-flex font-semibold"
                  style={{ fontSize: '30px', fontWeight: 600 }}
                >
                  Reporte de Actividad de Usuarios 
                </h1>
                <p 
                  className="text-gray-600 font-roboto-flex mt-1"
                  style={{ fontSize: '14px', fontWeight: 400 }}
                >
                  Consulta de un vistazo las Actividades de los Usuarios, con reportes simples de filtrar por día, semana o mes.
                </p>
              </div>
            </div>
          </div>

         
          <div className="space-y-6 p-6"> 
            <ReportFilters 
              onFiltersChange={() => {}}
              onExport={() => {}}
              isLoading={isLoading}
            />

            <UserActivityTable 
              activityData={data || []}
              isLoading={isLoading}
              filters={filters}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
