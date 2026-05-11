"use client";

import { useState } from "react";
import { X, UserPlus, ChevronDown } from "lucide-react";

interface AgendamentoModalProps {
  open: boolean;
  onClose: () => void;
  defaultHour?: string;
}

const SelectField = ({ label, options, defaultValue }: { label: string; options: string[]; defaultValue?: string }) => (
  <div className="relative">
    <select className="w-full appearance-none bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-4 py-3 text-sm text-[#5A6376] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] transition-all pr-9">
      {defaultValue && <option>{defaultValue}</option>}
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BA4B0] pointer-events-none" />
    <label className="absolute -top-2 left-3 bg-white px-1 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">
      {label}
    </label>
  </div>
);

export default function AgendamentoModal({ open, onClose, defaultHour }: AgendamentoModalProps) {
  const [showObs, setShowObs] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-[1.75rem] shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-fade-in">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#EAE4D8]">
          <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">
            Novo agendamento
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl hover:bg-[#F2ECE2] flex items-center justify-center text-[#9BA4B0] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">

          {/* Paciente search + novo */}
          <div>
            <label className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-1.5 block">
              Paciente *
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Buscar paciente..."
                className="flex-1 bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-4 py-3 text-sm text-[#5A6376] placeholder:text-[#C5CDD6] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] transition-all"
              />
              <button className="flex items-center gap-1.5 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#3D7A5A] px-3 py-2.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0">
                <UserPlus size={13} />
                Novo
              </button>
            </div>
          </div>

          {/* Procedimento */}
          <SelectField
            label="Procedimento"
            defaultValue="Psicoterapia Individual"
            options={["Primeira Consulta", "Avaliação Psicológica", "Orientação"]}
          />

          {/* Data e horários */}
          <div>
            <label className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-1.5 block">
              Data e horário
            </label>
            <div className="grid grid-cols-5 gap-2">
              <input
                type="date"
                defaultValue={new Date().toISOString().split("T")[0]}
                className="col-span-2 bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-3 py-3 text-sm text-[#5A6376] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] transition-all"
              />
              <input
                type="time"
                defaultValue={defaultHour || "09:00"}
                className="col-span-1 bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-3 py-3 text-sm text-[#5A6376] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] transition-all text-center"
              />
              <span className="flex items-center justify-center text-[#9BA4B0] text-xs">até</span>
              <input
                type="time"
                defaultValue="09:50"
                className="col-span-1 bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-3 py-3 text-sm text-[#5A6376] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] transition-all text-center"
              />
            </div>
          </div>

          {/* Convênio e Situação */}
          <div className="grid grid-cols-2 gap-3">
            <SelectField
              label="Convênio"
              defaultValue="Particular"
              options={["Unimed", "Amil", "Bradesco Saúde", "SulAmérica"]}
            />
            <SelectField
              label="Situação"
              defaultValue="Aguardando confirmação"
              options={["Confirmado", "Cancelado", "Faltou", "Realizado"]}
            />
          </div>

          {/* Tipo */}
          <div>
            <label className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-1.5 block">
              Tipo de atendimento
            </label>
            <div className="flex gap-2">
              {["Presencial", "Online"].map((t) => (
                <label
                  key={t}
                  className="flex-1 flex items-center justify-center gap-2 border border-[#EAE4D8] rounded-xl py-2.5 cursor-pointer hover:bg-[#F2ECE2] has-[:checked]:bg-[#D6E4F0] has-[:checked]:border-[#8AA9BC] transition-all"
                >
                  <input type="radio" name="tipo" value={t} className="sr-only" defaultChecked={t === "Presencial"} />
                  <span className="text-sm text-[#5A6376]">{t}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Repetição */}
          <SelectField
            label="Repetição"
            defaultValue="Não se repete"
            options={["Semanalmente", "A cada 2 semanas", "Mensalmente"]}
          />

          {/* Observação expansível */}
          {showObs ? (
            <textarea
              placeholder="Observações sobre este agendamento..."
              rows={3}
              className="w-full bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-4 py-3 text-sm text-[#5A6376] placeholder:text-[#C5CDD6] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] transition-all resize-none"
            />
          ) : null}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#EAE4D8]">
          <button
            onClick={() => setShowObs(!showObs)}
            className="text-xs text-[#8AA9BC] hover:underline"
          >
            {showObs ? "Remover observação" : "+ Adicionar observação"}
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#EAE4D8] text-sm text-[#7E8794] hover:bg-[#F2ECE2] transition-colors"
            >
              Fechar
            </button>
            <button className="px-5 py-2 rounded-xl bg-[#DBEADF] hover:bg-[#CFDFD3] text-sm text-[#3D7A5A] font-medium transition-all shadow-sm hover:shadow">
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
