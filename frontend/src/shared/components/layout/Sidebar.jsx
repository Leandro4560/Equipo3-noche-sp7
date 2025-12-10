import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
    Home, Package, ShoppingCart, Users, Truck, Tag, Brain, BarChart3, UserCog 
} from 'lucide-react';
import { SidebarItem } from './SidebarItem'; 



const STOCKIA_NEUTRAL_50 = '#F4F5F7'; 

export function Sidebar() {
    const { pathname } = useLocation();
    
    const isActive = (path) => pathname.startsWith(path) && path !== '/home';

    return (
        <div 
            className="flex flex-col w-[250px] h-screen border-r border-gray-200 shrink-0" 
            style={{ 
                backgroundColor: STOCKIA_NEUTRAL_50, 
            }}
        >
            
           
            <div 
               
                className="flex items-center px-4 py-1 h-10 border-b border-gray-200 bg-white" 
            >
                <img 
                    src="/stockia_logo.svg" 
                    alt="stockia" 
                    className="h-6" 
                />
            </div>
            
            
            <nav 
                
                className="flex-1 px-4 pt-0 pb-2 space-y-1 overflow-y-auto **-mt-1**" 
            >
           
                {SIDEBAR_LINKS.map((link) => (
                    <SidebarItem 
                        key={link.path}
                        link={link}
                        isActive={link.path === '/home' ? pathname === '/' || pathname === '/home' : isActive(link.path)}
                    />
                ))}
            </nav>

           
            <div className="px-4 py-4 border-t border-gray-200 space-y-1">
                <h3 className="text-sm font-medium text-gray-500 mb-2 px-3 font-['Roboto_Flex']">
                    Administrador
                </h3>
               
                {SECONDARY_LINKS.map((link) => (
                    <SidebarItem 
                        key={link.path}
                        link={link}
                        isActive={isActive(link.path)}
                    />
                ))}
            </div>
        </div>
    );
}
