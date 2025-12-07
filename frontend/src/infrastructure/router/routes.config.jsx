// frontend/src/infrastructure/router/routes.config.jsx

import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import NotFoundPage from '@/infrastructure/pages/NotFoundPage.jsx';
import HomePage from '@/features/dashboard/pages/HomePage.jsx';

// LAYOUT PRINCIPAL
import { AppLayout } from '@/shared/components/layout/AppLayout.jsx';

// REPORTES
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

// RUTAS MODULARES
import { authRoutes } from '@/features/auth/routes/auth.routes.jsx';
import { ProtectedRoute } from '@/infrastructure/router/ProtectedRoute.jsx';

const router = createBrowserRouter([
    // Rutas de autenticación
    ...authRoutes,
    
    // ✅ RUTA DE DESARROLLO ACTUALIZADA CON TOPBAR
    {
        path: '/dev-reports/*',
        element: <ReportsDevPage />,
    },
    
    // Rutas principales protegidas
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <AppLayout />
            </ProtectedRoute>
        ),
        children: [
            // Dashboard principal
            { index: true, element: <HomePage /> },
            
            // ✅ NAVEGACIÓN PRINCIPAL - RUTAS ACTUALIZADAS
            { path: 'sales', element: <SalesPage /> },           // ← 1er lugar en TopBar
            { path: 'products', element: <ProductsPage /> },     // ← 2do lugar en TopBar
            
            // ✅ REPORTES/USUARIOS - 3er lugar en TopBar
            { 
                path: 'users', // ← Nueva ruta más clara
                element: <ReportsPage />,
                children: [
                    { index: true, element: <Navigate to="activity" replace /> },
                    { path: 'activity', element: <UserActivityReportPage /> },
                ]
            },
            
            // OTRAS RUTAS
            { path: 'customers', element: <CustomersPage /> },
            { path: 'suppliers', element: <SuppliersPage /> },
            { path: 'discounts', element: <DiscountsPage /> },
            { path: 'predictions-IA', element: <PredictionsPage /> },
            
            // Ruta para páginas no encontradas
            { path: '*', element: <NotFoundPage /> },
        ],
    },
    
    // Catch-all
    { path: '*', element: <NotFoundPage /> },
]);

export default router;