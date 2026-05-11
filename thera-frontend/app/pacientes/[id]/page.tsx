"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import {
  ArrowLeft, Phone, Mail, MapPin, AlertCircle,
  Plus, Download, Video, MapPin as MapPinIcon,
} from "lucide-react";

type Tab = "prontuario" | "cadastro" | "financeiro" | "agendamentos" | "documentos";

const sessions = [
  { date: "11 Mai 2025", type: "Evolução", preview: "Paciente relata melhora significativa no padrão de sono. Trabalhamos técnicas de..." },
  { date: "04 Mai 2025", type: "Evolução", preview: "Sessão focada em exposição gradual. Paciente demonstrou boa adesão ao protocolo..." },
  { date: "20 Abr 2025", type: "Anamnese", preview: "Primeira consulta. Queixa principal: ansiedade generalizada há 3 anos. Histórico familiar de..." },
];

const financialHistory = [
  { date: "11 Mai", procedure: "Psicoterapia", value: "R$ 200,00", method: "Pix", status: "pago" },
  { date: "04 Mai", procedure: "Psicoterapia", value: "R$ 200,00", method: "Dinheiro", status: "pago" },
  { date: "27 Abr", procedure: "Psicoterapia", value: "R$ 200,00", method: "Pix", status: "pendente" },
];

const appointments = [
  { date: "18 Mai 2025", time: "09:00", type: "online", status: "agendada" },
  { date: "11 Mai 2025", time: "09:00", type: "online", status: "realizada" },
  { date: "04 Mai 2025", time: "09:00", type: "presencial", status: "realizada" },
];

