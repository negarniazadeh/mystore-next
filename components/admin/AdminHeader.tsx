"use client";

import { UserRound, PanelRightClose, PanelRightOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useSidebar } from "@/components/ui/sidebar";

import ThemeToggle from "../ThemeToggle";

function AdminHeader() {
  const { open, openMobile, isMobile, toggleSidebar } = useSidebar();

  const isSidebarOpen = isMobile ? openMobile : open;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b bg-background px-3 sm:px-6">
      {/* Right Section */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label={isSidebarOpen ? "بستن منو" : "باز کردن منو"}
          className="shrink-0"
        >
          {isSidebarOpen ? (
            <PanelRightClose className="size-5" />
          ) : (
            <PanelRightOpen className="size-5" />
          )}
        </Button>

        <h1 className="truncate text-sm font-semibold sm:text-base">
          پنل مدیریت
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
            مدیر سیستم
          </span>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
