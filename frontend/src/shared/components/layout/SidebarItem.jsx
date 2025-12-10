import React from 'react';
import { Link } from 'react-router-dom';


const STOCKIA_PRIMARY_600 = '#4360B6';

export function SidebarItem({ link, isActive }) {

    const linkClasses = isActive
        ? "text-white shadow-md rounded-lg" 
        : "text-gray-800 hover:bg-gray-100 rounded-lg"; 

    const activeStyle = isActive 
        ? { 
              backgroundColor: STOCKIA_PRIMARY_600, 
          } 
        : {};

    const iconColor = isActive ? "text-white" : "text-gray-500"; 

    return (
        <Link 
            to={link.path} 
            className={`
                flex items-center px-3 py-0.5 transition-colors duration-150 ease-in-out
                
                font-medium text-xs font-['Roboto_Flex']
                
                ${linkClasses}
            `}
            style={activeStyle}
        >
            <link.icon className={`w-4 h-4 mr-2 ${iconColor}`} />
           
            {link.label}
        </Link>
    );
}
