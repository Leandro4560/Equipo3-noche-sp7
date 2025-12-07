// frontend/src/features/repor/pages/ReportsDevPage.jsx

import React from 'react';
import ReportsPage from './ReportsPage';
import { TopBar } from '@/shared/components/layout/TopBar'; // ✅ IMPORTAR TOPBAR

const ReportsDevPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            
            {/* ✅ TOPBAR CON LOGO Y NOTIFICACIONES */}
            <TopBar />
            
            {/* ✅ CONTENIDO PRINCIPAL CON SUBMENU Y TABLA */}
            <div className="flex-1 flex">
                <ReportsPage />
            </div>
        </div>
    );
};

export default ReportsDevPage;