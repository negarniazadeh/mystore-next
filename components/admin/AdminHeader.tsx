"use client";

import { Bell, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";

function AdminHeader() {
  const { open, toggleSidebar } = useSidebar();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-background px-4 sm:px-6">
      {/* Right Section */}
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label={open ? "بستن منو" : "باز کردن منو"}
        >
          {open ? (
            <PanelRightClose className="size-5" />
          ) : (
            <PanelRightOpen className="size-5" />
          )}
        </Button>

        <h1 className="truncate text-base font-semibold">پنل مدیریت</h1>
      </div>

      {/* Left Section */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        <Button
          variant="ghost"
          size="icon"
          aria-label="اعلان‌ها"
          className="relative"
        >
          <Bell className="size-5" />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive" />
        </Button>

        <div className="flex items-center gap-2">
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
