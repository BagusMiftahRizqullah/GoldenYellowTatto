"use client";

import { useState, useEffect, useCallback } from "react";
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
  Palette,
  Image as ImageIcon,
  Tags,
  ClipboardList,
  Paintbrush,
} from "lucide-react";
import Image from "next/image";
import { toProxyUrl } from "@/lib/media-utils";

interface NavItem {
  href?: string;
  icon: React.ElementType;
  label: string;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { href: "/adminGoldenYellowTattoo", icon: LayoutDashboard, label: "Dashboard" },
  {
    icon: CalendarCheck,
    label: "Bookings",
    children: [
      { href: "/adminGoldenYellowTattoo/bookings", icon: CalendarCheck, label: "Bookings" },
      { href: "/adminGoldenYellowTattoo/booking-form", icon: ClipboardList, label: "Booking Settings" },
    ],
  },
  {
    icon: ImageIcon,
    label: "Portofolio",
    children: [
      { href: "/adminGoldenYellowTattoo/portfolios", icon: ImageIcon, label: "Portofolio" },
      { href: "/adminGoldenYellowTattoo/portfolio-categories", icon: Tags, label: "Kategori Portofolio" },
    ],
  },
  { href: "/adminGoldenYellowTattoo/artists", icon: Paintbrush, label: "Artists" },
  { href: "/adminGoldenYellowTattoo/blogs", icon: FileText, label: "Blogs" },
  { href: "/adminGoldenYellowTattoo/appearance", icon: Palette, label: "Appearance" },
  { href: "/adminGoldenYellowTattoo/users", icon: Users, label: "Users" },
  { href: "/adminGoldenYellowTattoo/settings", icon: Settings, label: "Settings" },
];

// Flatten for activeNav detection (breadcrumb header)
const flatNavItems = navItems.flatMap((item) =>
  item.children ? [item, ...item.children] : [item]
);

function isLinkActive(pathname: string, href?: string) {
  if (!href) return false;
  // Dashboard: exact match only
  if (href === "/adminGoldenYellowTattoo") return pathname === href;
  // Others: prefix match
  return pathname === href || pathname.startsWith(href + "/");
}

