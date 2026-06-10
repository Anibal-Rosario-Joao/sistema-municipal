import React, { useState } from "react";
import { Search, Filter, MoreVertical, Receipt, CreditCard, Download, ExternalLink, ShieldAlert, X } from "lucide-react";

// Roteamento planejado para o futuro (React Router v7 Data Mode):
// <Route path="financeiro" element={<FinanceiroLayout />}>
//   <Route index element={<FinanceiroList />} />
//   <Route path="emitir-guia" element={<EmitirGuia />} />
//   <Route path="emitir-multa" element={<EmitirMulta />} />
//   <Route path=":id/confirmar" element={<ConfirmarPagamento />} />
// </Route>

const guiasMock = [
  { id: "GUI-2023-091", type: "Taxa de Licença", reference: "123 456 789", amount: "1.250,00 MT", status: "EMITIDA", date: "15/05/2023", licencaId: "LIC-2023-A01" },
  { id: "GUI-2023-090", type: "Multa Atraso", reference: "987 654 321", amount: "5.000,00 MT", status: "CONFIRMADA", date: "10/05/2023", licencaId: "LIC-2023-A02" },
  { id: "GUI-2023-089", type: "Taxa de Inspeção", reference: "456 123 789", amount: "750,00 MT", status: "CANCELADA", date: "05/05/2023", licencaId: "LIC-2023-A03" },
  { id: "GUI-2023-088", type: "Taxa de Licença", reference: "789 123 456", amount: "2.500,00 MT", status: "CONFIRMADA", date: "01/05/2023", licencaId: "LIC-2023-A04" },
];

