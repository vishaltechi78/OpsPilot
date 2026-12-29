
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import {
  LayoutDashboard,
  Ticket,
  Users,
  Building2,
  BookOpen,
  BarChart3,
  Settings,
  LifeBuoy,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { useAppSelector } from "@/hooks/redux";

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navigation = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    ],
  },
  {
    title: 'WORKSPACE',
    items: [
      { label: 'Tickets', path: '/tickets', icon: Ticket },
      { label: 'Customers', path: '/customers', icon: Users },
      { label: 'Organizations', path: '/organizations', icon: Building2 },
      { label: 'Team Members', path: '/team', icon: Users },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { label: 'Reports & Analytics', path: '/reports', icon: BarChart3 },
      { label: 'Knowledge Base', path: '/knowledge-base', icon: BookOpen },
    ],
  },
];

function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const [workspace, setWorkspace] = useState("My Workspace");

  const user = useAppSelector((state) => state.auth.user);

  const fullName = user
    ? `${user.firstName} ${user.lastName}`
    : "User";

  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : "U";

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-sidebar-border ${
            collapsed
              ? 'justify-center gap-1 px-2'
              : 'justify-between px-5'
          }`}
        >
          <div className="flex min-w-0 items-center gap-3 overflow-hidden">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Sparkles size={20} />
            </div>

            {!collapsed && (
              <span className="whitespace-nowrap text-xl font-bold tracking-tight text-sidebar-foreground">
                OpsPilot
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onToggle}
            className={`shrink-0 rounded-lg text-sidebar-foreground/70 transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
              collapsed ? 'p-1' : 'p-1.5'
            }`}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>
      </div>

      {/* Workspace Selector */}
      <div className="border-b border-sidebar-border p-4">
        {!collapsed ? (
          <div className="space-y-2">
            <p className="px-1 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
              Workspace
            </p>

              <Select
                value={workspace}
                onValueChange={(value) => {
                  if (value !== null) {
                    setWorkspace(value);
                  }
                }}
              >
              <SelectTrigger className="w-full border-sidebar-border bg-background text-sm font-medium shadow-sm hover:bg-sidebar-accent">
                <SelectValue placeholder="Select workspace" />
              </SelectTrigger>

              <SelectContent align="start">
                <SelectItem value="My Workspace">
                  My Workspace
                </SelectItem>

                <SelectItem value="Demo Workspace">
                  Demo Workspace
                </SelectItem>

              </SelectContent>
            </Select>
          </div>
        ) : (
          <div className="flex justify-center">
            <div
              className="flex size-10 items-center justify-center rounded-lg bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
              title={workspace}
            >
              {workspace.charAt(0)}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {navigation.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-sidebar-foreground/50">
                {section.title}
              </p>
            )}

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/30'
                          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                      } ${collapsed ? 'justify-center' : ''}`
                    }
                  >
                    <Icon size={19} className="shrink-0" />

                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="space-y-2 border-t border-sidebar-border p-3">
        <NavLink
          to="/settings"
          title={collapsed ? 'Settings' : undefined}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            } ${collapsed ? 'justify-center' : ''}`
          }
        >
          <Settings size={19} />
          {!collapsed && <span>Settings</span>}
        </NavLink>

        <a
          href="mailto:support@opspilot.example"
          title={collapsed ? 'Help & Support' : undefined}
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <LifeBuoy size={19} />
          {!collapsed && <span>Help & Support</span>}
        </a>

        {/* User Profile */}
        <div className="flex items-center gap-3 border-t border-sidebar-border px-2 pt-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-sm font-semibold text-blue-600 dark:text-blue-300">
            {initials}
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-sidebar-foreground">
                {fullName}
              </p>

              <p className="truncate text-xs text-sidebar-foreground/50">
                {user?.email}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default AppSidebar;
