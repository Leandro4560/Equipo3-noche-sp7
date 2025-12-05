import React, { useState } from 'react';
import ReporteFiltros from './ReporteFiltros';

const ReporteActividad = () => {
    const [filtrosActivos, setFiltrosActivos] = useState(null);
    
    // Sombra exacta de Figma: 2px 2px 4px 0 rgba(0, 0, 0, 0.12)
    const shadowStyle = { boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' };

    const handleFilterChange = (filtros) => {
        setFiltrosActivos(filtros);
        console.log('Filtros aplicados:', filtros);
    };

    const datosEjemplo = [
        {
            fechaHora: '2025-11-26 14:30:25',
            tipoAccion: 'Login',
            usuario: 'Encargado de Compras',
            descripcion: 'Inicio de sesión exitoso',
            actividad: 'Sesión Iniciada'
        },
        {
            fechaHora: '2025-11-26 14:25:12',
            tipoAccion: 'Creación',
            usuario: 'Admin Sistema',
            descripcion: 'Producto "Laptop Dell" creado',
            actividad: 'Producto Creado'
        },
        {
            fechaHora: '2025-11-26 14:20:08',
            tipoAccion: 'Edición',
            usuario: 'Gerente Ventas',
            descripcion: 'Precio actualizado para "Mouse Logitech"',
            actividad: 'Producto Editado'
        },
        {
            fechaHora: '2025-11-26 14:15:45',
            tipoAccion: 'Logout',
            usuario: 'Empleado 1',
            descripcion: 'Cierre de sesión',
            actividad: 'Sesión Finalizada'
        },
        {
            fechaHora: '2025-11-26 14:10:33',
            tipoAccion: 'Login',
            usuario: 'Supervisor Inventario',
            descripcion: 'Acceso al sistema',
            actividad: 'Sesión Iniciada'
        }
    ];

    const getBadgeColor = (tipo) => {
        const colors = {
            'Login': 'bg-green-100 text-green-800 border-green-200',
            'Logout': 'bg-red-100 text-red-800 border-red-200',
            'Creación': 'bg-blue-100 text-blue-800 border-blue-200',
            'Edición': 'bg-yellow-100 text-yellow-800 border-yellow-200'
        };
        return colors[tipo] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    return (
        <div className="bg-white rounded-lg" style={shadowStyle}>
            {/* Header del Reporte */}
            <div className="px-6 pt-6 pb-4">
                <h2 className="text-xl font-medium text-gray-800 font-roboto-flex mb-2">
                    Reporte de Actividad de Usuarios
                </h2>
                <p className="text-sm font-normal text-gray-600 font-roboto-flex">
                    Consulta de un resumen de las actividades de los usuarios, con reportes amplios de filtrar por día, semana o mes.
                </p>
            </div>

            {/* Filtros */}
            <div className="border-t border-gray-200">
                <ReporteFiltros onFilterChange={handleFilterChange} />
            </div>

            {/* Tabla de Datos */}
            <div className="px-6 pb-6">
                {filtrosActivos ? (
                    <div className="mt-6">
                        {/* Título de la tabla */}
                        <h3 className="text-base font-medium text-gray-800 font-roboto-flex mb-4">
                            Detalle de la Actividad
                        </h3>
                        
                        {/* Tabla Responsiva */}
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse min-w-[800px]">
                                <thead>
                                    <tr className="border-b-2 border-gray-200">
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 font-roboto-flex">
                                            Fecha y Hora
                                        </th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 font-roboto-flex">
                                            Tipo de Acción
                                        </th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 font-roboto-flex">
                                            Usuario
                                        </th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 font-roboto-flex">
                                            Descripción/Detalles
                                        </th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 font-roboto-flex">
                                            Actividad de Sesión
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {datosEjemplo.map((item, index) => (
                                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                            <td className="py-3 px-4 text-sm text-gray-800 font-roboto-flex">
                                                {item.fechaHora}
                                            </td>
                                            <td className="py-3 px-4">
                                                <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getBadgeColor(item.tipoAccion)} font-roboto-flex`}>
                                                    {item.tipoAccion}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-800 font-roboto-flex font-medium">
                                                {item.usuario}
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-600 font-roboto-flex">
                                                {item.descripcion}
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-600 font-roboto-flex">
                                                {item.actividad}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginación */}
                        <div className="mt-6 flex items-center justify-between">
                            <div className="text-sm text-gray-600 font-roboto-flex">
                                Mostrando 1-5 de 25 resultados
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 font-roboto-flex">
                                    Anterior
                                </button>
                                <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded font-roboto-flex font-medium">
                                    1
                                </button>
                                <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 font-roboto-flex">
                                    2
                                </button>
                                <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 font-roboto-flex">
                                    3
                                </button>
                                <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 font-roboto-flex">
                                    Siguiente
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="mt-8 py-12 text-center">
                        <div className="text-gray-400 mb-4">
                            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <p className="text-base text-gray-500 font-roboto-flex font-medium mb-2">
                            No hay datos para mostrar
                        </p>
                        <p className="text-sm text-gray-400 font-roboto-flex">
                            Selecciona filtros y haz clic en "Ver reporte" para mostrar la actividad de usuarios.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReporteActividad;
