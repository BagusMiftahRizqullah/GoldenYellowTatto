"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
  ChevronDown,
  UserCircle,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";

const navItems = [
  { href: "/adminGoldenYellowTattoo", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/adminGoldenYellowTattoo/bookings", icon: CalendarCheck, label: "Bookings" },
  { href: "/adminGoldenYellowTattoo/blogs", icon: FileText, label: "Blogs" },
  { href: "/adminGoldenYellowTattoo/users", icon: Users, label: "Users" },
  { href: "/adminGoldenYellowTattoo/settings", icon: Settings, label: "Settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const activeNav = navItems.find((item) => item.href === pathname);

  useEffect(() => {
    setUser({ name: "Admin", role: "superadmin" });
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (showUserMenu) setShowUserMenu(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [showUserMenu]);

  // Tutup mobile sidebar saat navigasi
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/adminGoldenYellowTattoo/login");
  };

  if (pathname === "/adminGoldenYellowTattoo/login") {
    return <>{children}</>;
  }

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex items-center h-[64px] px-4 border-b border-[#C4BCB3]/20 shrink-0">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <Image src="/icon.webp" alt="GYT" width={72} height={32} className="object-contain shrink-0" />
          </div>
        ) : (
          <Image src="/icon.webp" alt="GYT" width={42} height={32} className="object-contain mx-auto shrink-0" />
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? "bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37] font-extrabold"
                  : "text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#C4BCB3]/10 border-l-2 border-transparent"
              }`}
            >
              <item.icon size={20} className="shrink-0" />
              {!collapsed && (
                <span className="text-[11px] font-bold tracking-[0.1em] uppercase">
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );

  return (
    <div className="flex h-screen bg-[#f5f3f0] relative">
      {/* ============ MOBILE OVERLAY ============ */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ============ SIDEBAR — DESKTOP (fixed) ============ */}
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-full bg-white border-r border-[#C4BCB3]/30 transition-all duration-300 z-50 flex-col ${
          collapsed ? "w-[72px]" : "w-[220px]"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* ============ SIDEBAR — MOBILE/TABLET (slide-in drawer) ============ */}
      <aside
        className={`lg:hidden fixed left-0 top-0 h-full bg-white border-r border-[#C4BCB3]/30 transition-transform duration-300 z-50 flex flex-col w-[260px] shadow-xl ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex items-center justify-between h-[64px] px-4 border-b border-[#C4BCB3]/20 shrink-0">
          <Image src="/icon.webp" alt="GYT" width={72} height={32} className="object-contain shrink-0" />
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? "bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37] font-extrabold"
                    : "text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#C4BCB3]/10 border-l-2 border-transparent"
                }`}
              >
                <item.icon size={20} className="shrink-0" />
                <span className="text-[11px] font-bold tracking-[0.1em] uppercase">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* ============ DESKTOP TOGGLE BUTTON ============ */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex fixed top-4 z-[60] w-6 h-6 rounded-full bg-white border border-[#C4BCB3]/40 shadow-md items-center justify-center text-[#1A1A1A]/50 hover:text-[#D4AF37] hover:border-[#D4AF37]/60 transition-all duration-300 cursor-pointer"
        style={{
          left: collapsed ? "60px" : "208px",
        }}
        title={collapsed ? "Open sidebar" : "Close sidebar"}
      >
        {collapsed ? (
          <ChevronRight size={12} strokeWidth={2.5} />
        ) : (
          <ChevronLeft size={12} strokeWidth={2.5} />
        )}
      </button>

      {/* ============ MAIN AREA ============ */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 lg:ml-[220px] ${
          collapsed ? "lg:ml-[72px]" : ""
        }`}
      >
        {/* ============ TOP HEADER ============ */}
        <header className="h-[64px] bg-white border-b border-[#C4BCB3]/20 flex items-center justify-between px-4 md:px-6 shrink-0 shadow-sm sticky top-0 z-30">
          {/* Left: Hamburger + Page title */}
          <div className="flex items-center gap-3">
            {/* Hamburger untuk mobile/tablet */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] transition-all"
            >
              <Menu size={20} />
            </button>

            <div>
              <h2 className="text-sm font-bold text-[#1A1A1A] tracking-[0.05em]">
                {activeNav?.label || "Dashboard"}
              </h2>
              <p className="text-[10px] text-[#1A1A1A]/40 tracking-wider mt-0.5 hidden sm:block">
                Admin / {activeNav?.label || "Dashboard"}
              </p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Notification bell */}
            <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] transition-all">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-red-500" />
            </button>

            {/* User dropdown */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowUserMenu(!showUserMenu);
                }}
                className="flex items-center gap-1.5 md:gap-2.5 px-2 py-1.5 rounded-lg hover:bg-[#f5f3f0] transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                  <UserCircle size={18} className="text-[#D4AF37]" />
                </div>
                <div className="text-left hidden md:block">
                  <p className="text-[11px] font-semibold text-[#1A1A1A] leading-none">
                    {user?.name || "Admin"}
                  </p>
                  <p className="text-[10px] text-[#1A1A1A]/40 capitalize leading-none mt-0.5">
                    {user?.role || "superadmin"}
                  </p>
                </div>
                <ChevronDown size={14} className="text-[#1A1A1A]/30 hidden md:block" />
              </button>

              {/* Dropdown menu */}
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-[#C4BCB3]/20 shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2 border-b border-[#C4BCB3]/10 md:hidden">
                    <p className="text-[11px] font-semibold text-[#1A1A1A]">
                      {user?.name || "Admin"}
                    </p>
                    <p className="text-[10px] text-[#1A1A1A]/40 capitalize">
                      {user?.role || "superadmin"}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-[11px] text-[#1A1A1A]/60 hover:text-red-500 hover:bg-red-50 transition-all font-medium"
                  >
                    <LogOut size={14} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* ============ PAGE CONTENT ============ */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}