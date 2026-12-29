
import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import AppSidebar from './AppSidebar';
import AppHeader from './AppHeader';

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);

  const handleSidebarToggle = () => {
    setCollapsed((previous) => !previous);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">

      <AppSidebar
        collapsed={collapsed}
        onToggle={handleSidebarToggle}
      />

      <div
        className={`min-h-screen transition-[margin] duration-300 ${
          collapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <AppHeader />

        <main className="min-h-[calc(100vh-4rem)] bg-background p-6">
          <Outlet />
        </main>
      </div>

    </div>
  );
}
