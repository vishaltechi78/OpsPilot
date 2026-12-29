
import {
  Search,
  Bell,
  ChevronDown,
  Sun,
  Moon,
  Monitor,
  UserRound,
  Settings,
  LifeBuoy,
  LogOut,
} from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { useTheme } from '@/providers/ThemeProvider';

export default function AppHeader() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background px-6 text-foreground">

      {/* Search */}
      <div className="relative w-80">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />

        <input
          type="text"
          placeholder="Search tickets, users..."
          className="h-10 w-full rounded-lg border border-input bg-muted/50 pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        {/* Theme Selector */}
        <div className="flex items-center gap-2">
          {theme === 'light' && (
            <Sun size={17} className="text-muted-foreground" />
          )}

          {theme === 'dark' && (
            <Moon size={17} className="text-muted-foreground" />
          )}

          {theme === 'system' && (
            <Monitor size={17} className="text-muted-foreground" />
          )}

          <Select
            value={theme}
            onValueChange={(value) =>
              setTheme(value as 'light' | 'dark' | 'system')
            }
          >
            <SelectTrigger className="w-31.25 border-border bg-card shadow-sm hover:bg-accent">
              <SelectValue placeholder="Appearance" />
            </SelectTrigger>

            <SelectContent align="end">
              <SelectItem value="light">
                <span className="flex items-center gap-2">
                  <Sun size={15} />
                  Light
                </span>
              </SelectItem>

              <SelectItem value="dark">
                <span className="flex items-center gap-2">
                  <Moon size={15} />
                  Dark
                </span>
              </SelectItem>

              <SelectItem value="system">
                <span className="flex items-center gap-2">
                  <Monitor size={15} />
                  System
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
        >
          <Bell size={21} />

          <span className="absolute right-2 top-2 size-2 rounded-full bg-red-500 ring-2 ring-background" />
        </button>

        {/* User Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className="flex items-center gap-3 border-l border-border pl-4 outline-none transition hover:opacity-80"
          >
            <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              VG
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-foreground">
                Vishal Gautam
              </p>

              <p className="text-xs text-muted-foreground">
                Administrator
              </p>
            </div>

            <ChevronDown size={16} className="text-muted-foreground" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">

            {/* User Information */}
            <DropdownMenuGroup>
              <DropdownMenuLabel>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold">
                    Vishal Gautam
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    Administrator
                  </span>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            {/* Account Options */}
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <UserRound size={16} />
                <span>My Profile</span>
              </DropdownMenuItem>

              <DropdownMenuItem>
                <Settings size={16} />
                <span>Account Settings</span>
              </DropdownMenuItem>

              <DropdownMenuItem>
                <LifeBuoy size={16} />
                <span>Help & Support</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            {/* Logout */}
            <DropdownMenuGroup>
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                <LogOut size={16} />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

          </DropdownMenuContent>
        </DropdownMenu>

      </div>
    </header>
  );
}
