import { Outlet } from 'react-router';
import { Navbar } from '@/shared/components/navigation/Navbar.jsx';
import SideMenu from "@/shared/components/navigation/SideMenu.jsx";
import { TopBar } from '@/shared/components/layout/TopBar.jsx';

export const ProtectedLayout = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-50"> 
      
      
      <TopBar />
      
      
      <div className="flex flex-1 overflow-hidden">
        
        
        <SideMenu />
        
        
        <main className="flex-1 overflow-y-auto bg-white">
          <Outlet />
        </main>
        
      </div>
    </div>
  );
};
