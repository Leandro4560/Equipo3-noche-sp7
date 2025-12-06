// frontend/src/features/repor/routes/UserActivityReportPage.jsx (CÓDIGO FINAL)

import React from 'react';
import { NavLink, Outlet } from 'react-router-dom'; // Agregamos Outlet si las pestañas usan sub-rutas
import { useUserActivity } from '../hooks/useUserActivity';
import UserActivityTable from '../components/UserActivityTable'; // Asume este componente maneja la tabla y paginación
import { LoadingModal } from '@/shared/components/ui/LoadingModal'; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { Input } from '@/shared/components/ui/input';
import { Button } from '@/shared/components/ui/button';
import { Search } from 'lucide-react'; 

const UserActivityReportPage = () => {
    // Nota: El hook y los datos dependen de tu implementación real.
    const {
        data: activityData, 
        isLoading,
        updateFilters,
    } = useUserActivity();

    const handleFiltersChange = (newFilters) => {
        // Lógica para actualizar los filtros del hook
        updateFilters(newFilters);
    };
    
    // Define las pestañas de navegación (Ventas, Productos, Usuarios)
    const reportTabs = [
        // Las rutas deben coincidir con la configuración de router.jsx
        { label: 'Ventas', to: '/reports/sales' }, 
        { label: 'Productos', to: '/reports/products' },
        { label: 'Usuarios', to: '/reports/user-activity' },
    ];

    return (
        // El div contenedor ya tiene el padding y margen del ProtectedLayout.jsx
        <div className="w-full bg-white rounded-lg shadow-md min-h-screen"> 

            {/* 1. BARRA DE PESTAÑAS (Ventas/Productos/Usuarios) */}
            {/* Fondo gris claro #F4F5F7 (Neutral-50) para la barra de pestañas */}
            <div className="px-8 pt-4 pb-0 bg-[#F4F5F7] border-b border-gray-200 rounded-t-lg"> 
                 <div className="flex space-x-6"> 
                    {reportTabs.map(tab => (
                        <NavLink
                            key={tab.to}
                            to={tab.to}
                            className={({ isActive }) => 
                                `py-2 text-base font-medium font-['Roboto_Flex'] transition-colors duration-150 ${
                                    isActive 
                                        ? 'text-[#436086] border-b-2 border-[#436086]' // Pestaña Activa: Azul de Stockia
                                        : 'text-gray-500 hover:text-gray-700'
                                }`
                            }
                        >
                            {tab.label}
                        </NavLink>
                    ))}
                </div>
            </div>

            {/* 2. CONTENIDO PRINCIPAL (Aplica el padding superior para los elementos internos) */}
            <div className="px-8 pt-6 pb-8 overflow-hidden">
                
                {/* 3. Título de la página y Descripción (30px SemiBold) */}
                <div className="mb-6"> 
                    <h1 className="text-3xl font-semibold text-gray-900 font-['Roboto_Flex'] mb-2">
                        Reporte de Actividad de Usuarios
                    </h1>
                    <p className="text-base font-normal text-gray-500 font-['Roboto_Flex']">
                        Consulta de un vistazo las Actividades de los Usuarios, con reportes simples de filtrar por día, semana o mes.
                    </p>
                </div>

                {/* 4. SECCIÓN DE FILTROS */}
                <div className="flex items-end gap-4 mb-12">
                    
                    {/* Filtro: Tipo de Acción */}
                    <div className="flex-1 max-w-[150px]">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Acción</label>
                        <Select onValueChange={(value) => handleFiltersChange({ actionType: value })}>
                            <SelectTrigger className="h-10 w-full text-base border-gray-300">
                                <SelectValue placeholder="Toda Actividad" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="">Toda Actividad</SelectItem> 
                                <SelectItem value="LOGIN">Inicio de Sesión</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Filtro: Usuario */}
                    <div className="flex-1 max-w-[200px]">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Usuario</label>
                           <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input 
                                    placeholder="Encargado de Compras" 
                                    className="pl-10 h-10 w-full text-base border-gray-300"
                                    onChange={(e) => handleFiltersChange({ user: e.target.value })}
                                />
                           </div>
                    </div>

                    {/* Filtro: Selección de período (Botón Primario Stockia) */}
                    <div className="flex-1 max-w-[150px]">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Selección de período</label>
                        <Button className="h-10 px-4 bg-[#436086] hover:bg-[#5D5A88] text-white font-medium">
                            Seleccionar fecha
                        </Button>
                    </div>

                    {/* Botón "Ver Reporte" (Botón Secundario/Outline) */}
                    <div className="flex-1" />
                    <Button 
                        variant="outline"
                        className="h-10 px-4 text-gray-700 border-gray-300 hover:bg-gray-50"
                        disabled={isLoading}
                    >
                        Ver Reporte
                    </Button>
                </div>

                {/* Loading Modal */}
                {isLoading && <LoadingModal />}
                
                {/* 5. Título de la SECCIÓN de la Tabla */}
                <h4 className="text-xl font-medium text-gray-900 mb-4 font-['Roboto_Flex']">
                    Detalle de Actividad
                </h4>

                {/* Main Content - Table */}
                <UserActivityTable 
                    activityData={activityData?.activityData || []} 
                    pagination={activityData?.pagination || { currentPage: 1, pageSize: 10, totalElements: 0, totalPages: 1 }}
                    onPageChange={(page) => updateFilters({ page })} 
                />
            </div>
            
            {/* Si las pestañas cargaran contenido anidado, se usaría <Outlet /> aquí */}
            {/* <Outlet /> */}
        </div>
    );
};

export default UserActivityReportPage;