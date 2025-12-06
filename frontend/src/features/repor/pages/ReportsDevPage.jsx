import React from 'react';
import ReportsPage from './ReportsPage';
import SideMenu from '@/shared/components/navigation/SideMenu';  // ← Default import
import { TopBar } from '@/shared/components/layout/TopBar';        // ← Named import

// Página de desarrollo - CON layout completo pero SIN autenticación
const ReportsDevPage = () => {
    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            {/* Sidebar */}
            <div className="hidden md:flex md:w-64 md:flex-col">
                <SideMenu />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Bar */}
                <TopBar />
                
                {/* Page Content - CON SCROLL */}
                <main className="flex-1 overflow-y-auto bg-gray-50">
                    <div className="h-full">
                        {/* Header de desarrollo */}
                        <div className="bg-blue-50 border-b border-blue-200 px-6 py-3">
                            <div className="flex items-center gap-2">
                                <span className="text-blue-600 font-semibold">🚧 MODO DESARROLLO</span>
                                <span className="text-blue-500 text-sm">Sin autenticación requerida</span>
                            </div>
                        </div>
                        
                        {/* Tu componente de reportes */}
                        <ReportsPage />
                    </div>
                </main>
            </div>

            {/* Mobile Menu Overlay (para responsive) */}
            <div className="md:hidden">
                {/* Aquí irías el menú móvil si lo necesitas */}
            </div>
        </div>
    );
};

export default ReportsDevPage;