import { useState, useEffect, ReactNode } from "react";
import { useLocation, Link } from "wouter";
import {
  LayoutDashboard,
  ArrowLeftRight,
  CreditCard,
  Send,
  Settings,
  Bell,
  Search,
  MoreVertical,
  LogOut,
  User,
  Menu,
  X,
} from "lucide-react";
import { useUser } from "@/context/UserContext";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Transactions", icon: ArrowLeftRight, path: "/dashboard/transactions" },
  { label: "My Cards", icon: CreditCard, path: "/dashboard/cards" },
  { label: "Payments", icon: Send, path: "/dashboard/payments" },
  { label: "Notifications", icon: Bell, path: "/dashboard/notifications" },
];

interface DashboardLayoutProps {
  children: ReactNode;
  searchPlaceholder?: string;
}

export default function DashboardLayout({ children, searchPlaceholder = "Search cards, merchants..." }: DashboardLayoutProps) {
  const [location, navigate] = useLocation();
  const { user, logout } = useUser();
  const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  // Close sidebar when route changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() || user.username : "Godgift Aroh";
  const initials = displayName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2);

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 py-6">
        <div className="w-7 h-7 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-white font-black text-sm">S</span>
        </div>
        <span className={`font-bold text-lg tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}>SageVault</span>
      </div>

      {/* Main menu */}
      <div className="px-3 mb-2">
        <p className={`text-[10px] font-semibold uppercase tracking-widest px-2 mb-2 ${isDark ? "text-gray-500" : "text-gray-400"}`}>Main Menu</p>
        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const active = location === item.path || (item.path !== "/dashboard" && location.startsWith(item.path));
            return (
              <Link key={item.path} href={item.path}>
                <div
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 ${
                    active
                      ? "bg-[#3328bf] text-white"
                      : isDark
                      ? "text-gray-400 hover:text-white hover:bg-[#ffffff08]"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex-1" />

      {/* Preferences */}
      <div className="px-3 pb-4">
        <p className={`text-[10px] font-semibold uppercase tracking-widest px-2 mb-2 ${isDark ? "text-gray-500" : "text-gray-400"}`}>Preferences</p>
        <Link href="/dashboard/settings">
          <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 ${
            location === "/dashboard/settings"
              ? "bg-[#3328bf] text-white"
              : isDark
              ? "text-gray-400 hover:text-white hover:bg-[#ffffff08]"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          }`} data-testid="nav-settings">
            <Settings className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm font-medium">Settings</span>
          </div>
        </Link>

        {/* Dark mode toggle */}
        <div className={`flex items-center justify-between px-3 py-2.5 rounded-lg mt-0.5 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          <span className="text-sm font-medium">Dark Mode</span>
          <button
            onClick={() => setIsDark((p) => !p)}
            className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${isDark ? "bg-[#3328bf]" : "bg-gray-300"}`}
            data-testid="toggle-dark-mode"
            aria-label="Toggle dark mode"
          >
            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${isDark ? "left-5" : "left-0.5"}`} />
          </button>
        </div>

        {/* User profile */}
        <div className={`flex items-center gap-2 px-2 py-2 mt-1 rounded-lg border-t pt-3 relative ${isDark ? "border-[#ffffff10]" : "border-gray-100"}`}>
          <div className="w-8 h-8 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-xs font-semibold truncate ${isDark ? "text-white" : "text-gray-900"}`}>{displayName}</p>
            <p className={`text-[10px] truncate ${isDark ? "text-gray-500" : "text-gray-400"}`}>Premium Account</p>
          </div>
          <button
            onClick={() => setShowUserMenu((p) => !p)}
            className={`w-5 h-5 flex items-center justify-center rounded hover:bg-gray-200 dark:hover:bg-[#ffffff10] transition-colors flex-shrink-0 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            data-testid="button-user-menu"
          >
            <MoreVertical className="w-3.5 h-3.5" />
          </button>

          {showUserMenu && (
            <div className={`absolute bottom-14 left-0 right-0 rounded-xl shadow-xl border py-1 z-50 ${isDark ? "bg-[#1a1a2e] border-[#ffffff15]" : "bg-white border-gray-200"}`}>
              <Link href="/dashboard/profile">
                <div className={`flex items-center gap-2 px-3 py-2 text-sm cursor-pointer ${isDark ? "text-gray-300 hover:bg-[#ffffff08]" : "text-gray-700 hover:bg-gray-50"}`} onClick={() => setShowUserMenu(false)}>
                  <User className="w-3.5 h-3.5" /> Profile
                </div>
              </Link>
              <button onClick={handleLogout} className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 ${isDark ? "hover:bg-[#ffffff08]" : "hover:bg-gray-50"}`} data-testid="button-logout">
                <LogOut className="w-3.5 h-3.5" /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-300 ${isDark ? "bg-[#0d0d1a] text-white" : "bg-[#f9f9fb] text-gray-900"}`}>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — always visible on md+, drawer on mobile */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50
        w-[220px] md:w-[185px] flex-shrink-0 flex flex-col border-r
        transition-all duration-300
        ${isDark ? "bg-[#0d0d1a] border-[#ffffff10]" : "bg-white border-gray-200"}
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        {/* Mobile close button */}
        <button
          className="absolute top-4 right-4 md:hidden p-1 rounded-lg text-gray-400 hover:text-gray-600"
          onClick={() => setSidebarOpen(false)}
        >
          <X className="w-5 h-5" />
        </button>
        <SidebarContent />
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header */}
        <header className={`flex items-center gap-3 px-4 md:px-6 py-3.5 border-b flex-shrink-0 transition-colors duration-300 ${isDark ? "bg-[#0d0d1a] border-[#ffffff10]" : "bg-white border-gray-200"}`}>
          {/* Hamburger — mobile only */}
          <button
            className={`md:hidden w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${isDark ? "text-gray-400 hover:text-white hover:bg-[#ffffff10]" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`}
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search bar — hide on very small screens */}
          <div className={`hidden sm:flex items-center gap-2 flex-1 max-w-xs px-3 py-2 rounded-lg border transition-colors duration-300 ${isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-gray-50 border-gray-200"}`}>
            <Search className={`w-4 h-4 flex-shrink-0 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-400 ${isDark ? "text-white" : "text-gray-900"}`}
              data-testid="input-search"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-3 ml-auto">
            <Link href="/dashboard/notifications">
              <button className={`relative w-9 h-9 flex items-center justify-center rounded-full border transition-colors duration-200 ${isDark ? "border-[#ffffff15] text-gray-400 hover:text-white" : "border-gray-200 text-gray-500 hover:text-gray-900"}`} data-testid="button-notifications">
                <Bell className="w-4 h-4" />
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#0d0d1a]" />
              </button>
            </Link>
            <Link href="/dashboard/profile">
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {initials}
                </div>
                <div className="hidden sm:block">
                  <p className={`text-sm font-semibold leading-tight ${isDark ? "text-white" : "text-gray-900"}`}>{displayName}</p>
                  <p className={`text-xs leading-tight ${isDark ? "text-gray-400" : "text-gray-500"}`}>Premium Member</p>
                </div>
              </div>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
          {children}
        </main>

        {/* Mobile bottom navigation */}
        <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t px-2 py-2 transition-colors duration-300 ${isDark ? "bg-[#0d0d1a] border-[#ffffff10]" : "bg-white border-gray-200"}`}>
          {navItems.map((item) => {
            const active = location === item.path || (item.path !== "/dashboard" && location.startsWith(item.path));
            return (
              <Link key={item.path} href={item.path}>
                <div className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  active
                    ? "text-[#3328bf]"
                    : isDark
                    ? "text-gray-500"
                    : "text-gray-400"
                }`}>
                  <item.icon className={`w-5 h-5 ${active ? "stroke-[2.5]" : ""}`} />
                  <span className="text-[10px] font-semibold">{item.label.split(" ")[0]}</span>
                </div>
              </Link>
            );
          })}
          <Link href="/dashboard/settings">
            <div className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              location === "/dashboard/settings"
                ? "text-[#3328bf]"
                : isDark
                ? "text-gray-500"
                : "text-gray-400"
            }`}>
              <Settings className="w-5 h-5" />
              <span className="text-[10px] font-semibold">Settings</span>
            </div>
          </Link>
        </nav>
      </div>
    </div>
  );
}
