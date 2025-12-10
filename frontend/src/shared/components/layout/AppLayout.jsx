import React from 'react';
import { Outlet } from 'react-router-dom';
import { TopBar } from './TopBar'; 
import { Sidebar } from './Sidebar'; 

export function AppLayout() {
    return (
        // Contenedor principal Ocupa toda la pantalla y usa flex para Sidebar y Contenido.
        <div className="flex h-screen overflow-hidden">
            
            {/* 1. BARRA LATERAL GLOBAL (Stockia Logo, Menú Principal) */}
            <Sidebar /> 

            {/* 2. ÁREA DE CONTENIDO (TopBar + Main Content) */}
            <div className="flex flex-col flex-1 overflow-auto">
                
                {/* A. TopBar (Con el título de DESARROLLO, Notificaciones, etc.) */}
                <TopBar />

                {/* B. Contenido de la Ruta */}
                {/*  'flex h-full' para propagar la altura */}
                <main className="flex-1 bg-gray-50 overflow-y-auto flex h-full"> 
                    {/* El Outlet renderiza el componente de la ruta, en este caso, ReportsPage */}
                    <Outlet /> 
                </main>
            </div>
        </div>
    );
}