export default function PatientProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>("prontuario");

  const tabs: { key: Tab; label: string }[] = [
    { key: "prontuario", label: "Prontuário" },
    { key: "cadastro", label: "Dados Pessoais" },
    { key: "financeiro", label: "Financeiro" },
    { key: "agendamentos", label: "Agendamentos" },
    { key: "documentos", label: "Documentos" },
  ];

  return (
    <AppLayout>
      <div className="space-y-4 animate-fade-in max-w-5xl">

        {/* Back + patient header */}
        <div>
          <a href="/pacientes" className="flex items-center gap-1.5 text-xs text-[#8AA9BC] hover:underline mb-4">
            <ArrowLeft size={13} /> Voltar para pacientes
          </a>

          <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#D6E4F0] flex items-center justify-center text-xl font-medium text-[#5A6376] shrink-0">
                AB
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-lg">
                    Ana Beatriz Santos
                  </h1>
                  <span className="text-[10px] bg-[#DBEADF] text-[#3D7A5A] px-2 py-0.5 rounded-full">Ativo</span>
                </div>
                <div className="flex flex-wrap gap-3 mt-1">
                  <span className="text-xs text-[#9BA4B0]">32 anos</span>
                  <span className="text-[#EAE4D8]">·</span>
                  <span className="text-xs text-[#9BA4B0]">Particular</span>
                  <span className="text-[#EAE4D8]">·</span>
                  <span className="text-xs text-[#9BA4B0]">Desde Abr 2025</span>
                </div>
              </div>
              <button className="flex items-center gap-1.5 text-xs text-[#8AA9BC] border border-[#D6E4F0] rounded-xl px-3 py-2 hover:bg-[#D6E4F0] transition-colors shrink-0">
                <Plus size={12} /> Agendar sessão
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto pb-1">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-all ${
                activeTab === key
                  ? "bg-white border border-[#EAE4D8] text-[#5A6376] font-medium shadow-sm"
                  : "text-[#9BA4B0] hover:text-[#5A6376] hover:bg-white/50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="animate-fade-in">

          {/* PRONTUÁRIO */}
          {activeTab === "prontuario" && (
            <div className="space-y-4">
              <button className="flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm">
                <Plus size={15} /> Inserir registro no prontuário
              </button>

              <div className="space-y-3">
                {sessions.map((s, i) => (
                  <div key={i} className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${
                          s.type === "Anamnese"
                            ? "bg-[#E6E0F2] text-[#7A6BA0]"
                            : "bg-[#D6E4F0] text-[#4A7A96]"
                        }`}>
                          {s.type}
                        </span>
                        <p className="text-xs text-[#9BA4B0] mt-1.5">{s.date}</p>
                      </div>
                      <button className="w-8 h-8 rounded-lg hover:bg-[#F2ECE2] flex items-center justify-center text-[#9BA4B0] transition-colors shrink-0">
                        <Download size={14} />
                      </button>
                    </div>
                    <p className="text-sm text-[#5A6376] leading-relaxed line-clamp-3">{s.preview}</p>
                    <button className="text-xs text-[#8AA9BC] hover:underline mt-2">Ver completo</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CADASTRO */}
          {activeTab === "cadastro" && (
            <div className="space-y-4">
              {/* Dados pessoais */}
              <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
                <h3 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-sm mb-4">Dados pessoais</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "Nome completo", value: "Ana Beatriz Santos" },
                    { label: "CPF", value: "000.000.000-00" },
                    { label: "Data de nascimento", value: "15/03/1993" },
                    { label: "Profissão", value: "Designer" },
                  ].map((f) => (
                    <div key={f.label}>
                      <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-1">{f.label}</p>
                      <p className="text-sm text-[#5A6376]">{f.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contato */}
              <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
                <h3 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-sm mb-4">Contato</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-[#5A6376]">
                    <Phone size={14} className="text-[#8AA9BC]" /> (11) 99999-0000
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#5A6376]">
                    <Mail size={14} className="text-[#8AA9BC]" /> ana.beatriz@email.com
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#5A6376]">
                    <MapPin size={14} className="text-[#8AA9BC]" /> Rua das Flores, 100 — São Paulo, SP
                  </div>
                </div>
              </div>

              {/* Contato de emergência */}
              <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
                <h3 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-sm mb-4">
                  <AlertCircle size={14} className="inline mr-1.5 text-[#D4A017]" />
                  Contato de emergência
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-1">Nome</p>
                    <p className="text-sm text-[#5A6376]">Maria Santos (mãe)</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-1">Telefone</p>
                    <p className="text-sm text-[#5A6376]">(11) 98888-1111</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FINANCEIRO */}
          {activeTab === "financeiro" && (
            <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-[#EAE4D8] flex items-center justify-between">
                <h3 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-sm">Histórico financeiro</h3>
                <span className="text-xs text-[#9BA4B0]">Valor/sessão: R$ 200,00</span>
              </div>
              <div className="divide-y divide-[#F2ECE2]">
                {financialHistory.map((f, i) => (
                  <div key={i} className="flex items-center gap-4 px-5 py-3.5">
                    <span className="text-xs text-[#9BA4B0] w-16 shrink-0">{f.date}</span>
                    <span className="text-sm text-[#5A6376] flex-1">{f.procedure}</span>
                    <span className="text-xs text-[#7E8794] hidden sm:block">{f.method}</span>
                    <span className="text-sm font-medium text-[#5A6376]">{f.value}</span>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${
                      f.status === "pago" ? "bg-[#DBEADF] text-[#3D7A5A]" : "bg-[#F5EDD0] text-[#9B7A2A]"
                    }`}>
                      {f.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AGENDAMENTOS */}
          {activeTab === "agendamentos" && (
            <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
              <div className="divide-y divide-[#F2ECE2]">
                {appointments.map((a, i) => (
                  <div key={i} className="flex items-center gap-4 px-5 py-3.5">
                    <div className="flex-1">
                      <p className="text-sm text-[#5A6376]">{a.date}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-[#9BA4B0]">{a.time}</span>
                        <span className="flex items-center gap-1 text-[10px] text-[#9BA4B0]">
                          {a.type === "online" ? <Video size={9} /> : <MapPinIcon size={9} />}
                          {a.type}
                        </span>
                      </div>
                    </div>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${
                      a.status === "agendada" ? "bg-[#D6E4F0] text-[#4A7A96]" : "bg-[#DBEADF] text-[#3D7A5A]"
                    }`}>
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DOCUMENTOS */}
          {activeTab === "documentos" && (
            <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-6 shadow-sm text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#F2ECE2] flex items-center justify-center mx-auto mb-3">
                <Download size={20} className="text-[#9BA4B0]" />
              </div>
              <p className="text-sm text-[#7E8794] mb-4">Nenhum documento anexado ainda.</p>
              <button className="flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all mx-auto">
                <Plus size={14} /> Adicionar documento
              </button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
