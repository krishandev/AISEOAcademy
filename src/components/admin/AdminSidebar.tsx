"use client";

import Link from "next/link";
import { useMemo, memo } from "react";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

import type { IconType } from "react-icons";

import {
  FiGrid,
  FiBookOpen,
  FiFileText,
  FiImage,
  FiUsers,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

interface NavigationItem {
  title: string;
  href: string;
  icon: IconType;
  group: "main" | "management";
}

interface AdminSidebarProps {
  userName?: string;
  role?: string;
}

function AdminSidebar({
  userName = "Krishan Dev",
  role = "Admin",
}: AdminSidebarProps) {
  const pathname = usePathname();

  const navigationItems = useMemo<NavigationItem[]>(
    () => [
      {
        title: "Dashboard",
        href: "/admin/dashboard",
        icon: FiGrid,
        group: "main",
      },
      {
        title: "Courses",
        href: "/admin/courses",
        icon: FiBookOpen,
        group: "main",
      },
      {
        title: "Topics",
        href: "/admin/topics",
        icon: FiFileText,
        group: "main",
      },
      {
        title: "Media",
        href: "/admin/media",
        icon: FiImage,
        group: "management",
      },
      {
        title: "Users",
        href: "/admin/users",
        icon: FiUsers,
        group: "management",
      },
      {
        title: "Settings",
        href: "/admin/settings",
        icon: FiSettings,
        group: "management",
      },
    ],
    []
  );

  const mainItems = navigationItems.filter(
    (item) => item.group === "main"
  );

  const managementItems = navigationItems.filter(
    (item) => item.group === "management"
  );

  const isActive = (href: string): boolean => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside
      className="
        hidden
        lg:flex
        h-screen
        w-[280px]
        flex-col
        overflow-y-auto
        bg-white
        border-r
        border-slate-200
      "
    >
      {/* Logo Section */}
      <div className="border-b border-slate-200 px-6 py-6">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-3"
          aria-label="AI SEO Academy Admin Dashboard"
        >
          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-blue-600
              text-white
              font-bold
            "
          >
            AI
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              AI SEO Academy
            </h2>

            <p className="text-xs text-slate-500">
              Admin CMS
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Admin Navigation"
        className="flex-1 px-4 py-6"
      >
        {/* Main */}
        <div>
          <h3
            className="
              mb-3
              px-3
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-slate-400
            "
          >
            Main
          </h3>

          <div className="space-y-1">
            {mainItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    border
                    px-3
                    py-2.5
                    text-sm
                    transition-all
                    duration-200
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500

                    ${
                      active
                        ? `
                          border-blue-500
                          bg-blue-50
                          text-blue-600
                          font-medium
                        `
                        : `
                          border-transparent
                          text-slate-700
                          hover:bg-slate-100
                        `
                    }
                  `}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Management */}
        <div className="mt-8">
          <h3
            className="
              mb-3
              px-3
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-slate-400
            "
          >
            Management
          </h3>

          <div className="space-y-1">
            {managementItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    border
                    px-3
                    py-2.5
                    text-sm
                    transition-all
                    duration-200
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500

                    ${
                      active
                        ? `
                          border-blue-500
                          bg-blue-50
                          text-blue-600
                          font-medium
                        `
                        : `
                          border-transparent
                          text-slate-700
                          hover:bg-slate-100
                        `
                    }
                  `}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-slate-200 p-4">
        {/* User Card */}
        <div
          className="
            mb-3
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            p-3
          "
        >
          <p className="text-sm font-medium text-slate-900">
            {userName}
          </p>

          <p className="text-xs text-slate-500">
            {role}
          </p>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={() => signOut()}
          className="
            flex
            w-full
            items-center
            gap-3
            rounded-xl
            px-3
            py-2.5
            text-sm
            text-slate-700
            transition-all
            duration-200
            hover:bg-red-50
            hover:text-red-600
            focus:outline-none
            focus:ring-2
            focus:ring-red-500
          "
          aria-label="Logout"
        >
          <FiLogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default memo(AdminSidebar);

