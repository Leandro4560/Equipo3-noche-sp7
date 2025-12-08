import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';


// El import devuelve la URL de datos (data URL) de la imagen.
import StockiaLogoUrl from '../../../assets/stockia-nombre.svg'; 



const STOCKIA_NEUTRAL_50 = '#F4F5F7';      
// ... (otras constantes de color) ...
const STOCKIA_PRIMARY_LINE = '#436086';    
const STOCKIA_PRIMARY_950 = '#1D2634';     
const STOCKIA_NEUTRAL_500_HOVER = '#627078'; 
const BORDER_COLOR = '#E5E7EB'; 

// Colores y estilos del botón:
const BUTTON_BORDER_COLOR = '#D4D4D4';
const BUTTON_BACKGROUND = 'rgba(255, 255, 255, 0.10)';
const BUTTON_TEXT_COLOR = '#0A0A0A'; 

// Definición de la constante MODULE_TABS (sin cambios)
const MODULE_TABS = [
    { label: 'Ventas', to: '/sales' },
    { label: 'Productos', to: '/products' },
    { label: 'Usuarios', to: '/dev-reports/user-activity' },
];

// SVG del Ícono de Notificación (cuerpo completo, sin cambios)
const NotificationIconSVG = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="14" 
        height="15" 
        viewBox="0 0 14 15" 
        fill="none"
        style={{ width: '13.25px', height: '13.25px', flexShrink: 0 }}
    >
        <path 
            d="M7.25586 13.042C7.46305 12.6835 7.92165 12.5605 8.28027 12.7676C8.63857 12.9748 8.76154 13.4335 8.55469 13.792C8.37188 14.1086 8.10858 14.3719 7.79199 14.5547C7.47541 14.7374 7.11554 14.8339 6.75 14.834C6.38464 14.8339 6.02545 14.7373 5.70898 14.5547C5.39234 14.3719 5.12914 14.1086 4.94629 13.792C4.73917 13.4333 4.862 12.9747 5.2207 12.7676C5.57937 12.5607 6.03804 12.6834 6.24512 13.042C6.29631 13.1306 6.37036 13.2047 6.45898 13.2559C6.5474 13.3068 6.64797 13.3339 6.75 13.334C6.8522 13.3339 6.95346 13.3069 7.04199 13.2559C7.13056 13.2047 7.20471 13.1306 7.25586 13.042ZM6.75098 0C8.01042 0.00024691 9.2188 0.501023 10.1094 1.3916C10.9999 2.28229 11.5009 3.49048 11.501 4.75C11.501 6.17111 11.7234 7.04807 12.0098 7.6543C12.2969 8.26189 12.6715 8.65492 13.1152 9.1123C13.1208 9.11801 13.1265 9.12401 13.1318 9.12988C13.2704 9.2822 13.3741 9.46238 13.4355 9.65723L13.4824 9.85645L13.501 10.0605C13.5043 10.2645 13.463 10.4682 13.3799 10.6562C13.2689 10.9072 13.0863 11.1208 12.8564 11.2705C12.6266 11.42 12.3581 11.4999 12.084 11.5H1.41699C1.14248 11.4998 0.873471 11.4195 0.643555 11.2695C0.41371 11.1195 0.231864 10.9064 0.121094 10.6553C0.0103663 10.4041 -0.0248019 10.1254 0.0195312 9.85449L0.0673828 9.65527C0.129102 9.4608 0.232525 9.28085 0.371094 9.12891L0.386719 9.1123C0.829525 8.65515 1.20413 8.26184 1.49121 7.6543C1.77748 7.04809 2.00098 6.17076 2.00098 4.75C2.00106 3.49045 2.50103 2.2823 3.39160 1.3916C4.28236 0.501045 5.49138 0 6.75098 0ZM6.75098 1.5C5.8892 1.5 5.06161 1.8429 4.45215 2.45215C3.84289 3.06154 3.50106 3.88828 3.50098 4.75C3.50098 6.32797 3.25266 7.43737 2.84766 8.29492C2.48814 9.05586 2.02141 9.5739 1.6123 10H11.8887C11.4788 9.57361 11.0128 9.05566 10.6533 8.29492C10.2481 7.43716 10.001 6.32809 10.001 4.75C10.0009 3.88831 9.65805 3.06154 9.04883 2.45215C8.43955 1.84287 7.61259 1.50025 6.75098 1.5Z" 
            fill={BUTTON_TEXT_COLOR} 
        />
    </svg>
);


