import React from 'react';
import { Outlet } from 'react-router-dom';
import { TopBar } from './TopBar';
import { Sidebar } from './Sidebar';

export function AppLayout() {
    return (
        <div className="flex h-screen overflow-hidden">
            
            
            <Sidebar /> 

            
            <div className="flex flex-col flex-1 overflow-auto" style={{ marginLeft: '0' }}>
                
               
                <TopBar />

               
                <main className="flex-1 bg-gray-50 overflow-y-auto flex h-full"> 
                    <Outlet /> 
                </main>
            </div>
        </div>
    );
}
