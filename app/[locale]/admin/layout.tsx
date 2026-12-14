import React from "react";
import { getLocale } from "next-intl/server";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

interface AdminLayoutProps {
  children: React.ReactNode;
}

async function AdminLayout({ children }: AdminLayoutProps) {
  const locale = await getLocale();
  const direction = locale === "fa" ? "rtl" : "ltr";

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="admin-theme flex min-h-svh w-full" dir={direction}>
        <AdminSidebar />

        <SidebarInset className="min-w-0 flex-1">
          <AdminHeader />

          <main className="min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

export default AdminLayout;
