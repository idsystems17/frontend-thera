"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Search, Plus, ArrowRight, Edit2, Archive } from "lucide-react";

const patients = [
  { id: 1, name: "Ana Beatriz Santos", age: 32, plan: "Particular", status: "ativo", lastSession: "Hoje · 09h00", initials: "AB" },
  { id: 2, name: "Carlos Menezes", age: 45, plan: "Unimed", status: "ativo", lastSession: "Ontem · 10h00", initials: "CM" },
  { id: 3, name: "Fernanda Lima", age: 28, plan: "Particular", status: "ativo", lastSession: "Seg · 14h30", initials: "FL" },
  { id: 4, name: "Rafael Souza", age: 37, plan: "Amil", status: "ativo", lastSession: "Sex · 16h00", initials: "RS" },
  { id: 5, name: "Mariana Costa", age: 24, plan: "Particular", status: "ativo", lastSession: "Qui · 15h00", initials: "MC" },
  { id: 6, name: "Lucas Ferreira", age: 31, plan: "Bradesco", status: "inativo", lastSession: "Há 45 dias", initials: "LF" },
  { id: 7, name: "Juliana Alves", age: 29, plan: "Particular", status: "ativo", lastSession: "Sex · 09h00", initials: "JA" },
  { id: 8, name: "Pedro Rocha", age: 52, plan: "SulAmérica", status: "inativo", lastSession: "Há 2 meses", initials: "PR" },
];

const avatarColors = [
  "bg-[#D6E4F0] text-[#4A7A96]",
  "bg-[#DBEADF] text-[#3D7A5A]",
  "bg-[#E6E0F2] text-[#7A6BA0]",
  "bg-[#F5EDD0] text-[#9B7A2A]",
];

export default function PacientesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"todos" | "ativo" | "inativo">("todos");

  const filtered = patients.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "todos" || p.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <AppLayout title="Pacientes" subtitle={`${patients.filter(p => p.status === "ativo").length} ativos`}>
      <div className="space-y-4 animate-fade-in">

        {/* Header actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="flex items-center gap-2 bg-white/80 border border-[#EAE4D8] rounded-xl px-4 py-2.5 flex-1 min-w-[200px] max-w-sm">
            <Search size={14} className="text-[#9BA4B0] shrink-0" />
            <input
              type="text"
              placeholder="Buscar por nome ou CPF..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-sm text-[#5A6376] placeholder:text-[#C5CDD6] outline-none w-full"
            />
          </div>

          {/* Filter chips */}
          <div className="flex gap-1.5">
            {(["todos", "ativo", "inativo"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
                  filter === f
                    ? "bg-[#D6E4F0] text-[#5A6376] shadow-sm"
                    : "bg-white/80 border border-[#EAE4D8] text-[#9BA4B0] hover:text-[#5A6376]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <a
            href="/pacientes/novo"
            className="flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm hover:shadow hover:-translate-y-0.5 ml-auto"
          >
            <Plus size={15} />
            Novo Paciente
          </a>
        </div>

        {/* Patient list */}
        <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
          {/* Table header — desktop */}
          <div className="hidden md:grid grid-cols-12 px-5 py-3 border-b border-[#EAE4D8] bg-[#FAFAF7]">
            <span className="col-span-4 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Paciente</span>
            <span className="col-span-2 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Idade</span>
            <span className="col-span-2 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Convênio</span>
            <span className="col-span-2 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Última sessão</span>
            <span className="col-span-2 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] text-right">Ações</span>
          </div>

          <div className="divide-y divide-[#F2ECE2]">
            {filtered.map((p, i) => (
              <div
                key={p.id}
                className="flex md:grid md:grid-cols-12 items-center gap-3 px-5 py-3.5 hover:bg-[#F8F5F0] transition-colors"
              >
                {/* Avatar + name */}
                <div className="flex items-center gap-3 md:col-span-4 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-medium shrink-0 ${avatarColors[i % 4]}`}>
                    {p.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#5A6376] truncate">{p.name}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      p.status === "ativo"
                        ? "bg-[#DBEADF] text-[#3D7A5A]"
                        : "bg-[#EFEFEF] text-[#9BA4B0]"
                    }`}>
                      {p.status}
                    </span>
                  </div>
                </div>

                <span className="hidden md:block md:col-span-2 text-sm text-[#7E8794]">{p.age} anos</span>
                <span className="hidden md:block md:col-span-2 text-sm text-[#7E8794]">{p.plan}</span>
                <span className="hidden md:block md:col-span-2 text-xs text-[#9BA4B0]">{p.lastSession}</span>

                {/* Actions */}
                <div className="flex items-center gap-1.5 ml-auto md:col-span-2 md:justify-end shrink-0">
                  <a
                    href={`/pacientes/${p.id}`}
                    className="flex items-center gap-1 text-[10px] uppercase tracking-[0.1em] text-[#8AA9BC] border border-[#D6E4F0] rounded-lg px-2.5 py-1.5 hover:bg-[#D6E4F0] transition-colors"
                  >
                    Entrar <ArrowRight size={10} />
                  </a>
                  <button className="w-7 h-7 rounded-lg hover:bg-[#F2ECE2] flex items-center justify-center text-[#9BA4B0] transition-colors">
                    <Edit2 size={13} />
                  </button>
                  <button className="w-7 h-7 rounded-lg hover:bg-[#F2ECE2] flex items-center justify-center text-[#9BA4B0] transition-colors">
                    <Archive size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-sm text-[#9BA4B0]">Nenhum paciente encontrado.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
