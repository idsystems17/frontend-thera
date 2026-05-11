"use client";

import { Bell, Search } from "lucide-react";

interface TopbarProps {
  title?: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <header className="h-16 bg-white/70 backdrop-blur-md border-b border-[#EAE4D8] flex items-center px-4 sm:px-6 gap-4 sticky top-0 z-20">

      {/* Mobile left spacer for hamburger */}
      <div className="w-10 lg:hidden" />

      {/* Title */}
      <div className="flex-1 min-w-0">
        {title && (
          <h1 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base sm:text-lg truncate">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-[11px] text-[#9BA4B0] truncate">{subtitle}</p>
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Search (desktop) */}
        <div className="hidden md:flex items-center gap-2 bg-[#F2ECE2] border border-[#EAE4D8] rounded-xl px-3 py-2 w-48 lg:w-56">
          <Search size={14} className="text-[#9BA4B0] shrink-0" />
          <input
            type="text"
            placeholder="Buscar..."
            className="bg-transparent text-xs text-[#5A6376] placeholder:text-[#9BA4B0] outline-none w-full"
          />
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-xl bg-[#F2ECE2] border border-[#EAE4D8] flex items-center justify-center text-[#7E8794] hover:bg-[#D6E4F0] transition-colors">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#8AA9BC] rounded-full" />
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-2.5 cursor-pointer group">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#D6E4F0] flex items-center justify-center text-[#5A6376] font-medium text-sm shrink-0">
            P
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-medium text-[#5A6376] leading-tight">Dra. Profissional</p>
            <p className="text-[10px] text-[#9BA4B0]">CRP 00/00000</p>
          </div>
        </div>
      </div>
    </header>
  );
}
