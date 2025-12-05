const ReportsPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Reportes</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ReportCard 
          title="Actividad de Usuarios"
          description="Reporte de acciones por usuario"
          link="/reports/user-activity"
        />
        <ReportCard 
          title="Inventario"
          description="Estado actual del inventario"
          link="/reports/inventory"
        />
        <ReportCard 
          title="Ventas"
          description="Reporte de ventas por período"
          link="/reports/sales"
        />
      </div>
    </div>
  );
};