// frontend/src/infrastructure/router/router.jsx (CORRECCIÓN FINAL)

import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom'; // Importamos Navigate
import App from '@/App.jsx';
import NotFoundPage from '@/infrastructure/pages/NotFoundPage.jsx';
import HomePage from '@/features/dashboard/pages/HomePage.jsx';
// Importamos el nuevo componente de Reportes de Actividad:
import UserActivityReportPage from '@/features/repor/routes/UserActivityReportPage.jsx'; 
// Importamos los contenedores de las otras pestañas (asumiendo que existen o se crearán)
import SalesReportsPage from '@/features/repor/pages/SalesReportsPage.jsx'; // Nuevo componente a crear
import ProductsReportsPage from '@/features/repor/pages/ProductsReportsPage.jsx'; // Nuevo componente a crear
import ReportsDevPage from '@/features/repor/pages/ReportsDevPage.jsx'; 

import ProductsPage from '@/features/products/pages/ProductsListPage.jsx';
import CustomersPage from '@/features/customers/pages/CustomersPage.jsx';
import SuppliersPage from '@/features/suppliers/pages/SuppliersPage.jsx';
import SalesPage from '@/features/sales/pages/SalesPage';
import DiscountsPage from '@/features/discounts/pages/DiscountPage.jsx';
import PredictionsPage from '@/features/predictions/pages/PredictionsPage.jsx';
import ReportsPage from '@/features/repor/pages/ReportsPage.jsx';
import ProductsReport from '@/features/products/pages/ProductsReport';

import { productsRoutes } from '@/features/products/routes/products.routes';
import { authRoutes } from '@/features/auth/routes/auth.routes.jsx';
import { ProtectedRoute } from '@/infrastructure/router/ProtectedRoute.jsx';
import { inventoryRoutes } from '@/features/products/routes/inventory.routes.jsx';


const router = createBrowserRouter([
    ...authRoutes,
    
    {
        path: '/dev-reports',
        element: <ReportsDevPage />,
    },
    
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <App />
            </ProtectedRoute>
        ),
        children: [
            { index: true, element: <HomePage /> },
            
            // RUTAS DE NAVEGACIÓN PRINCIPAL
            { path: 'customers', element: <CustomersPage /> },
            { path: 'suppliers', element: <SuppliersPage /> },
            { path: 'sales', element: <SalesPage /> },
            { path: 'discounts', element: <DiscountsPage /> },
            { path: 'predictions-IA', element: <PredictionsPage /> },
            
            // SECCIÓN DE REPORTES (Usando un layout anidado si es necesario, pero simplificamos)
            { 
                path: 'reports', 
                element: <ReportsPage />, // Contenedor principal de reportes (si existe)
                children: [
                    // Redirigir la ruta base '/reports' a la primera pestaña
                    { index: true, element: <Navigate to="user-activity" replace /> },
                    
                    // Pestaña "Usuarios" (Reporte de Actividad)
                    { path: 'user-activity', element: <UserActivityReportPage /> }, 
                    
                    // Pestañas "Ventas" y "Productos"
                    { path: 'sales', element: <SalesReportsPage /> }, 
                    { path: 'products', element: <ProductsReportsPage /> },
                ]
            },
            
            // Tus rutas existentes que necesitan corrección
            // La ruta '/reports' en el Sidebar debe apuntar a '/reports/user-activity'
            // O podemos hacer que la ruta 'reports' actúe como una redirección al Reporte de Usuarios.
            { path: 'reports-old', element: <ReportsPage /> }, // Mantener tu antigua ruta si es necesario
            { path: 'productsrep', element: <ProductsReport /> },
            
            // RUTAS MODULARES
            ...productsRoutes,
            ...inventoryRoutes,
            
            { path: '*', element: <NotFoundPage /> },
        ],
    },
]);

export default router;