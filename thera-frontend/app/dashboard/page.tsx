"use client";

import AppLayout from "@/components/layout/AppLayout";
import {
  Plus,
  UserPlus,
  Clock,
  CheckCircle2,
  CalendarCheck,
  TrendingUp,
  Video,
  MapPin,
  ArrowRight,
  CircleDollarSign,
} from "lucide-react";

const upcomingConsults = [
  { name: "Ana Beatriz Santos", time: "09:00", duration: "50 min", type: "online", status: "agendada" },
  { name: "Carlos Menezes", time: "10:00", duration: "50 min", type: "presencial", status: "agendada" },
  { name: "Fernanda Lima", time: "14:30", duration: "50 min", type: "online", status: "agendada" },
  { name: "Rafael Souza", time: "16:00", duration: "50 min", type: "presencial", status: "agendada" },
];

const recentPatients = [
  { name: "Mariana Costa", date: "Ontem · 15h00", initials: "MC" },
  { name: "Lucas Ferreira", date: "Seg · 10h00", initials: "LF" },
  { name: "Juliana Alves", date: "Sex · 09h00", initials: "JA" },
  { name: "Pedro Rocha", date: "Sex · 14h30", initials: "PR" },
  { name: "Camila Nunes", date: "Qui · 11h00", initials: "CN" },
];

