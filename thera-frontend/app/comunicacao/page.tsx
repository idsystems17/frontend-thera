"use client";

import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Bell, Calendar, MessageSquare, Send, Clock, ChevronDown } from "lucide-react";

const todaySessions = [
  { name: "Ana Beatriz Santos", time: "09:00", phone: "(11) 99999-0000", confirmed: true },
  { name: "Carlos Menezes", time: "10:00", phone: "(11) 98888-1111", confirmed: false },
  { name: "Fernanda Lima", time: "14:30", phone: "(11) 97777-2222", confirmed: true },
  { name: "Rafael Souza", time: "16:00", phone: "(11) 96666-3333", confirmed: false },
];

export default function ComunicacaoPage() {
  const [reminderTime, setReminderTime] = useState("24");
  const [googleConnected, setGoogleConnected] = useState(false);

  return (
    <AppLayout title="Comunicação" subtitle="Lembretes e avisos para pacientes">
      <div className="space-y-5 animate-fade-in max-w-3xl">

        {/* Bloco 1: Avisos da agenda do dia */}
        <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-[#EAE4D8]">
            <div className="w-8 h-8 rounded-xl bg-[#D6E4F0] flex items-center justify-center">
              <Bell size={15} className="text-[#8AA9BC]" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-sm">Agenda de Hoje</h2>
              <p className="text-[11px] text-[#9BA4B0]">Envie confirmações para os pacientes de hoje</p>
            </div>
          </div>

          <div className="divide-y divide-[#F2ECE2]">
            {todaySessions.map((s, i) => (
              <div key={i} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#E6E0F2] flex items-center justify-center text-xs font-medium text-[#7A6BA0] shrink-0">
                  {s.name.split(" ").slice(0, 2).map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#5A6376] truncate">{s.name}</p>
                  <p className="text-xs text-[#9BA4B0]">{s.time} · {s.phone}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {s.confirmed ? (
                    <span className="text-[10px] bg-[#DBEADF] text-[#3D7A5A] px-2.5 py-0.5 rounded-full">Confirmado</span>
                  ) : (
                    <span className="text-[10px] bg-[#F5EDD0] text-[#9B7A2A] px-2.5 py-0.5 rounded-full">Aguardando</span>
                  )}
                  <button className="flex items-center gap-1.5 text-xs text-[#8AA9BC] border border-[#D6E4F0] rounded-xl px-3 py-1.5 hover:bg-[#D6E4F0] transition-colors">
                    <Send size={11} /> Avisar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 py-4 border-t border-[#EAE4D8] bg-[#FAFAF7]">
            <button className="flex items-center gap-2 bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm">
              <MessageSquare size={14} /> Enviar confirmação para todos
            </button>
          </div>
        </div>

        {/* Bloco 2: Lembretes automáticos */}
        <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-xl bg-[#DBEADF] flex items-center justify-center">
              <Clock size={15} className="text-[#6BAE8C]" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-sm">Lembretes Automáticos</h2>
              <p className="text-[11px] text-[#9BA4B0]">Configure quando os pacientes receberão o aviso</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-2 block">
                Enviar lembrete com antecedência de
              </label>
              <div className="flex flex-wrap gap-2">
                {["1", "2", "6", "12", "24", "48"].map((h) => (
                  <button
                    key={h}
                    onClick={() => setReminderTime(h)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                      reminderTime === h
                        ? "bg-[#D6E4F0] text-[#5A6376] shadow-sm"
                        : "bg-[#F2ECE2] text-[#7E8794] hover:bg-[#EAE4D8]"
                    }`}
                  >
                    {h}h
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-2 block">
                Canal de envio
              </label>
              <div className="flex gap-2">
                {["WhatsApp", "E-mail", "Ambos"].map((c) => (
                  <label key={c} className="flex items-center gap-2 px-3.5 py-2 border border-[#EAE4D8] rounded-xl cursor-pointer hover:bg-[#F2ECE2] has-[:checked]:bg-[#D6E4F0] has-[:checked]:border-[#8AA9BC] transition-all">
                    <input type="radio" name="canal" value={c} className="sr-only" defaultChecked={c === "WhatsApp"} />
                    <span className="text-xs text-[#5A6376]">{c}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.15em] text-[#9BA4B0] mb-2 block">
                Mensagem padrão
              </label>
              <textarea
                rows={3}
                defaultValue="Olá, {nome}! Lembrando que você tem uma sessão agendada com {profissional} amanhã, {data}, às {hora}. Confirme sua presença respondendo esta mensagem. 😊"
                className="w-full bg-[#F8F5F0] border border-[#EAE4D8] rounded-xl px-4 py-3 text-sm text-[#5A6376] focus:outline-none focus:ring-2 focus:ring-[#D6E4F0] resize-none leading-relaxed"
              />
              <p className="text-[10px] text-[#9BA4B0] mt-1.5">
                Use <code className="bg-[#F2ECE2] px-1 rounded">{"{nome}"}</code>, <code className="bg-[#F2ECE2] px-1 rounded">{"{data}"}</code>, <code className="bg-[#F2ECE2] px-1 rounded">{"{hora}"}</code> como variáveis.
              </p>
            </div>

            <button className="bg-[#DBEADF] hover:bg-[#CFDFD3] text-[#5A6376] px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm">
              Salvar configurações
            </button>
          </div>
        </div>

        {/* Bloco 3: Google Agenda */}
        <div className="bg-white/80 border border-[#EAE4D8] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-xl bg-[#F5EDD0] flex items-center justify-center">
              <Calendar size={15} className="text-[#9B7A2A]" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-[#5A6376] text-sm">Integração Google Agenda</h2>
              <p className="text-[11px] text-[#9BA4B0]">Sincronize seus agendamentos com o Google Agenda</p>
            </div>
          </div>

          {!googleConnected ? (
            <div className="text-center py-4">
              <p className="text-sm text-[#7E8794] mb-4">
                Conecte sua conta Google para sincronizar a agenda automaticamente.
              </p>
              <button
                onClick={() => setGoogleConnected(true)}
                className="flex items-center gap-2 border border-[#EAE4D8] hover:bg-[#F2ECE2] text-[#5A6376] px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm mx-auto"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Conectar com Google
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-[#DBEADF] rounded-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#6BAE8C]" />
                  <span className="text-sm text-[#3D7A5A]">Conectado como profissional@gmail.com</span>
                </div>
                <button onClick={() => setGoogleConnected(false)} className="text-xs text-[#9BA4B0] hover:underline">
                  Desconectar
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#5A6376]">Sincronização automática</span>
                <div className="w-10 h-5 bg-[#6BAE8C] rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
