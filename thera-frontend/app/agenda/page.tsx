"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import AgendamentoModal from "@/components/modals/AgendamentoModal";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Video,
  MapPin,
  MoreHorizontal,
  Lock,
} from "lucide-react";

type ViewMode = "dia" | "semana";

const sessions = [
  { id: 1, hour: "08:00", patient: "Ana Beatriz Santos", duration: 50, type: "online", status: "agendada" },
  { id: 2, hour: "09:00", patient: "Carlos Menezes", duration: 50, type: "presencial", status: "realizada" },
  { id: 3, hour: "10:00", patient: "", duration: 60, type: "", status: "bloqueado" },
  { id: 4, hour: "11:00", patient: "Fernanda Lima", duration: 50, type: "online", status: "agendada" },
  { id: 5, hour: "12:00", patient: "", duration: 60, type: "", status: "livre" },
  { id: 6, hour: "13:00", patient: "", duration: 60, type: "", status: "livre" },
  { id: 7, hour: "14:00", patient: "Rafael Souza", duration: 50, type: "presencial", status: "agendada" },
  { id: 8, hour: "15:00", patient: "Mariana Costa", duration: 50, type: "online", status: "cancelada" },
  { id: 9, hour: "16:00", patient: "Lucas Ferreira", duration: 50, type: "presencial", status: "faltou" },
  { id: 10, hour: "17:00", patient: "", duration: 60, type: "", status: "livre" },
];

const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  agendada:  { label: "Agendada",  bg: "bg-[#D6E4F0]", text: "text-[#4A7A96]", dot: "bg-[#8AA9BC]" },
  realizada: { label: "Realizada", bg: "bg-[#DBEADF]", text: "text-[#3D7A5A]", dot: "bg-[#6BAE8C]" },
  cancelada: { label: "Cancelada", bg: "bg-[#FAE0DF]", text: "text-[#C9706A]", dot: "bg-[#C9706A]" },
  faltou:    { label: "Faltou",    bg: "bg-[#F5EDD0]", text: "text-[#9B7A2A]", dot: "bg-[#D4A017]" },
  bloqueado: { label: "Bloqueado", bg: "bg-[#EFEFEF]", text: "text-[#9BA4B0]", dot: "bg-[#C5CDD6]" },
};

