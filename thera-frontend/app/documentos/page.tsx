"use client";

import { useState } from "react";
import { Plus, FolderOpen, Search, Download, FileText, Bold, Italic, List, Eye, Save } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

type Category = "Recibos" | "Atestados" | "Encaminhamentos" | "Contratos";

const categories: Category[] = ["Recibos", "Atestados", "Encaminhamentos", "Contratos"];

const recentDocs = [
  { name: "Atestado_AnaBeatriz_Mai2025.pdf", date: "Hoje", category: "Atestados" },
  { name: "Recibo_CarlosMenezes_Mai2025.pdf", date: "Ontem", category: "Recibos" },
  { name: "Encaminhamento_FernandaLima.pdf", date: "05 Mai", category: "Encaminhamentos" },
  { name: "Contrato_RafaelSouza.pdf", date: "01 Mai", category: "Contratos" },
];

const templates = ["Modelo Evolução", "Modelo Anamnese", "Atestado Padrão", "Encaminhamento", "Contrato Terapêutico", "Recibo de Sessão"];

export default function DocumentosPage() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [editorContent, setEditorContent] = useState("");
  const [search, setSearch] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const isEditorVisible = !!selectedTemplate || editorContent;

  return (
    <AppLayout title="Documentos" subtitle="Crie, edite e exporte documentos clínicos">
      <div className="flex flex-col xl:flex-row gap-4 animate-fade-in" style={{ minHeight: "calc(100vh - 160px)" }}>

        {/* LEFT COLUMN */}
        <div className="w-full xl:w-56 shrink-0 space-y-3">
          {/* Actions */}
          <button
            onClick={() => { setSelectedTemplate("Modelo Evolução"); setEditorContent(""); }}
            className="w-full flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm"
          >
            <Plus size={14} /> Criar Novo Documento
          </button>

          <button className="w-full flex items-center gap-2 bg-white/80 border border-[#EAE4D8] hover:bg-[#F2ECE2] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all">
            <FolderOpen size={14} /> Meus Modelos
          </button>

          {/* Search */}
          <div className="flex items-center gap-2 bg-white/80 border border-[#EAE4D8] rounded-xl px-3 py-2.5">
            <Search size={13} className="text-[#9BA4B0] shrink-0" />
            <input
              type="text"
              placeholder="Buscar documento..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-xs text-[#5A6376] placeholder:text-[#C5CDD6] outline-none w-full"
            />
          </div>

          {/* Categories */}
          <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] px-4 py-3 border-b border-[#EAE4D8] bg-[#FAFAF7]">
              Categorias
            </p>
            <div className="divide-y divide-[#F2ECE2]">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCategory(activeCategory === c ? null : c)}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors ${
                    activeCategory === c
                      ? "bg-[#EDF3F7] text-[#5A6376] font-medium"
                      : "text-[#7E8794] hover:bg-[#F8F5F0] hover:text-[#5A6376]"
                  }`}
                >
                  <FileText size={13} className={activeCategory === c ? "text-[#8AA9BC]" : "text-[#C5CDD6]"} />
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Templates */}
          <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] px-4 py-3 border-b border-[#EAE4D8] bg-[#FAFAF7]">
              Modelos
            </p>
            <div className="divide-y divide-[#F2ECE2]">
              {templates.map((t) => (
                <button
                  key={t}
                  onClick={() => { setSelectedTemplate(t); setEditorContent(""); }}
                  className={`w-full text-left px-4 py-2.5 text-xs transition-colors ${
                    selectedTemplate === t
                      ? "bg-[#EDF3F7] text-[#5A6376] font-medium"
                      : "text-[#7E8794] hover:bg-[#F8F5F0] hover:text-[#5A6376]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN — Editor */}
        <div className="flex-1 flex flex-col gap-3">
          {isEditorVisible ? (
            <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl shadow-sm flex flex-col flex-1">
              {/* Editor header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#EAE4D8]">
                <div className="flex items-center gap-2">
                  <FileText size={15} className="text-[#8AA9BC]" />
                  <span className="text-sm font-medium text-[#5A6376]">{selectedTemplate || "Novo Documento"}</span>
                </div>
              </div>

              {/* Toolbar */}
              <div className="flex items-center gap-1 px-5 py-2.5 border-b border-[#EAE4D8] bg-[#FAFAF7]">
                {[
                  { icon: Bold, label: "Negrito" },
                  { icon: Italic, label: "Itálico" },
                  { icon: List, label: "Lista" },
                ].map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    title={label}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-[#7E8794] hover:bg-[#EAE4D8] hover:text-[#5A6376] transition-colors"
                  >
                    <Icon size={14} />
                  </button>
                ))}
                <div className="w-px h-5 bg-[#EAE4D8] mx-1" />
                <select className="text-xs text-[#7E8794] bg-transparent border-none outline-none">
                  <option>Parágrafo</option>
                  <option>Título</option>
                  <option>Subtítulo</option>
                </select>
              </div>

              {/* Text area */}
              <textarea
                value={editorContent}
                onChange={(e) => setEditorContent(e.target.value)}
                placeholder="Comece a escrever o documento aqui..."
                className="flex-1 w-full px-6 py-5 text-sm text-[#5A6376] placeholder:text-[#C5CDD6] bg-transparent outline-none resize-none leading-relaxed min-h-[300px]"
              />

              {/* Editor footer */}
              <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#EAE4D8]">
                <div className="flex gap-2">
                  <button className="flex items-center gap-1.5 text-xs text-[#7E8794] border border-[#EAE4D8] rounded-xl px-3 py-2 hover:bg-[#F2ECE2] transition-colors">
                    <Eye size={12} /> Visualizar PDF
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-[#7E8794] border border-[#EAE4D8] rounded-xl px-3 py-2 hover:bg-[#F2ECE2] transition-colors">
                    <Save size={12} /> Salvar como modelo
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 bg-white/40 border border-dashed border-[#D6E4F0] rounded-2xl flex flex-col items-center justify-center text-center p-8 min-h-[300px]">
              <div className="w-12 h-12 rounded-2xl bg-[#D6E4F0] flex items-center justify-center mb-3">
                <FileText size={20} className="text-[#8AA9BC]" />
              </div>
              <p className="text-sm text-[#7E8794] mb-1">Selecione um modelo ou crie um novo documento</p>
              <p className="text-xs text-[#9BA4B0]">Use a coluna esquerda para navegar</p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div className="w-full xl:w-52 shrink-0 space-y-3">
          {/* Export */}
          {isEditorVisible && (
            <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-4 shadow-sm space-y-2">
              <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-3">Exportar</p>
              <button className="w-full flex items-center gap-2 bg-[#FAE0DF] hover:bg-red-100 text-[#C9706A] px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors">
                <Download size={13} /> Baixar PDF
              </button>
              <button className="w-full flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#3D7A5A] px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors">
                <Download size={13} /> Exportar Excel
              </button>
            </div>
          )}

          {/* Recent files */}
          <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] px-4 py-3 border-b border-[#EAE4D8] bg-[#FAFAF7]">
              Arquivos Recentes
            </p>
            <div className="divide-y divide-[#F2ECE2]">
              {recentDocs
                .filter((d) => !activeCategory || d.category === activeCategory)
                .filter((d) => !search || d.name.toLowerCase().includes(search.toLowerCase()))
                .map((d, i) => (
                  <div key={i} className="px-4 py-2.5 hover:bg-[#F8F5F0] transition-colors">
                    <p className="text-xs text-[#5A6376] truncate">{d.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-[#9BA4B0]">{d.date}</span>
                      <button className="w-6 h-6 rounded-lg hover:bg-[#EAE4D8] flex items-center justify-center text-[#9BA4B0] transition-colors">
                        <Download size={11} />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
