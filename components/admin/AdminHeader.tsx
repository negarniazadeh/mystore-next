import { Bell, UserRound } from "lucide-react";

function AdminHeader() {
  return (
    <header className="h-20 bg-white border-b border-[#eee5d9] px-8 flex items-center justify-between">
      <h1 className="text-lg font-bold text-[#39291d]">پنل مدیریت</h1>

      <div className="flex items-center gap-5">
        <button className="text-[#9b8875] hover:text-[#ed7d18]">
          <Bell size={22} />
        </button>

        <div className="flex items-center gap-2 text-[#39291d]">
          <UserRound size={22} />
          <span>مدیر سیستم</span>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
