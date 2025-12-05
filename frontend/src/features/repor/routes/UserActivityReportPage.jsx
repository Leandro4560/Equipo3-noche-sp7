import { useUserActivity } from '../hooks/useUserActivity';
import { UserActivityTable } from '../components/UserActivityTable';
import { UserFilters } from '../components/UserFilters';

const UserActivityReportPage = () => {
  const { data, loading, filters, updateFilters } = useUserActivity();
  
  return (
    <div className="p-6">
      <h1>Reporte de Actividad de Usuario</h1>
      <UserFilters filters={filters} onFilterChange={updateFilters} />
      <UserActivityTable data={data} loading={loading} />
    </div>
  );
};