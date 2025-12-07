// frontend/src/infrastructure/router/routes.config.jsx
// frontend/src/router.jsx (AJUSTADO)

import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
// import App from '@/App.jsx'; // <--- YA NO SE USA AQUÍ
import NotFoundPage from '@/infrastructure/pages/NotFoundPage.jsx';
import HomePage from '@/features/dashboard/pages/HomePage.jsx';

// IMPORTAR EL LAYOUT CORRECTO
import { AppLayout } from '@/shared/components/layout/AppLayout.jsx'; // <<-- IMPORTACIÓN CLAVE

// REPORTES - Solo archivos existentes
import UserActivityReportPage from '@/features/repor/routes/UserActivityReportPage.jsx';
import ReportsDevPage from '@/features/repor/pages/ReportsDevPage.jsx';
import ReportsPage from '@/features/repor/pages/ReportsPage.jsx';

// PÁGINAS PRINCIPALES
import ProductsPage from '@/features/products/pages/ProductsListPage.jsx';
import CustomersPage from '@/features/customers/pages/CustomersPage.jsx';
import SuppliersPage from '@/features/suppliers/pages/SuppliersPage.jsx';
import SalesPage from '@/features/sales/pages/SalesPage.jsx';
import DiscountsPage from '@/features/discounts/pages/DiscountPage.jsx';
import PredictionsPage from '@/features/predictions/pages/PredictionsPage.jsx';
import ProductsReport from '@/features/products/pages/ProductsReport.jsx';
import MovementHistoryPage from '@/features/products/pages/MovementHistoryPage.jsx';

// RUTAS MODULARES
import { authRoutes } from '@/features/auth/routes/auth.routes.jsx';
import { ProtectedRoute } from '@/infrastructure/router/ProtectedRoute.jsx';

const router = createBrowserRouter([
    // Rutas de autenticación
    ...authRoutes,
    
    // Ruta de desarrollo para reportes
    {
        path: '/dev-reports',
        element: <ReportsDevPage />,
    },
    
    // Rutas principales protegidas
    {
        path: '/',
        element: (
            <ProtectedRoute>
                {/* CAMBIO CLAVE: Reemplazamos <App /> por <AppLayout /> 
                  AppLayout contiene el Sidebar Global y el TopBar.
                */}
                <AppLayout /> 
            </ProtectedRoute>
        ),
        children: [
            // Dashboard principal
            { index: true, element: <HomePage /> },
            
            // NAVEGACIÓN PRINCIPAL
            { path: 'customers', element: <CustomersPage /> },
            { path: 'suppliers', element: <SuppliersPage /> },
            { path: 'sales', element: <SalesPage /> },
            { path: 'discounts', element: <DiscountsPage /> },
            { path: 'predictions-IA', element: <PredictionsPage /> },
            
            // PRODUCTOS E INVENTARIO
            { path: 'products', element: <ProductsPage /> },
            { path: 'products/report', element: <ProductsReport /> },
            { path: 'inventory/movements', element: <MovementHistoryPage /> },
            
            // REPORTES - ESTRUCTURA ANIDADA CORRECTA
            { 
                path: 'reports', 
                element: <ReportsPage />, // ReportsPage contiene el Submenu y el Outlet
                children: [
                    // El index dirige a la primera vista por defecto
                    { index: true, element: <Navigate to="user-activity" replace /> }, 
                    // user-activity se renderiza dentro del Outlet de ReportsPage
                    { path: 'user-activity', element: <UserActivityReportPage /> },
                ]
            },
            
            // Ruta para páginas no encontradas
            { path: '*', element: <NotFoundPage /> },
        ],
    },
    
    // Catch-all para rutas no encontradas
    { path: '*', element: <NotFoundPage /> },
]);

export default router;