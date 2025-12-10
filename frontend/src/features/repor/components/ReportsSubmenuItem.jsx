import React from 'react';
import { NavLink } from 'react-router-dom';

const ReportsSubmenuItem = ({ to, label, description }) => {
    
    const baseClasses = "flex flex-col px-3 py-1 rounded-md transition duration-150 ease-in-out cursor-pointer relative";

    
    const activeClasses = "bg-gray-100 border-l-4 border-l-[#436086] font-semibold"; 

    const inactiveClasses = "text-gray-700 hover:bg-gray-50 border-l-4 border-l-transparent"; 

    return (
        <NavLink 
            to={to} 
            className={({ isActive }) => 
                `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
            }
        >
            <span className={`text-sm leading-tight ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>
               
                {label}
            </span>
            
            <span className={`text-xs leading-none mt-0 ${isActive ? 'text-gray-600' : 'text-gray-500'}`}>
                
                {description}
            </span>
        </NavLink>
    );
};

export default ReportsSubmenuItem;
