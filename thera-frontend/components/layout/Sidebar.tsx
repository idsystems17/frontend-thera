"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  FileText,
  DollarSign,
  MessageSquare,
  FolderOpen,
  Settings,
  X,
  Menu,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { label: "Geral", href: "/dashboard", icon: LayoutDashboard },
  { label: "Agenda", href: "/agenda", icon: CalendarDays },
  { label: "Pacientes", href: "/pacientes", icon: Users },
  { label: "Prontuário", href: "/prontuario", icon: FileText },
  { label: "Financeiro", href: "/financeiro", icon: DollarSign },
  { label: "Comunicação", href: "/comunicacao", icon: MessageSquare },
  { label: "Documentos", href: "/documentos", icon: FolderOpen },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavContent = () => (
    <nav className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-[#EAE4D8]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#D6E4F0] rounded-xl flex items-center justify-center">
            <span className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-lg">T</span>
          </div>
          <span className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-lg tracking-wide">
            Thera
          </span>
        </div>
      </div>

      {/* Nav links */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200 group ${
                active
                  ? "bg-[#EDF3F7] text-[#5A6376] font-medium shadow-sm"
                  : "text-[#7E8794] hover:bg-[#F2ECE2] hover:text-[#5A6376]"
              }`}
            >
              <Icon
                size={17}
                className={active ? "text-[#8AA9BC]" : "text-[#9BA4B0] group-hover:text-[#8AA9BC] transition-colors"}
              />
              <span>{label}</span>
              {active && <ChevronRight size={13} className="ml-auto text-[#8AA9BC]" />}
            </Link>
          );
        })}
      </div>

      {/* Bottom: Conta */}
      <div className="px-3 pb-4 border-t border-[#EAE4D8] pt-3">
        <Link
          href="/conta"
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200 group ${
            pathname === "/conta"
              ? "bg-[#EDF3F7] text-[#5A6376] font-medium"
              : "text-[#7E8794] hover:bg-[#F2ECE2] hover:text-[#5A6376]"
          }`}
        >
          <Settings size={17} className="text-[#9BA4B0] group-hover:text-[#8AA9BC] transition-colors" />
          <span>Conta</span>
        </Link>

        <div className="mt-3 px-2">
          <p className="text-[9px] uppercase tracking-[0.15em] text-[#9BA4B0]">
            ID Systems · Thera v1.0
          </p>
        </div>
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-[#EAE4D8] flex items-center justify-center text-[#5A6376]"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Abrir menu"
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar drawer */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-full w-64 bg-[#FAFAF7] border-r border-[#EAE4D8] z-50 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <NavContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 xl:w-60 h-screen bg-[#FAFAF7] border-r border-[#EAE4D8] fixed top-0 left-0 z-30">
        <NavContent />
      </aside>
    </>
  );
}
