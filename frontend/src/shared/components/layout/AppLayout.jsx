// frontend/src/shared/components/layout/AppLayout.jsx

import React from 'react';
import { Outlet } from 'react-router-dom';
// NO importamos TopBar
import { Sidebar } from './Sidebar'; 

export function AppLayout() {
    return (
        // Contenedor principal: h-screen (Toda la altura)
        <div className="flex h-screen overflow-hidden">
            
            {/* 1. BARRA LATERAL GLOBAL */}
            <Sidebar /> 

            {/* 2. ÁREA DE CONTENIDO (TopBar + Main Content) */}
            <div className="flex flex-col flex-1 overflow-auto">
                
                {/* 🛑 ¡ELIMINADO! Esto causaba el conflicto de altura
                <TopBar />
                */}

                {/* B. Contenido de la Ruta */}
                {/* Usa flex-1 para ocupar toda la altura restante debajo de donde iría el TopBar */}
                <main className="flex-1 bg-gray-50 overflow-y-auto">
                    <Outlet /> 
                </main>
            </div>
        </div>
    );
}