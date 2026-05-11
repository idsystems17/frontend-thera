"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Camera, Lock, CreditCard, Clock, FileText, Eye, EyeOff } from "lucide-react";

type Section = "perfil" | "contato" | "sistema" | "seguranca" | "plano";

const sections: { key: Section; label: string; icon: React.ReactNode }[] = [
  { key: "perfil", label: "Perfil Profissional", icon: <Camera size={15} /> },
  { key: "contato", label: "Contato e Localização", icon: <FileText size={15} /> },
  { key: "sistema", label: "Configurações do Sistema", icon: <Clock size={15} /> },
  { key: "seguranca", label: "Segurança e Assinatura", icon: <Lock size={15} /> },
  { key: "plano", label: "Plano e Faturamento", icon: <CreditCard size={15} /> },
];

const workdays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export default function ContaPage() {
  const [activeSection, setActiveSection] = useState<Section>("perfil");
  const [showPassword, setShowPassword] = useState(false);
  const [activeDays, setActiveDays] = useState(["Seg", "Ter", "Qua", "Qui", "Sex"]);

  const toggleDay = (day: string) => {
    setActiveDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const inputClass = "w-full bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-4 py-3 text-sm text-[#5A6376] placeholder:text-[#C5CDD6] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] transition-all";
  const labelClass = "text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-1.5 block";
  const cardClass = "bg-white/80 border border-[#EAE4D8] rounded-2xl p-6 shadow-sm space-y-5";
  const saveBtn = "bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm";

  return (
    <AppLayout title="Conta" subtitle="Configurações do profissional">
      <div className="flex flex-col lg:flex-row gap-5 animate-fade-in max-w-5xl">

        {/* Sidebar nav */}
        <nav className="lg:w-52 shrink-0">
          <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
            {sections.map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setActiveSection(key)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition-colors border-b border-[#F2ECE2] last:border-0 ${
                  activeSection === key
                    ? "bg-[#EDF3F7] text-[#5A6376] font-medium"
                    : "text-[#7E8794] hover:bg-[#F8F5F0] hover:text-[#5A6376]"
                }`}
              >
                <span className={activeSection === key ? "text-[#8AA9BC]" : "text-[#C5CDD6]"}>{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </nav>

        {/* Content */}
        <div className="flex-1 space-y-4 animate-fade-in">

          {/* PERFIL */}
          {activeSection === "perfil" && (
            <div className={cardClass}>
              <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">Perfil Profissional</h2>

              {/* Photo upload */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#D6E4F0] flex items-center justify-center text-xl font-medium text-[#5A6376] shrink-0">
                  P
                </div>
                <div>
                  <button className="flex items-center gap-2 text-xs text-[#8AA9BC] border border-[#D6E4F0] rounded-xl px-3 py-2 hover:bg-[#D6E4F0] transition-colors">
                    <Camera size={12} /> Alterar foto
                  </button>
                  <p className="text-[10px] text-[#9BA4B0] mt-1.5">JPG ou PNG · máx 2MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Nome Completo</label>
                  <input type="text" className={inputClass} defaultValue="Dra. Nome Profissional" />
                </div>
                <div>
                  <label className={labelClass}>CRP</label>
                  <input type="text" className={inputClass} placeholder="00/00000" />
                </div>
                <div>
                  <label className={labelClass}>Especialidade</label>
                  <input type="text" className={inputClass} defaultValue="Psicólogo Clínico" />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Minibio</label>
                  <textarea rows={3} className={`${inputClass} resize-none`} placeholder="Uma breve descrição sobre você e sua abordagem terapêutica..." />
                </div>
              </div>
              <button className={saveBtn}>Salvar perfil</button>
            </div>
          )}

          {/* CONTATO */}
          {activeSection === "contato" && (
            <div className={cardClass}>
              <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">Contato e Localização</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelClass}>E-mail de acesso</label>
                  <input type="email" className={`${inputClass} opacity-60 cursor-not-allowed`} defaultValue="profissional@email.com" disabled />
                  <p className="text-[10px] text-[#9BA4B0] mt-1.5">Para alterar o e-mail, entre em contato com o suporte.</p>
                </div>
                <div>
                  <label className={labelClass}>WhatsApp / Telefone</label>
                  <input type="tel" className={inputClass} placeholder="(11) 99999-0000" />
                </div>
                <div>
                  <label className={labelClass}>Cidade</label>
                  <input type="text" className={inputClass} placeholder="São Paulo, SP" />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Endereço do consultório</label>
                  <input type="text" className={inputClass} placeholder="Rua, número, complemento" />
                </div>
              </div>
              <button className={saveBtn}>Salvar contato</button>
            </div>
          )}

          {/* SISTEMA */}
          {activeSection === "sistema" && (
            <div className="space-y-4">
              {/* Horários */}
              <div className={cardClass}>
                <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">Configuração de Horários</h2>

                <div>
                  <label className={labelClass}>Dias de atendimento</label>
                  <div className="flex flex-wrap gap-2">
                    {workdays.map((d) => (
                      <button
                        key={d}
                        onClick={() => toggleDay(d)}
                        className={`w-10 h-10 rounded-xl text-xs font-medium transition-all ${
                          activeDays.includes(d)
                            ? "bg-[#D6E4F0] text-[#5A6376] shadow-sm"
                            : "bg-[#F2ECE2] text-[#9BA4B0] hover:bg-[#EAE4D8]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Início do expediente</label>
                    <input type="time" className={inputClass} defaultValue="08:00" />
                  </div>
                  <div>
                    <label className={labelClass}>Fim do expediente</label>
                    <input type="time" className={inputClass} defaultValue="18:00" />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Duração padrão da sessão</label>
                  <div className="flex flex-wrap gap-2">
                    {["30 min", "45 min", "50 min", "60 min", "90 min"].map((d) => (
                      <button
                        key={d}
                        className="px-3.5 py-2 rounded-xl text-xs font-medium bg-[#F2ECE2] text-[#7E8794] hover:bg-[#EAE4D8] transition-colors data-[active]:bg-[#D6E4F0] data-[active]:text-[#5A6376]"
                        data-active={d === "50 min" ? true : undefined}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <button className={saveBtn}>Salvar horários</button>
              </div>

              {/* Modelos */}
              <div className={cardClass}>
                <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">Gestão de Modelos</h2>
                <p className="text-sm text-[#7E8794]">Crie e personalize seus modelos de documentos: anamnese, atestados, contratos terapêuticos e evoluções.</p>
                <a href="/documentos" className="inline-flex items-center gap-2 text-sm text-[#8AA9BC] border border-[#D6E4F0] rounded-xl px-4 py-2.5 hover:bg-[#D6E4F0] transition-colors">
                  <FileText size={14} /> Ir para Documentos
                </a>
              </div>
            </div>
          )}

          {/* SEGURANÇA */}
          {activeSection === "seguranca" && (
            <div className="space-y-4">
              <div className={cardClass}>
                <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">Alterar Senha</h2>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Senha atual</label>
                    <input type="password" className={inputClass} placeholder="••••••••" />
                  </div>
                  <div>
                    <label className={labelClass}>Nova senha</label>
                    <div className="relative">
                      <input type={showPassword ? "text" : "password"} className={`${inputClass} pr-10`} placeholder="••••••••" />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BA4B0] hover:text-[#5A6376] transition-colors"
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Confirmar nova senha</label>
                    <input type="password" className={inputClass} placeholder="••••••••" />
                  </div>
                </div>
                <button className={saveBtn}>Atualizar senha</button>
              </div>

              <div className={cardClass}>
                <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">Assinatura Digital</h2>
                <p className="text-sm text-[#7E8794]">Faça upload da imagem da sua assinatura para que ela apareça automaticamente nos PDFs gerados pelo sistema.</p>
                <div className="border-2 border-dashed border-[#D6E4F0] rounded-2xl p-8 text-center">
                  <p className="text-sm text-[#9BA4B0] mb-3">Arraste ou clique para fazer upload</p>
                  <button className="text-xs text-[#8AA9BC] border border-[#D6E4F0] rounded-xl px-3 py-2 hover:bg-[#D6E4F0] transition-colors">
                    Escolher arquivo
                  </button>
                  <p className="text-[10px] text-[#9BA4B0] mt-2">PNG com fundo transparente · máx 1MB</p>
                </div>
              </div>
            </div>
          )}

          {/* PLANO */}
          {activeSection === "plano" && (
            <div className="space-y-4">
              <div className={cardClass}>
                <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">Plano Atual</h2>
                <div className="flex items-center justify-between p-4 bg-[#D6E4F0] rounded-2xl">
                  <div>
                    <p className="font-medium text-[#5A6376]">Plano Profissional</p>
                    <p className="text-xs text-[#7E8794] mt-0.5">Próxima renovação: 01 Jun 2025</p>
                  </div>
                  <span className="text-[10px] bg-[#DBEADF] text-[#3D7A5A] px-2.5 py-1 rounded-full font-medium">Ativo</span>
                </div>
                <button className="text-sm text-[#8AA9BC] hover:underline">Ver planos disponíveis</button>
              </div>

              <div className={cardClass}>
                <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-base">Histórico de Pagamentos</h2>
                <div className="space-y-2">
                  {["Mai 2025 · R$ 49,90", "Abr 2025 · R$ 49,90", "Mar 2025 · R$ 49,90"].map((p, i) => (
                    <div key={i} className="flex items-center justify-between py-2.5 border-b border-[#F2ECE2] last:border-0">
                      <span className="text-sm text-[#5A6376]">{p}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-[#DBEADF] text-[#3D7A5A] px-2 py-0.5 rounded-full">Pago</span>
                        <button className="text-[10px] text-[#8AA9BC] hover:underline">Fatura</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
