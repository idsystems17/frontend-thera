"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Download, CheckCircle2, FileText, TrendingUp, Users, Receipt } from "lucide-react";

type FilterType = "todos" | "pendentes" | "pagos";

const lancamentos = [
  { id: 1, date: "11 Mai", patient: "Ana Beatriz Santos", value: "R$ 200,00", method: "Pix", status: "pago" },
  { id: 2, date: "11 Mai", patient: "Carlos Menezes", value: "R$ 200,00", method: "Unimed", status: "pendente" },
  { id: 3, date: "10 Mai", patient: "Fernanda Lima", value: "R$ 200,00", method: "Pix", status: "pago" },
  { id: 4, date: "09 Mai", patient: "Rafael Souza", value: "R$ 200,00", method: "Dinheiro", status: "pago" },
  { id: 5, date: "08 Mai", patient: "Mariana Costa", value: "R$ 200,00", method: "Pix", status: "pendente" },
  { id: 6, date: "07 Mai", patient: "Lucas Ferreira", value: "R$ 200,00", method: "Cartão", status: "pago" },
  { id: 7, date: "06 Mai", patient: "Juliana Alves", value: "R$ 200,00", method: "Pix", status: "pago" },
];

const reportCards = [
  { icon: TrendingUp, title: "Produção Mensal", desc: "Total de sessões realizadas no mês", color: "bg-[#D6E4F0] text-[#4A7A96]" },
  { icon: Users, title: "Financeiro por Convênio", desc: "Valores a receber por convênio", color: "bg-[#E6E0F2] text-[#7A6BA0]" },
  { icon: FileText, title: "Frequência de Pacientes", desc: "Pacientes sem agendamento há 30+ dias", color: "bg-[#F5EDD0] text-[#9B7A2A]" },
  { icon: Receipt, title: "Extrato de Recebimentos", desc: "Tudo que entrou no mês", color: "bg-[#DBEADF] text-[#3D7A5A]" },
];

