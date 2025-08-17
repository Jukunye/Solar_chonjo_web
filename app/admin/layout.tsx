'use client';

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Menu,
  Moon,
  Sun,
  Bell,
  User,
  Settings,
  LogOut,
  CalendarIcon,
  Package,
  BarChart,
  Users,
  AlertTriangle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Home,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, setTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();

  // Handle window resizing to toggle sidebar for mobile views
  useEffect(() => {
    const handleResize = () => {
      const mobileView = window.innerWidth < 768;
      setIsSidebarOpen(!mobileView);
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Toggles the sidebar open/closed state
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const navItems = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: <Home className="h-4 w-4" />,
    },
    {
      name: 'Schedule',
      href: '/admin/schedule',
      icon: <CalendarIcon className="h-4 w-4" />,
    },
    {
      name: 'Inventory',
      href: '/admin/inventory',
      icon: <Package className="h-4 w-4" />,
    },
    {
      name: 'Reports',
      href: '/admin/reports',
      icon: <BarChart className="h-4 w-4" />,
    },
    {
      name: 'Users',
      href: '/admin/users',
      icon: <Users className="h-4 w-4" />,
    },
  ];

  const userNavItems = [
    {
      name: 'Profile',
      href: '/admin/profile',
      icon: <User className="h-4 w-4" />,
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: <Settings className="h-4 w-4" />,
    },
  ];

  // Desktop Sidebar component
  const DesktopSidebar = () => (
    <aside
      className={`
    fixed inset-y-0 left-0 z-50 hidden h-full flex-col border-r bg-background
    transition-all duration-300 ease-in-out
    ${isSidebarOpen ? 'w-64' : 'w-20'}
    md:flex
  `}
    >
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center justify-between px-4 lg:h-[60px] lg:px-6">
          {isSidebarOpen ? (
            <Link
              href="/admin"
              className="flex items-center gap-2 font-semibold"
            >
              <span className="text-lg">Solar Admin</span>
            </Link>
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">SA</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="rounded-full"
          >
            {isSidebarOpen ? (
              <ChevronLeft size={20} />
            ) : (
              <ChevronRight size={20} />
            )}
          </Button>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-3 transition-all hover:bg-muted',
                  !isSidebarOpen ? 'justify-center' : '',
                  pathname === item.href
                    ? 'bg-muted text-primary'
                    : 'text-muted-foreground hover:text-primary'
                )}
              >
                {item.icon}
                <span
                  className={cn(
                    'transition-all duration-300',
                    isSidebarOpen ? 'opacity-100' : 'opacity-0 absolute -z-10'
                  )}
                >
                  {item.name}
                </span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4 border-t pt-2">
            {userNavItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-3 transition-all hover:bg-muted',
                  !isSidebarOpen ? 'justify-center' : '',
                  pathname === item.href
                    ? 'bg-muted text-primary'
                    : 'text-muted-foreground hover:text-primary'
                )}
              >
                {item.icon}
                <span
                  className={cn(
                    'transition-all duration-300',
                    isSidebarOpen ? 'opacity-100' : 'opacity-0 absolute -z-10'
                  )}
                >
                  {item.name}
                </span>
              </Link>
            ))}
          </nav>
          <div
            className={cn(
              'flex items-center gap-2 p-4 text-sm text-muted-foreground',
              !isSidebarOpen ? 'justify-center' : ''
            )}
          >
            <span
              className={cn(
                'transition-all duration-300',
                isSidebarOpen ? 'opacity-100' : 'opacity-0 absolute -z-10'
              )}
            >
              © {new Date().getFullYear()} SolarTech
            </span>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="relative min-h-screen">
      <DesktopSidebar />

      <div
        className={cn(
          'grid min-h-screen w-full transition-all duration-300',
          isSidebarOpen ? 'md:pl-64' : 'md:pl-20'
        )}
      >
        {/* Mobile Header and Main Content */}
        <div className="flex flex-col">
          <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="shrink-0 md:hidden"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetTitle hidden>Navigation menu</SheetTitle>
              <SheetContent
                side="left"
                className="flex flex-col w-[280px] sm:w-[300px]"
              >
                <nav className="grid gap-1 text-lg font-medium mt-6">
                  <Link
                    href="/admin"
                    className="flex items-center gap-3 text-lg font-semibold mb-6 px-4"
                  >
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent">
                      Solar Admin
                    </span>
                  </Link>
                  <div className="h-[1px] bg-border w-full mb-4" />
                  {[...navItems, ...userNavItems].map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-4 py-3 transition-all hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        pathname === item.href
                          ? 'bg-accent font-medium text-accent-foreground'
                          : 'text-muted-foreground'
                      )}
                    >
                      <span className="flex items-center justify-center w-6 h-6">
                        {item.icon}
                      </span>
                      {item.name}
                      {pathname === item.href && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                      )}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto p-4">
                  <div className="h-[1px] bg-border w-full mb-4" />
                  {/* You can add a user menu or other footer items here */}
                </div>
              </SheetContent>
            </Sheet>

            <div className="w-full flex-1">
              <h1 className="font-semibold text-lg">
                {navItems.find((item) => item.href === pathname)?.name ||
                  userNavItems.find((item) => item.href === pathname)?.name ||
                  'Dashboard'}
              </h1>
            </div>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full relative"
                >
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center">
                    3
                  </Badge>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex justify-between items-center">
                    <span>Notifications</span>
                    <Button variant="ghost" size="sm">
                      Mark all as read
                    </Button>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="space-y-1 max-h-60 overflow-y-auto">
                  <DropdownMenuItem className="flex items-start gap-3 p-3 hover:bg-muted/50">
                    <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                      <CalendarIcon className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                    </div>
                    <div>
                      <p className="font-medium">New job assigned</p>
                      <p className="text-sm text-muted-foreground">
                        Installation at Smith Residence
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        10 minutes ago
                      </p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-start gap-3 p-3 hover:bg-muted/50">
                    <div className="bg-yellow-100 dark:bg-yellow-900 p-2 rounded-full">
                      <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-300" />
                    </div>
                    <div>
                      <p className="font-medium">Low inventory</p>
                      <p className="text-sm text-muted-foreground">
                        Solar panels below threshold
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        1 hour ago
                      </p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-start gap-3 p-3 hover:bg-muted/50">
                    <div className="bg-green-100 dark:bg-green-900 p-2 rounded-full">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-300" />
                    </div>
                    <div>
                      <p className="font-medium">Job completed</p>
                      <p className="text-sm text-muted-foreground">
                        Davis system repair
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        2 hours ago
                      </p>
                    </div>
                  </DropdownMenuItem>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="justify-center">
                  View all notifications
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src="https://github.com/shadcn.png"
                      alt="User"
                    />
                    <AvatarFallback>MA</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      Manager Admin
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      manager@solartech.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {userNavItems.map((item) => (
                  <DropdownMenuItem key={item.name} asChild>
                    <Link href={item.href} className="w-full">
                      {item.icon}
                      <span className="ml-2">{item.name}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-500 focus:text-red-500">
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-muted/40">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
