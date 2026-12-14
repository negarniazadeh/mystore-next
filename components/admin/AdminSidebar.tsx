"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import Cookies from "js-cookie";
import {
  X,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  Store,
  LogOut,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";

function SidebarNavigation() {
  const pathname = usePathname();
  const t = useTranslations("Admin.sidebar");

  const menuItems = [
    {
      title: t("dashboard"),
      href: "/admin",
      icon: LayoutDashboard,
    },
    {
      title: t("products"),
      href: "/admin/products",
      icon: Package,
    },
    {
      title: t("orders"),
      href: "/admin/orders",
      icon: ShoppingCart,
    },
    {
      title: t("users"),
      href: "/admin/users",
      icon: Users,
    },
    {
      title: t("settings"),
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <SidebarMenu>
      {menuItems.map((item) => {
        const isActive =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        const Icon = item.icon;

        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              render={<Link href={item.href} />}
              isActive={isActive}
              tooltip={item.title}
              className="h-11"
            >
              <Icon />
              <span>{item.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}

function AdminSidebar() {
  const router = useRouter();
  const { isMobile } = useSidebar();
  const locale = useLocale();
  const t = useTranslations("Admin.sidebar");
  const isRtl = locale === "fa";
  const direction = isRtl ? "rtl" : "ltr";

  function handleLogout() {
    Cookies.remove("auth-token", {
      path: "/",
    });

    router.replace("/store");
    router.refresh();
  }

  return (
    <Sidebar
      side={isRtl ? "right" : "left"}
      collapsible="offcanvas"
      variant="sidebar"
      dir={direction}
      className="border-e"
      mobileTitle={t("mobileTitle")}
      mobileDescription={t("mobileDescription")}
    >
      <SidebarHeader className="h-20 flex-row items-center justify-between px-4">
        <Link href="/admin" className="flex items-center gap-3 px-2">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
            <Store className="size-5" />
          </div>

          <span className="text-lg font-bold tracking-tight">MY STORE</span>
        </Link>

        {isMobile && (
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                aria-label={t("closeMenu")}
              />
            }
          >
            <X className="size-5" />
          </SheetClose>
        )}
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t("groupLabel")}</SidebarGroupLabel>

          <SidebarGroupContent>
            <Suspense fallback={<div className="h-40" />}>
              <SidebarNavigation />
            </Suspense>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/" />}
              tooltip={t("viewStore")}
              className="h-11"
            >
              <Store />
              <span>{t("viewStore")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              tooltip={t("logout")}
              className="h-11 text-destructive hover:text-destructive"
            >
              <LogOut />
              <span>{t("logout")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export default AdminSidebar;
