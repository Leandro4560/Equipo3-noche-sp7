// frontend/src/shared/components/layout/TopBar.jsx (VERSIÓN CON ESTILOS STOCKIA Y TÍTULO DE DESARROLLO)

import React from "react";
import { Bell, User } from "lucide-react"; // Importamos User
import { Button } from "@/shared/components/ui/button";
import { useLocation } from "react-router-dom";

const PAGE_LABELS = [
    { path: "/products", label: "Producto" },
    { path: "/inventory-movements", label: "Historial de movimientos", parent: "Producto" },
    { path: "/sales", label: "Ventas" },
    { path: "/customers", label: "Clientes" },
    { path: "/suppliers", label: "Proveedores" },
    { path: "/discounts", label: "Descuentos" },
    { path: "/predictions-IA", label: "Predicciones de IA" },
    { path: "/reports", label: "Reportes" },
    { path: "/home", label: "Inicio" },
];

export function TopBar() {
    const { pathname } = useLocation();

    const currentPage = PAGE_LABELS.find((p) => pathname.startsWith(p.path));
    const pageLabel = currentPage?.label || pathname.split("/").filter(Boolean)[0] || "Panel";
    const hasParent = currentPage?.parent;

    return (
        // Contenedor principal para ambos headers
        <div className="top-0 z-40 bg-white"> 
            
            {/* Título de DESARROLLO (Fijo - Superior) */}
            <div className="px-8 pt-3 pb-2 bg-gray-50 border-b border-gray-200">
                 <h1 className="text-sm font-semibold text-orange-600 font-['Roboto_Flex']">
                    DESARROLLO - Reporte de Usuarios 
                </h1>
                <p className="text-xs text-gray-500">
                    Vista sin autenticación para desarrollo
                </p>
            </div>


            {/* TopBar (Header Global de la Aplicación) */}
            <div className="flex items-center bg-white px-8 h-16 border-b border-gray-200">
                
                {/* 1. Títulos Dinámicos y Breadcrumbs */}
                {hasParent ? (
                    <div className="inline-flex items-center gap-2">
                        <div className="text-gray-500 text-sm font-normal font-['Roboto_Flex']">
                            {currentPage.parent} /
                        </div>
                        <div className="text-gray-900 text-sm font-medium font-['Roboto_Flex']">
                            {pageLabel}
                        </div>
                    </div>
                ) : (
                    <h2 className="text-lg font-semibold text-gray-900 font-['Roboto_Flex']">
                        {pageLabel}
                    </h2>
                )}

                {/* Separador flexible */}
                <div className="flex-1" />

                {/* 2. Elementos de la Derecha (Notificaciones y Usuario) */}
                <div className="flex items-center space-x-3">
                    
                    {/* Botón de Notificaciones */}
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 rounded-full text-gray-700 hover:bg-gray-100"
                        title="Notificaciones"
                    >
                        <Bell className="h-5 w-5" />
                    </Button>

                    {/* Avatar de Usuario (Simulado) */}
                    <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer">
                        <User className="h-5 w-5 text-gray-600" />
                    </div>
                </div>
            </div>
        </div>
    );
}