const statusColors: Record<string, string> = {
  agendada: "bg-[#D6E4F0] text-[#5A6376]",
  realizada: "bg-[#DBEADF] text-[#3D7A5A]",
  cancelada: "bg-[#FAE0DF] text-[#C9706A]",
  faltou: "bg-[#F5EDD0] text-[#9B7A2A]",
};

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("pt-BR", {
    weekday: "long", day: "numeric", month: "long",
  });

  return (
    <AppLayout title="Bom dia, Dra. Profissional" subtitle={today}>
      <div className="space-y-5 animate-fade-in">

        {/* Top action bar */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/agenda"
            className="flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm hover:shadow hover:-translate-y-0.5"
          >
            <Plus size={15} />
            Nova Consulta
          </a>
          <a
            href="/pacientes"
            className="flex items-center gap-2 bg-white/80 hover:bg-white border border-[#EAE4D8] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm hover:shadow hover:-translate-y-0.5"
          >
            <UserPlus size={15} />
            Adicionar Paciente
          </a>

          {/* Saldo geral — alinhado à direita via ml-auto */}
          <div className="ml-auto flex items-center gap-3 bg-white/80 border border-[#EAE4D8] rounded-xl px-4 py-2.5 shadow-sm">
            <CircleDollarSign size={16} className="text-[#8AA9BC]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Saldo do mês</p>
              <p className="text-sm font-medium text-[#5A6376]">R$ 4.200,00</p>
            </div>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white/80 rounded-2xl p-4 sm:p-5 border border-[#EAE4D8] shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#D6E4F0] flex items-center justify-center">
                <CalendarCheck size={16} className="text-[#8AA9BC]" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0]">Hoje</span>
            </div>
            <p className="text-2xl sm:text-3xl font-[family-name:var(--font-playfair)] text-[#5A6376]">4</p>
            <p className="text-xs text-[#9BA4B0] mt-0.5">consultas agendadas</p>
          </div>

          <div className="bg-white/80 rounded-2xl p-4 sm:p-5 border border-[#EAE4D8] shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#DBEADF] flex items-center justify-center">
                <Clock size={16} className="text-[#6BAE8C]" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0]">Próxima</span>
            </div>
            <p className="text-2xl sm:text-3xl font-[family-name:var(--font-playfair)] text-[#5A6376]">09:00</p>
            <p className="text-xs text-[#9BA4B0] mt-0.5">Ana Beatriz Santos</p>
          </div>

          <div className="col-span-2 lg:col-span-1 bg-white/80 rounded-2xl p-4 sm:p-5 border border-[#EAE4D8] shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#E6E0F2] flex items-center justify-center">
                <TrendingUp size={16} className="text-[#7A6BA0]" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0]">Mês</span>
            </div>
            <p className="text-2xl sm:text-3xl font-[family-name:var(--font-playfair)] text-[#5A6376]">38</p>
            <p className="text-xs text-[#9BA4B0] mt-0.5">atendimentos realizados</p>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-5">

          {/* Próximas consultas */}
          <div className="xl:col-span-2 bg-white/80 rounded-2xl border border-[#EAE4D8] shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#EAE4D8]">
              <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">
                Próximas consultas
              </h2>
              <a href="/agenda" className="text-xs text-[#8AA9BC] hover:underline flex items-center gap-1">
                Ver agenda <ArrowRight size={12} />
              </a>
            </div>

            <div className="divide-y divide-[#F2ECE2]">
              {upcomingConsults.map((c, i) => (
                <div key={i} className="flex items-center gap-3 sm:gap-4 px-5 py-3.5 hover:bg-[#F8F5F0] transition-colors">
                  {/* Avatar */}
                  <div className="w-8 h-8 rounded-xl bg-[#D6E4F0] flex items-center justify-center text-xs font-medium text-[#5A6376] shrink-0">
                    {c.name.split(" ").slice(0, 2).map(n => n[0]).join("")}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#5A6376] truncate">{c.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-[#9BA4B0]">{c.time}</span>
                      <span className="text-[#EAE4D8]">·</span>
                      <span className="text-xs text-[#9BA4B0]">{c.duration}</span>
                    </div>
                  </div>

                  {/* Type badge */}
                  <div className="hidden sm:flex items-center gap-1 shrink-0">
                    {c.type === "online" ? (
                      <span className="flex items-center gap-1 text-[10px] text-[#8AA9BC] bg-[#D6E4F0] px-2 py-0.5 rounded-full">
                        <Video size={10} /> Online
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] text-[#7E8794] bg-[#F2ECE2] px-2 py-0.5 rounded-full">
                        <MapPin size={10} /> Presencial
                      </span>
                    )}
                  </div>

                  {/* Status */}
                  <span className={`hidden md:block text-[10px] px-2.5 py-0.5 rounded-full font-medium shrink-0 ${statusColors[c.status]}`}>
                    {c.status}
                  </span>

                  {/* Action */}
                  <button className="shrink-0 text-[10px] uppercase tracking-[0.1em] text-[#8AA9BC] hover:text-[#5A6376] border border-[#D6E4F0] rounded-lg px-2.5 py-1.5 transition-colors hover:bg-[#D6E4F0]">
                    Acessar
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4 sm:gap-5">

            {/* Últimos atendimentos */}
            <div className="bg-white/80 rounded-2xl border border-[#EAE4D8] shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#EAE4D8]">
                <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">
                  Últimos atendimentos
                </h2>
              </div>
              <div className="divide-y divide-[#F2ECE2]">
                {recentPatients.map((p, i) => (
                  <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-[#F8F5F0] transition-colors">
                    <div className="w-8 h-8 rounded-xl bg-[#E6E0F2] flex items-center justify-center text-xs font-medium text-[#7A6BA0] shrink-0">
                      {p.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-[#5A6376] truncate">{p.name}</p>
                      <p className="text-[10px] text-[#9BA4B0]">{p.date}</p>
                    </div>
                    <CheckCircle2 size={14} className="ml-auto text-[#6BAE8C] shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Visão financeira */}
            <div className="bg-white/80 rounded-2xl border border-[#EAE4D8] shadow-sm p-5">
              <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base mb-4">
                Financeiro rápido
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#7E8794]">Recebido no mês</span>
                  <span className="text-sm font-medium text-[#6BAE8C]">R$ 4.200,00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#7E8794]">Pendente</span>
                  <span className="text-sm font-medium text-[#D4A017]">R$ 800,00</span>
                </div>
                <div className="h-px bg-[#EAE4D8]" />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#7E8794]">Sessões pagas</span>
                  <span className="text-sm font-medium text-[#5A6376]">21</span>
                </div>
                <a href="/financeiro" className="block mt-2 text-center text-xs text-[#8AA9BC] hover:underline">
                  Ver relatório completo →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
