import React from 'react';
import { Button } from '@/shared/components/ui/button';
import { MoreHorizontal, Eye, Download, Edit } from 'lucide-react';

const ReportActivityTable = ({ data = [] }) => {
  const columns = [
    "Fecha y Hora",
    "Tipo de Acción", 
    "Usuario",
    "Descripción/Detalles",
    "Actividad de Sesión",
    "Acciones"
  ];

  // Datos de ejemplo si no se proporcionan
  const mockData = [
    {
      id: 1,
      dateTime: "2024-01-15 14:30:25",
      actionType: "Inicio de Sesión",
      user: "juan.perez@email.com",
      description: "Usuario inició sesión en el sistema",
      sessionActivity: "Activo",
    },
    {
      id: 2,
      dateTime: "2024-01-15 14:25:10", 
      actionType: "Creación",
      user: "maria.gonzalez@email.com",
      description: "Creó nuevo producto: Laptop Dell",
      sessionActivity: "Activo",
    },
    {
      id: 3,
      dateTime: "2024-01-15 14:20:45",
      actionType: "Actualización",
      user: "carlos.rodriguez@email.com", 
      description: "Actualizó inventario del producto ID: 1234",
      sessionActivity: "Inactivo",
    },
    {
      id: 4,
      dateTime: "2024-01-15 14:15:30",
      actionType: "Visualización",
      user: "ana.martinez@email.com",
      description: "Consultó reporte de ventas mensual",
      sessionActivity: "Activo",
    },
    {
      id: 5,
      dateTime: "2024-01-15 14:10:15",
      actionType: "Eliminación",
      user: "luis.torres@email.com",
      description: "Eliminó cliente inactivo ID: 5678",
      sessionActivity: "Activo",
    }
  ];

  const displayData = data.length > 0 ? data : mockData;

  const getStatusBadge = (status) => {
    const isActive = status === 'Activo';
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-caption font-medium ${
        isActive 
          ? 'bg-green-100 text-green-800' 
          : 'bg-gray-100 text-gray-600'
      }`}>
        {status}
      </span>
    );
  };

  const getActionTypeBadge = (actionType)