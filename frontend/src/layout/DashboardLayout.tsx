
import { useState } from "react";
import { Outlet } from "react-router-dom";

import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSidebarToggle = () => {
    setCollapsed((previous) => !previous);
  };

  const handleMobileOpen = () => {
    setMobileOpen(true);
  };

  const handleMobileClose = () => {
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Sidebar */}
      <AppSidebar
        collapsed={collapsed}
        onToggle={handleSidebarToggle}
        mobileOpen={mobileOpen}
        onMobileClose={handleMobileClose}
      />

      {/* Main Content */}
      <div
        className={`min-h-screen min-w-0 transition-[margin] duration-300 ml-0 md:ml-20 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        {/* Header */}
        <AppHeader onMenuClick={handleMobileOpen} />

        {/* Page Content */}
        <main className="min-h-[calc(100vh-4rem)] min-w-0 bg-background p-3 sm:p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
