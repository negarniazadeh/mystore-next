"use client";

import {
  UserRound,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useSidebar } from "@/components/ui/sidebar";

import ThemeToggle from "../ThemeToggle";

function AdminHeader() {
  const { open, openMobile, isMobile, toggleSidebar } = useSidebar();
  const locale = useLocale();
  const t = useTranslations("Admin.header");

  const isSidebarOpen = isMobile ? openMobile : open;
  const isRtl = locale === "fa";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b bg-background px-3 sm:px-6">
      {/* Right Section */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label={isSidebarOpen ? t("closeMenu") : t("openMenu")}
          className="shrink-0"
        >
          {isSidebarOpen ? (
            isRtl ? (
              <PanelRightClose className="size-5" />
            ) : (
              <PanelLeftClose className="size-5" />
            )
          ) : isRtl ? (
            <PanelRightOpen className="size-5" />
          ) : (
            <PanelLeftOpen className="size-5" />
          )}
        </Button>

        <h1 className="truncate text-sm font-semibold sm:text-base">
          {t("title")}
        </h1>
      </div>

      {/* Left Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-5">
        <ThemeToggle />

        <div className="flex shrink-0 items-center gap-2">
          <Avatar>
            <AvatarFallback>
              <UserRound className="size-5" />
            </AvatarFallback>
          </Avatar>

          <span className="hidden text-sm font-medium sm:inline">
            {t("adminUser")}
          </span>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