const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export default function AgendaPage() {
  const [view, setView] = useState<ViewMode>("dia");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedHour, setSelectedHour] = useState<string | undefined>();

  const today = new Date();
  const dateLabel = today.toLocaleDateString("pt-BR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  const openModal = (hour?: string) => {
    setSelectedHour(hour);
    setModalOpen(true);
  };

  return (
    <AppLayout title="Agenda" subtitle={dateLabel}>
      <div className="space-y-4 animate-fade-in">

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Navigation */}
          <div className="flex items-center gap-1 bg-white/80 border border-[#EAE4D8] rounded-xl p-1">
            <button className="w-8 h-8 flex items-center justify-center text-[#7E8794] hover:bg-[#F2ECE2] rounded-lg transition-colors">
              <ChevronLeft size={16} />
            </button>
            <span className="px-3 text-sm text-[#5A6376] font-medium whitespace-nowrap">Hoje</span>
            <button className="w-8 h-8 flex items-center justify-center text-[#7E8794] hover:bg-[#F2ECE2] rounded-lg transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>

          {/* View toggle */}
          <div className="flex bg-white/80 border border-[#EAE4D8] rounded-xl p-1 gap-1">
            {(["dia", "semana"] as ViewMode[]).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  view === v
                    ? "bg-[#D6E4F0] text-[#5A6376] shadow-sm"
                    : "text-[#9BA4B0] hover:text-[#5A6376]"
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          {/* Nova consulta */}
          <button
            onClick={() => openModal()}
            className="flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm hover:shadow hover:-translate-y-0.5 ml-auto"
          >
            <Plus size={15} />
            Nova Consulta
          </button>
        </div>

        {/* Week mini-header (semana view) */}
        {view === "semana" && (
          <div className="grid grid-cols-7 gap-1 bg-white/80 border border-[#EAE4D8] rounded-2xl p-3">
            {weekDays.map((d, i) => {
              const isToday = i === today.getDay();
              return (
                <button
                  key={d}
                  className={`flex flex-col items-center py-2 rounded-xl transition-colors ${
                    isToday ? "bg-[#D6E4F0]" : "hover:bg-[#F2ECE2]"
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-wide text-[#9BA4B0]">{d}</span>
                  <span className={`text-sm font-medium mt-0.5 ${isToday ? "text-[#5A6376]" : "text-[#7E8794]"}`}>
                    {today.getDate() - today.getDay() + i}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Schedule grid */}
        <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
          <div className="divide-y divide-[#F2ECE2]">
            {sessions.map((s) => {
              if (s.status === "livre") {
                return (
                  <button
                    key={s.id}
                    onClick={() => openModal(s.hour)}
                    className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-[#F8F5F0] transition-colors group text-left"
                  >
                    <span className="text-xs text-[#C5CDD6] w-12 shrink-0">{s.hour}</span>
                    <span className="text-xs text-[#C5CDD6] group-hover:text-[#8AA9BC] transition-colors">
                      + Agendar sessão
                    </span>
                  </button>
                );
              }

              if (s.status === "bloqueado") {
                return (
                  <div
                    key={s.id}
                    className="flex items-center gap-4 px-5 py-3.5 bg-[#F8F5F0]"
                  >
                    <span className="text-xs text-[#C5CDD6] w-12 shrink-0">{s.hour}</span>
                    <Lock size={12} className="text-[#C5CDD6]" />
                    <span className="text-xs text-[#C5CDD6]">Horário bloqueado</span>
                  </div>
                );
              }

              const sc = statusConfig[s.status];
              return (
                <div
                  key={s.id}
                  className="flex items-center gap-3 sm:gap-4 px-5 py-3.5 hover:bg-[#F8F5F0] transition-colors"
                >
                  {/* Hour */}
                  <span className="text-xs font-medium text-[#7E8794] w-12 shrink-0">{s.hour}</span>

                  {/* Color bar */}
                  <div className={`w-1 h-10 rounded-full ${sc.dot} shrink-0`} />

                  {/* Patient info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#5A6376] truncate">{s.patient}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-[#9BA4B0]">{s.duration} min</span>
                      {s.type && (
                        <>
                          <span className="text-[#EAE4D8]">·</span>
                          <span className="flex items-center gap-1 text-[10px] text-[#9BA4B0]">
                            {s.type === "online" ? <Video size={9} /> : <MapPin size={9} />}
                            {s.type}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Status badge */}
                  <span className={`hidden sm:block text-[10px] px-2.5 py-0.5 rounded-full font-medium shrink-0 ${sc.bg} ${sc.text}`}>
                    {sc.label}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {s.type === "online" && s.status === "agendada" && (
                      <button className="text-[10px] uppercase tracking-[0.1em] text-[#8AA9BC] border border-[#D6E4F0] rounded-lg px-2.5 py-1.5 hover:bg-[#D6E4F0] transition-colors hidden sm:block">
                        Abrir link
                      </button>
                    )}
                    <button className="w-7 h-7 rounded-lg hover:bg-[#F2ECE2] flex items-center justify-center text-[#9BA4B0] transition-colors">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 px-1">
          {Object.entries(statusConfig).filter(([k]) => k !== "livre").map(([, v]) => (
            <div key={v.label} className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${v.dot}`} />
              <span className="text-[10px] text-[#9BA4B0]">{v.label}</span>
            </div>
          ))}
        </div>
      </div>

      <AgendamentoModal open={modalOpen} onClose={() => setModalOpen(false)} defaultHour={selectedHour} />
    </AppLayout>
  );
}
