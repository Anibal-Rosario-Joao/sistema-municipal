import React from "react";
import { Bell, CheckCircle2, AlertTriangle, FileText, X } from "lucide-react";

// Roteamento planejado para o futuro (React Router v7 Data Mode):
// <Route path="notificacoes" element={<NotificacoesList />} />

const notificacoesMock = [
  { id: 1, type: "sucesso", title: "Licença Aprovada", message: "A licença LIC-2023-A01 foi aprovada pelo técnico.", time: "Há 2 horas", unread: true },
  { id: 2, type: "alerta", title: "Pagamento Pendente", message: "Guia GUI-2023-091 vence em 2 dias.", time: "Há 5 horas", unread: true },
  { id: 3, type: "info", title: "Novo Documento", message: "Um novo relatório foi anexado à obra OBR-2023-087.", time: "Ontem, 14:30", unread: false },
  { id: 4, type: "sucesso", title: "Multa Paga", message: "O pagamento da multa ref. 987 654 321 foi confirmado.", time: "10/05/2023", unread: false },
];

export function NotificacoesList() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-6 h-6 text-blue-600" /> Minhas Notificações
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Acompanhe as atualizações dos seus processos</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium">
          Marcar todas como lidas
        </button>
      </div>

      <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden divide-y divide-slate-200 dark:divide-slate-800">
        {notificacoesMock.map((notif) => (
          <div key={notif.id} className={`p-4 sm:p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex gap-4 ${notif.unread ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
            <div className={`mt-1 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
              ${notif.type === 'sucesso' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' : ''}
              ${notif.type === 'alerta' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' : ''}
              ${notif.type === 'info' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : ''}
            `}>
              {notif.type === 'sucesso' && <CheckCircle2 className="w-5 h-5" />}
              {notif.type === 'alerta' && <AlertTriangle className="w-5 h-5" />}
              {notif.type === 'info' && <FileText className="w-5 h-5" />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className={`text-sm font-bold ${notif.unread ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                  {notif.title}
                </h3>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap ml-4">
                  {notif.time}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {notif.message}
              </p>
            </div>
            {notif.unread && (
              <div className="flex-shrink-0 flex items-center">
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" title="Não lida"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}