const TabItem = ({ label, to }) => {
    const { pathname } = useLocation();
    const isActive = pathname.startsWith(to);

    return (
        <NavLink
            to={to}
            className={`
                h-full flex items-center 
                transition-colors
                relative
                font-['Roboto_Flex'] font-medium text-xl
                cursor-pointer whitespace-nowrap
                ${isActive ? `text-[${STOCKIA_PRIMARY_950}]` : `text-[${STOCKIA_NEUTRAL_500_HOVER}] hover:text-[${STOCKIA_PRIMARY_950}]`}
            `}
            style={{
                height: '59px',
                padding: '0', 
            }}
            role="tab"
            aria-selected={isActive}
        >
            {label}
            
            {/* Indicador de pestaña activa: LA LÍNEA AZUL */}
            {isActive && (
                <div 
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2" 
                    style={{ 
                        width: '100px', 
                        height: '4px', 
                        backgroundColor: STOCKIA_PRIMARY_LINE, 
                        borderRadius: '4px 4px 0 0', 
                    }}
                ></div>
            )}
        </NavLink>
    );
};

export function TopBar() {
    return (
        <header className="flex flex-col w-full sticky top-0 z-10 bg-white">
            
            {/* SECCIÓN PRINCIPAL (LOGO Y NOTIFICACIONES) */}
            <div 
                className="flex items-center justify-between px-6 py-2 border-b border-gray-100"
                style={{ height: '64px' }}
            >
                {/* 🎯 SOLUCIÓN: Usamos <img> y la URL de datos como src */}
                <div style={{ height: '30px', display: 'flex', alignItems: 'center' }}>
                    <img 
                        src={StockiaLogoUrl} 
                        alt="Stockia Logo" 
                        style={{ height: '100%', width: 'auto' }} 
                    />
                </div>
                
                {/* 🔔 BOTÓN DE NOTIFICACIONES (Derecha) */}
                <button 
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '8px', 
                        width: '143px',
                        minHeight: '36px',
                        padding: '7.5px 16px', 
                        borderRadius: '8px', 
                        border: `1px solid ${BUTTON_BORDER_COLOR}`,
                        backgroundColor: BUTTON_BACKGROUND,
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.10), 0 1px 2px -1px rgba(0, 0, 0, 0.10)',
                        color: BUTTON_TEXT_COLOR, 
                        fontFamily: '"Roboto Flex"',
                        fontSize: '14px', 
                        fontWeight: '500',
                        lineHeight: 'normal',
                        cursor: 'pointer',
                    }}
                >
                    <NotificationIconSVG />
                    Notificaciones
                </button>
            </div>

            {/* BARRA DE NAVEGACIÓN (Opciones) */}
            <div 
                className="flex items-center" 
                style={{ 
                    width: '100%', 
                    height: '59px',
                    paddingLeft: '248px', 
                }}
            >
                {/* CUADRO DE 601px */}
                <nav 
                    className="flex items-center h-full rounded-lg" 
                    style={{ 
                        width: '601px', 
                        height: '59px', 
                        backgroundColor: STOCKIA_NEUTRAL_50, 
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        display: 'flex', 
                        justifyContent: 'center', 
                        gap: '40px', 
                        paddingLeft: '66px', 
                        paddingRight: '66px', 
                    }}
                >
                    {MODULE_TABS.map((tab) => (
                        <TabItem 
                            key={tab.to}
                            label={tab.label}
                            to={tab.to} 
                        />
                    ))}
                </nav>
            </div>
        </header>
    );
}

// -------------------------------------------------------------
// Componente ContentHeaderContainer (sin cambios)
// -------------------------------------------------------------

export function ContentHeaderContainer({ children }) {
    return (
        <div 
            style={{
                display: 'inline-flex',
                height: '84px',
                padding: '24px 48px 24px 0', 
                backgroundColor: '#FFF',
                borderRadius: '5px',
                
                borderTop: `1px solid ${BORDER_COLOR}`,
                borderRight: 'none',
                borderBottom: 'none',
                borderLeft: 'none',
            }}
            className="items-center"
        >
            {children}
        </div>
    );
}