// ---------- Render navigation items (reused by desktop & mobile) ----------
function NavItems({
  pathname,
  expandedGroups,
  toggleGroup,
  collapsed,
}: {
  pathname: string;
  expandedGroups: Set<string>;
  toggleGroup: (label: string) => void;
  collapsed: boolean;
}) {
  return (
    <>
      {navItems.map((item) => {
        // ---- Group with children ----
        if (item.children) {
          const isExpanded = expandedGroups.has(item.label);
          const isGroupActive = item.children.some(
            (child) => isLinkActive(pathname, child.href)
          );

          return (
            <div key={item.label}>
              <button
                onClick={() => toggleGroup(item.label)}
                disabled={collapsed}
                title={collapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isGroupActive
                    ? "bg-[#ba8426]/10 text-[#ba8426] border-l-2 border-[#ba8426] font-extrabold"
                    : "text-[#f4efed]/70 hover:text-[#f4efed] hover:bg-[#ba8426]/5 border-l-2 border-transparent"
                }`}
              >
                <item.icon size={20} className="shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left text-[11px] font-bold tracking-[0.1em] uppercase">
                      {item.label}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`shrink-0 transition-transform duration-200 ${
                        isExpanded ? "rotate-0" : "-rotate-90"
                      }`}
                    />
                  </>
                )}
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  !collapsed && isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-3 mt-1 space-y-1 border-l border-[#ba8426]/10 pl-3">
                    {item.children.map((child) => {
                      const active = isLinkActive(pathname, child.href);
                      return (
                        <Link
                          key={child.href || child.label}
                          href={child.href || "#"}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 ${
                            active
                              ? "bg-[#ba8426]/10 text-[#ba8426] font-extrabold"
                              : "text-[#f4efed]/60 hover:text-[#f4efed] hover:bg-[#ba8426]/5"
                          }`}
                        >
                          <child.icon size={16} className="shrink-0" />
                          <span className="text-[10px] font-semibold tracking-[0.05em]">
                            {child.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        }

        // ---- Regular link ----
        const active = isLinkActive(pathname, item.href);
        return (
          <Link
            key={item.href || item.label}
            href={item.href || "#"}
            title={collapsed ? item.label : undefined}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
              active
                ? "bg-[#ba8426]/10 text-[#ba8426] border-l-2 border-[#ba8426] font-extrabold"
                : "text-[#f4efed]/70 hover:text-[#f4efed] hover:bg-[#ba8426]/5 border-l-2 border-transparent"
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
    </>
  );
}

// ====================== LAYOUT COMPONENT ======================
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(["Portofolio"]));
  const [sidebarLogo, setSidebarLogo] = useState("/icon.webp");
  const [sidebarIcon, setSidebarIcon] = useState("/icon.webp");
  const pathname = usePathname();
  const router = useRouter();

  const activeNav = flatNavItems.find((item) => isLinkActive(pathname, item.href));

  const toggleGroup = useCallback((label: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  }, []);

  // Fetch user info saat mount
  useEffect(() => {
    fetch("/api/admin/me")
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        if (data.user) {
          setUser({ name: data.user.name, role: data.user.role });
        }
      })
      .catch(() => {
        // Jika gagal (401), redirect ke login
        router.push("/adminGoldenYellowTattoo/login");
      });
  }, []);

  // Periodic check setiap 5 menit — force logout jika session expired
  useEffect(() => {
    const checkSession = async () => {
      // Cek localStorage dulu (instant check)
      const expiresAt = localStorage.getItem("admin_expires_at");
      if (expiresAt && new Date() > new Date(expiresAt)) {
        localStorage.removeItem("admin_expires_at");
        router.push("/adminGoldenYellowTattoo/login");
        return;
      }

      // Cek via API
      try {
        const res = await fetch("/api/admin/me");
        if (!res.ok) {
          localStorage.removeItem("admin_expires_at");
          router.push("/adminGoldenYellowTattoo/login");
        }
      } catch {
        // Offline — biarkan saja, tidak force logout
      }
    };

    const interval = setInterval(checkSession, 5 * 60 * 1000); // setiap 5 menit
    return () => clearInterval(interval);
  }, [router]);

  // Fetch navbar_logo & favicon from settings for sidebar branding
  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) {
          if (data.settings.navbar_logo) {
            setSidebarLogo(toProxyUrl(data.settings.navbar_logo) || "/icon.webp");
          }
          if (data.settings.favicon) {
            setSidebarIcon(toProxyUrl(data.settings.favicon) || "/icon.webp");
          } else if (data.settings.navbar_logo) {
            // fallback: use navbar_logo as icon if favicon not set
            setSidebarIcon(toProxyUrl(data.settings.navbar_logo) || "/icon.webp");
          }
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      if (showUserMenu) setShowUserMenu(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [showUserMenu]);

  // Close mobile sidebar on navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Auto-expand group that contains the active child
  useEffect(() => {
    const activeGroup = navItems.find((item) =>
      item.children?.some((child) => isLinkActive(pathname, child.href))
    );
    if (activeGroup) {
      setExpandedGroups((prev) => {
        const next = new Set(prev);
        next.add(activeGroup.label);
        return next;
      });
    }
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/adminGoldenYellowTattoo/login");
  };

  if (pathname === "/adminGoldenYellowTattoo/login") {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen bg-[#f4efed] relative">
      {/* ============ MOBILE OVERLAY ============ */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ============ SIDEBAR — DESKTOP (fixed) ============ */}
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-full bg-[#0f0b0a] border-r border-[#ba8426]/20 transition-all duration-300 z-50 flex-col ${
          collapsed ? "w-[64px]" : "w-[260px]"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center h-[64px] px-4 border-b border-[#ba8426]/20 shrink-0">
          {!collapsed ? (
            <Image
              src={sidebarLogo}
              alt="GYT"
              width={72}
              height={32}
              className="object-contain shrink-0"
              unoptimized
            />
          ) : (
            <Image
              src={sidebarIcon}
              alt="GYT"
              width={42}
              height={32}
              className="object-contain mx-auto shrink-0"
              unoptimized
            />
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <NavItems
            pathname={pathname}
            expandedGroups={expandedGroups}
            toggleGroup={toggleGroup}
            collapsed={collapsed}
          />
        </nav>
      </aside>

      {/* ============ SIDEBAR — MOBILE/TABLET (slide-in drawer) ============ */}
      <aside
        className={`lg:hidden fixed left-0 top-0 h-full bg-[#0f0b0a] border-r border-[#ba8426]/20 transition-transform duration-300 z-50 flex flex-col w-[240px] shadow-xl ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex items-center justify-between h-[64px] px-4 border-b border-[#ba8426]/20 shrink-0">
          <Image
            src={sidebarLogo}
            alt="GYT"
            width={72}
            height={32}
            className="object-contain shrink-0"
            unoptimized
          />
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-[#f4efed]/60 hover:text-[#f4efed] hover:bg-[#ba8426]/10 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <NavItems
            pathname={pathname}
            expandedGroups={expandedGroups}
            toggleGroup={toggleGroup}
            collapsed={false}
          />
        </nav>
      </aside>

      {/* ============ DESKTOP TOGGLE BUTTON ============ */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex fixed top-4 z-[60] w-6 h-6 rounded-full bg-[#ba8426] border border-[#ba8426] shadow-md items-center justify-center text-white hover:bg-[#c9952f] hover:border-[#c9952f] transition-all duration-300 cursor-pointer"
        style={{
          left: collapsed ? "52px" : "248px",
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
        className={`flex-1 flex flex-col transition-all duration-300 ${
          collapsed ? "lg:ml-[64px]" : "lg:ml-[260px]"
        } ml-0`}
      >
        {/* ============ TOP HEADER ============ */}
        <header className="h-[64px] bg-white border-b border-[#ba8426]/20 flex items-center justify-between px-4 md:px-6 shrink-0 shadow-sm sticky top-0 z-30">
          {/* Left: Hamburger + Page title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-[#0f0b0a]/60 hover:text-[#0f0b0a] hover:bg-[#ba8426]/10 transition-all"
            >
              <Menu size={20} />
            </button>

            <div>
              <h2 className="text-sm font-bold text-[#0f0b0a] tracking-[0.05em]">
                {activeNav?.label || "Dashboard"}
              </h2>
              <p className="text-[10px] text-[#0f0b0a]/40 tracking-wider mt-0.5 hidden sm:block">
                Admin / {activeNav?.label || "Dashboard"}
              </p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-[#0f0b0a] hover:bg-[#ba8426]/10 transition-all">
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
                className="flex items-center gap-1.5 md:gap-2.5 px-2 py-1.5 rounded-lg hover:bg-[#ba8426]/10 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-[#ba8426]/20 flex items-center justify-center shrink-0">
                  <UserCircle size={18} className="text-[#ba8426]" />
                </div>
                <div className="text-left hidden md:block">
                  <p className="text-[11px] font-semibold text-[#0f0b0a] leading-none">
                    {user?.name || "Admin"}
                  </p>
                  <p className="text-[10px] text-[#0f0b0a]/40 capitalize leading-none mt-0.5">
                    {user?.role || "superadmin"}
                  </p>
                </div>
                <ChevronDown size={14} className="text-[#0f0b0a]/30 hidden md:block" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-[#ba8426]/20 shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2 border-b border-[#ba8426]/10 md:hidden">
                    <p className="text-[11px] font-semibold text-[#0f0b0a]">
                      {user?.name || "Admin"}
                    </p>
                    <p className="text-[10px] text-[#0f0b0a]/40 capitalize">
                      {user?.role || "superadmin"}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-[11px] text-[#0f0b0a]/60 hover:text-red-500 hover:bg-red-50 transition-all font-medium"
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