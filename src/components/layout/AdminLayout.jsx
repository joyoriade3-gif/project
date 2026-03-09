import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-950 flex">
    
      <AdminSidebar />
      
      
      <main className="flex-1 md:ml-64 w-full min-h-screen bg-slate-950 text-white">
        <Outlet />
      </main>
    </div>
  );
}