export function FinanceiroList({ currentRole }: { currentRole?: string }) {
  const [activeSubTab, setActiveSubTab] = useState('taxas');
  const [currentView, setCurrentView] = useState<"list" | "emitir-guia" | "confirmar-pagamento" | "emitir-multa">("list");
  const [selectedGuia, setSelectedGuia] = useState<any>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const isTesoureiro = currentRole === "Tesoureiro";

  const handleEmitirGuia = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const licencaId = formData.get("licencaId") as string;
    const amount = formData.get("amount");
    const dueDate = formData.get("dueDate"); // se houver

    try {
      const response = await fetch(`https://udder-grudging-cola.ngrok-free.dev/api/licencas/${licencaId}/guia-pagamento`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("authToken")}`
        },
        body: JSON.stringify({ amount, dueDate }),
      });

      if (!response.ok) {
        throw new Error("Erro ao emitir guia de pagamento.");
      }

      alert("Guia gerada com sucesso!");
      setCurrentView("list");
    } catch (err: any) {
      alert(err.message || "Erro ao gerar guia");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderEmitirGuia = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Emissão de Guia de Pagamento (Tesouraria)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Gerar nova guia para licença ou taxa</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <form onSubmit={handleEmitirGuia} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Número da Licença</label>
            <input name="licencaId" required type="text" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Ex: 11 (ID numérico) ou LIC-..." />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Valor da Guia (MT)</label>
            <input name="amount" required type="number" step="0.01" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="0.00" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Referência (Gerada auto.)</label>
            <input type="text" value="384 192 485" disabled className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-500 font-mono" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Data de Vencimento</label>
            <input name="dueDate" type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          {/* Endpoint API: Emissão de Guia POST https://udder-grudging-cola.ngrok-free.dev/api/licencas/{id_da_licenca}/guia-pagamento */}
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-colors disabled:opacity-50">Gerar Guia</button>
        </div>
      </form>
    </div>
  );

  const renderEmitirMulta = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-rose-600 dark:text-rose-400">Emissão de Guia de Multa</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Gerar cobrança de penalidade para infratores</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <form className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Número da Obra/Licença</label>
            <input type="text" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Ex: OBR-2023-001" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Valor da Multa (MT)</label>
            <input type="number" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="0.00" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Motivo / Descrição</label>
            <textarea rows={3} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Descreva a infração..."></textarea>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition-colors">Gerar Multa</button>
        </div>
      </form>
    </div>
  );

  const renderConfirmarPagamento = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-sm mx-auto flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Confirmar Pagamento</h2>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg mb-6 space-y-2 border border-slate-200 dark:border-slate-700">
        <p className="text-sm text-slate-600 dark:text-slate-400">Guia: <strong className="text-slate-900 dark:text-white">{selectedGuia?.id}</strong></p>
        <p className="text-sm text-slate-600 dark:text-slate-400">Valor: <strong className="text-slate-900 dark:text-white">{selectedGuia?.amount}</strong></p>
        <p className="text-sm text-slate-600 dark:text-slate-400">Ref: <strong className="text-slate-900 dark:text-white font-mono">{selectedGuia?.reference}</strong></p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Data de Confirmação</label>
          <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none dark:text-white transition-all" />
        </div>
      </div>
      <div className="flex items-center justify-end gap-3 pt-6">
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Voltar</button>
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors">Confirmar Recebimento</button>
      </div>
    </div>
  );

  const renderList = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button 
          onClick={() => setActiveSubTab('taxas')}
          className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeSubTab === 'taxas' ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'}`}
        >
          Guias de Pagamento
        </button>
        <button 
          onClick={() => setActiveSubTab('multas')}
          className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeSubTab === 'multas' ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'}`}
        >
          Multas Aplicadas
        </button>
      </div>

      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Buscar por referência ou ID..." className="w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"/>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
            <tr>
              <th className="px-6 py-3 font-medium">Nº Guia</th>
              <th className="px-6 py-3 font-medium">Licença/Obra</th>
              <th className="px-6 py-3 font-medium">Referência</th>
              <th className="px-6 py-3 font-medium">Valor</th>
              <th className="px-6 py-3 font-medium">Estado</th>
              <th className="px-6 py-3 font-medium">Data</th>
              <th className="px-6 py-3 font-medium text-right">Ações Rápidas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/50">
            {guiasMock.filter(g => activeSubTab === 'multas' ? g.type.includes('Multa') : g.type.includes('Taxa')).map((guia) => (
              <tr key={guia.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">{guia.id}</td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{guia.licencaId}</td>
                <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-300">{guia.reference}</td>
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">{guia.amount}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                    ${guia.status === 'CONFIRMADA' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800/30' : ''}
                    ${guia.status === 'EMITIDA' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/30' : ''}
                    ${guia.status === 'CANCELADA' ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800/30' : ''}
                  `}>
                    {guia.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{guia.date}</td>
                <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                  <button className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" title="Baixar PDF">
                    <Download className="w-4 h-4" />
                  </button>
                  {isTesoureiro && guia.status === 'EMITIDA' && (
                    <button onClick={() => { setSelectedGuia(guia); setCurrentView("confirmar-pagamento"); }} className="px-2 py-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 rounded transition-colors text-xs font-medium flex items-center gap-1" title="Confirmar Pagamento">
                      <CreditCard className="w-3.5 h-3.5" /> Confirmar
                    </button>
                  )}
                  <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Gestão Financeira</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Controle de taxas, pagamentos e multas</p>
        </div>
        {currentView === "list" && isTesoureiro && (
          <div className="flex gap-2">
            <button onClick={() => setCurrentView("emitir-multa")} className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
              <ShieldAlert className="w-4 h-4" />
              Emitir Multa
            </button>
            <button onClick={() => setCurrentView("emitir-guia")} className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
              <Receipt className="w-4 h-4" />
              Gerar Guia
            </button>
          </div>
        )}
      </div>

      {currentView === "list" && renderList()}
      {currentView === "emitir-guia" && renderEmitirGuia()}
      {currentView === "emitir-multa" && renderEmitirMulta()}
      {currentView === "confirmar-pagamento" && renderConfirmarPagamento()}
    </div>
  );
}