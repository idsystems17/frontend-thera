"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Search, Plus, ArrowRight, Edit2, Archive, ChevronDown } from "lucide-react";

const patients = [
  { id: 1, name: "Ana Beatriz Santos", age: 32, plan: "Particular", status: "ativo", initials: "AB", color: "bg-[#D6E4F0] text-[#4A7A96]" },
  { id: 2, name: "Carlos Menezes", age: 45, plan: "Unimed", status: "ativo", initials: "CM", color: "bg-[#DBEADF] text-[#3D7A5A]" },
  { id: 3, name: "Fernanda Lima", age: 28, plan: "Particular", status: "ativo", initials: "FL", color: "bg-[#E6E0F2] text-[#7A6BA0]" },
  { id: 4, name: "Rafael Souza", age: 37, plan: "Amil", status: "ativo", initials: "RS", color: "bg-[#F5EDD0] text-[#9B7A2A]" },
  { id: 5, name: "Lucas Ferreira", age: 31, plan: "Bradesco", status: "inativo", initials: "LF", color: "bg-[#D6E4F0] text-[#4A7A96]" },
];

const modelOptions = ["Modelo Evolução", "Modelo Anamnese", "Atestado", "Encaminhamento"];

export default function ProntuarioPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState(modelOptions[0]);

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedPatient = patients.find((p) => p.id === selected);

  return (
    <AppLayout title="Prontuário" subtitle="Registros clínicos dos pacientes">
      <div className="space-y-4 animate-fade-in">

        {!selected ? (
          /* Patient list */
          <>
            <div className="flex flex-wrap items-center gap-3">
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
              <button className="flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm ml-auto">
                <Plus size={15} /> Novo Paciente
              </button>
            </div>

            <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
              <div className="hidden md:grid grid-cols-12 px-5 py-3 border-b border-[#EAE4D8] bg-[#FAFAF7]">
                <span className="col-span-4 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Paciente</span>
                <span className="col-span-2 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Idade</span>
                <span className="col-span-2 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Convênio</span>
                <span className="col-span-2 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0]">Status</span>
                <span className="col-span-2 text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] text-right">Ações</span>
              </div>

              <div className="divide-y divide-[#F2ECE2]">
                {filtered.map((p) => (
                  <div key={p.id} className="flex md:grid md:grid-cols-12 items-center gap-3 px-5 py-3.5 hover:bg-[#F8F5F0] transition-colors">
                    <div className="flex items-center gap-3 md:col-span-4 min-w-0">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-medium shrink-0 ${p.color}`}>
                        {p.initials}
                      </div>
                      <p className="text-sm font-medium text-[#5A6376] truncate">{p.name}</p>
                    </div>
                    <span className="hidden md:block md:col-span-2 text-sm text-[#7E8794]">{p.age} anos</span>
                    <span className="hidden md:block md:col-span-2 text-sm text-[#7E8794]">{p.plan}</span>
                    <span className="hidden md:block md:col-span-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${p.status === "ativo" ? "bg-[#DBEADF] text-[#3D7A5A]" : "bg-[#EFEFEF] text-[#9BA4B0]"}`}>
                        {p.status}
                      </span>
                    </span>
                    <div className="flex items-center gap-1.5 ml-auto md:col-span-2 md:justify-end shrink-0">
                      <button
                        onClick={() => setSelected(p.id)}
                        className="flex items-center gap-1 text-[10px] uppercase tracking-[0.1em] text-[#8AA9BC] border border-[#D6E4F0] rounded-lg px-2.5 py-1.5 hover:bg-[#D6E4F0] transition-colors"
                      >
                        Prontuário <ArrowRight size={10} />
                      </button>
                      <button className="w-7 h-7 rounded-lg hover:bg-[#F2ECE2] flex items-center justify-center text-[#9BA4B0]">
                        <Edit2 size={13} />
                      </button>
                      <button className="w-7 h-7 rounded-lg hover:bg-[#F2ECE2] flex items-center justify-center text-[#9BA4B0]">
                        <Archive size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Prontuário view */
          <div className="space-y-4">
            {/* Patient header */}
            <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
              <button onClick={() => setSelected(null)} className="text-xs text-[#8AA9BC] hover:underline mb-3 block">
                ← Voltar à lista
              </button>
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-medium text-base shrink-0 ${selectedPatient?.color}`}>
                  {selectedPatient?.initials}
                </div>
                <div>
                  <p className="font-[family-name:var(--font-playfair)] text-[#5A6376]">{selectedPatient?.name}</p>
                  <p className="text-xs text-[#9BA4B0]">{selectedPatient?.age} anos · {selectedPatient?.plan} · Ativo</p>
                </div>
              </div>
            </div>

            {/* Insert record */}
            {!editorOpen ? (
              <button
                onClick={() => setEditorOpen(true)}
                className="flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm"
              >
                <Plus size={15} /> Inserir registro no prontuário
              </button>
            ) : (
              <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="relative">
                    <select
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="appearance-none bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-3 py-2 pr-7 text-xs text-[#5A6376] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0]"
                    >
                      {modelOptions.map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9BA4B0] pointer-events-none" />
                  </div>
                  <div className="flex gap-1.5">
                    <button className="px-3 py-1.5 text-xs font-medium text-[#5A6376] border border-[#EAE4D8] rounded-lg hover:bg-[#F2ECE2] transition-colors">B</button>
                    <button className="px-3 py-1.5 text-xs italic text-[#5A6376] border border-[#EAE4D8] rounded-lg hover:bg-[#F2ECE2] transition-colors">I</button>
                    <button className="px-3 py-1.5 text-xs text-[#5A6376] border border-[#EAE4D8] rounded-lg hover:bg-[#F2ECE2] transition-colors">≡</button>
                  </div>
                </div>
                <textarea
                  rows={8}
                  placeholder="Escreva aqui as evoluções da sessão..."
                  className="w-full bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-4 py-3 text-sm text-[#5A6376] placeholder:text-[#C5CDD6] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] resize-none leading-relaxed"
                />
                <div className="flex justify-end gap-2">
                  <button onClick={() => setEditorOpen(false)} className="px-4 py-2 text-sm border border-[#EAE4D8] rounded-xl text-[#7E8794] hover:bg-[#F2ECE2] transition-colors">Cancelar</button>
                  <button className="px-5 py-2 text-sm bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#3D7A5A] font-medium rounded-xl transition-all shadow-sm">Salvar registro</button>
                </div>
              </div>
            )}

            {/* Timeline */}
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] px-1">Histórico</p>
              {[
                { date: "11 Mai 2025", type: "Evolução", text: "Paciente relata melhora significativa no padrão de sono. Trabalhamos técnicas de respiração diafragmática e exposição gradual às situações ansiogênicas identificadas na sessão anterior." },
                { date: "04 Mai 2025", type: "Evolução", text: "Sessão focada em exposição gradual. Paciente demonstrou boa adesão ao protocolo. Relatou dificuldades na execução dos exercícios em casa, especialmente à noite." },
                { date: "20 Abr 2025", type: "Anamnese", text: "Primeira consulta. Queixa principal: ansiedade generalizada há 3 anos. Histórico familiar de depressão (mãe). Sem medicação em uso. Sono prejudicado, 4-5h por noite. Objetivos terapêuticos definidos em conjunto." },
              ].map((r, i) => (
                <div key={i} className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${r.type === "Anamnese" ? "bg-[#E6E0F2] text-[#7A6BA0]" : "bg-[#D6E4F0] text-[#4A7A96]"}`}>
                        {r.type}
                      </span>
                      <p className="text-xs text-[#9BA4B0] mt-1.5">{r.date}</p>
                    </div>
                    <button className="text-[10px] text-[#8AA9BC] border border-[#D6E4F0] rounded-lg px-2.5 py-1 hover:bg-[#D6E4F0] transition-colors shrink-0">
                      PDF
                    </button>
                  </div>
                  <p className="text-sm text-[#5A6376] leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
