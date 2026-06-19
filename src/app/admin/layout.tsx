// src/app/admin/layout.tsx

import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function AdminLayout({
  children,
}: AdminLayoutProps) {
  const { userId, sessionClaims } = await auth();

  // Not logged in
  if (!userId) {
    redirect("/sign-in");
  }

  // Role from Clerk Metadata
  const role =
    (sessionClaims?.metadata as { role?: string } | undefined)?.role ??
    (sessionClaims?.publicMetadata as { role?: string } | undefined)?.role;

  // Allow Admin and Editor only
  const allowedRoles = ["admin", "editor"];

  if (
    role &&
    !allowedRoles.includes(role.toLowerCase())
  ) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside
        className="
          fixed
          inset-y-0
          left-0
          z-40
          hidden
          w-[280px]
          overflow-y-auto
          border-r
          border-slate-200
          bg-white
          lg:block
        "
        aria-label="Admin Sidebar"
      >
        <AdminSidebar />
      </aside>

      {/* Main Content */}
      <div className="flex min-h-screen flex-col lg:pl-[280px]">
        {/* Header */}
        <header
          className="
            sticky
            top-0
            z-30
            h-[72px]
            border-b
            border-slate-200
            bg-white/90
            backdrop-blur
          "
        >
          <AdminHeader />
        </header>

        {/* Page Content */}
        <main
          role="main"
          className="
            flex-1
            p-6
            md:p-8
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
}