export default function FinanceiroPage() {
  const [filter, setFilter] = useState<FilterType>("todos");
  const [statuses, setStatuses] = useState<Record<number, string>>(
    Object.fromEntries(lancamentos.map((l) => [l.id, l.status]))
  );
  const [activeReport, setActiveReport] = useState<string | null>(null);

  const filtered = lancamentos.filter((l) => {
    if (filter === "todos") return true;
    return statuses[l.id] === (filter === "pagos" ? "pago" : "pendente");
  });

  const toggleStatus = (id: number) => {
    setStatuses((prev) => ({
      ...prev,
      [id]: prev[id] === "pago" ? "pendente" : "pago",
    }));
  };

  const totalRecebido = lancamentos
    .filter((l) => statuses[l.id] === "pago")
    .length * 200;

  const totalPendente = lancamentos
    .filter((l) => statuses[l.id] === "pendente")
    .length * 200;

  return (
    <AppLayout title="Financeiro" subtitle="Controle de recebíveis">
      <div className="space-y-5 animate-fade-in">

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-4 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0] mb-2">Recebido no mês</p>
            <p className="text-2xl font-[family-name:var(--font-playfair)] text-[#6BAE8C]">
              R$ {totalRecebido.toLocaleString("pt-BR")},00
            </p>
          </div>
          <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-4 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0] mb-2">Pendente</p>
            <p className="text-2xl font-[family-name:var(--font-playfair)] text-[#D4A017]">
              R$ {totalPendente.toLocaleString("pt-BR")},00
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-white/80 border border-[#EAE4D8] rounded-2xl p-4 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0] mb-2">Sessões pagas</p>
            <p className="text-2xl font-[family-name:var(--font-playfair)] text-[#5A6376]">
              {lancamentos.filter((l) => statuses[l.id] === "pago").length}
            </p>
          </div>
        </div>

        {/* Lançamentos */}
        <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#EAE4D8]">
            <div className="flex gap-1.5">
              {(["todos", "pendentes", "pagos"] as FilterType[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium capitalize transition-all ${
                    filter === f
                      ? "bg-[#D6E4F0] text-[#5A6376] shadow-sm"
                      : "text-[#9BA4B0] hover:text-[#5A6376] border border-[#EAE4D8]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 text-xs text-[#8AA9BC] border border-[#D6E4F0] rounded-xl px-3 py-1.5 hover:bg-[#D6E4F0] transition-colors">
              <Download size={13} /> Exportar
            </button>
          </div>

          {/* Table header */}
          <div className="hidden sm:grid grid-cols-12 px-5 py-2.5 bg-[#FAFAF7] border-b border-[#EAE4D8]">
            <span className="col-span-1 text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0]">Data</span>
            <span className="col-span-4 text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0]">Paciente</span>
            <span className="col-span-2 text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0]">Valor</span>
            <span className="col-span-2 text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0]">Forma</span>
            <span className="col-span-2 text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0]">Status</span>
            <span className="col-span-1 text-[10px] uppercase tracking-[0.12em] text-[#9BA4B0] text-right">Ação</span>
          </div>

          <div className="divide-y divide-[#F2ECE2]">
            {filtered.map((l) => {
              const isPago = statuses[l.id] === "pago";
              return (
                <div key={l.id} className="flex sm:grid sm:grid-cols-12 items-center gap-3 px-5 py-3.5 hover:bg-[#F8F5F0] transition-colors">
                  <span className="hidden sm:block sm:col-span-1 text-xs text-[#9BA4B0]">{l.date}</span>
                  <div className="flex-1 sm:col-span-4 min-w-0">
                    <p className="text-sm text-[#5A6376] truncate">{l.patient}</p>
                    <p className="text-[10px] text-[#9BA4B0] sm:hidden">{l.date} · {l.method}</p>
                  </div>
                  <span className="text-sm font-medium text-[#5A6376] shrink-0 sm:col-span-2">{l.value}</span>
                  <span className="hidden sm:block sm:col-span-2 text-xs text-[#7E8794]">{l.method}</span>
                  <div className="hidden sm:flex sm:col-span-2 items-center">
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${
                      isPago ? "bg-[#DBEADF] text-[#3D7A5A]" : "bg-[#F5EDD0] text-[#9B7A2A]"
                    }`}>
                      {isPago ? "Pago" : "Pendente"}
                    </span>
                  </div>
                  <div className="sm:col-span-1 sm:flex sm:justify-end shrink-0">
                    <button
                      onClick={() => toggleStatus(l.id)}
                      title={isPago ? "Marcar como pendente" : "Confirmar pagamento"}
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                        isPago
                          ? "bg-[#DBEADF] text-[#6BAE8C] hover:bg-[#CFDFD3]"
                          : "border border-[#EAE4D8] text-[#C5CDD6] hover:border-[#6BAE8C] hover:text-[#6BAE8C]"
                      }`}
                    >
                      <CheckCircle2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Relatórios */}
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base mb-3 px-1">
            Relatórios
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {reportCards.map(({ icon: Icon, title, desc, color }) => (
              <button
                key={title}
                onClick={() => setActiveReport(activeReport === title ? null : title)}
                className={`bg-white/80 border rounded-2xl p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-md shadow-sm ${
                  activeReport === title ? "border-[#8AA9BC]" : "border-[#EAE4D8]"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                  <Icon size={18} />
                </div>
                <p className="text-sm font-medium text-[#5A6376] mb-1">{title}</p>
                <p className="text-xs text-[#9BA4B0] leading-snug">{desc}</p>
              </button>
            ))}
          </div>

          {activeReport && (
            <div className="mt-3 bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm animate-fade-in">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h3 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-sm flex-1">{activeReport}</h3>
                <div className="flex gap-2">
                  <input type="date" className="bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-3 py-2 text-xs text-[#5A6376] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0]" />
                  <input type="date" className="bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-3 py-2 text-xs text-[#5A6376] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0]" />
                  <button className="flex items-center gap-1.5 text-xs text-[#C9706A] border border-[#FAE0DF] rounded-xl px-3 py-2 hover:bg-[#FAE0DF] transition-colors">
                    <Download size={12} /> PDF
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-[#6BAE8C] border border-[#DBEADF] rounded-xl px-3 py-2 hover:bg-[#DBEADF] transition-colors">
                    <Download size={12} /> Excel
                  </button>
                </div>
              </div>
              <p className="text-sm text-[#9BA4B0] text-center py-8">
                Selecione o período acima para gerar o relatório.
              </p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
