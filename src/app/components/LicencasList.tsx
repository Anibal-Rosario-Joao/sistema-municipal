import React, { useState } from "react";
import { Plus, Search, Filter, MoreVertical, FileText, CheckCircle, AlertTriangle, ShieldCheck, X, QrCode, RefreshCw, XCircle, ThumbsUp } from "lucide-react";

// Roteamento planejado para o futuro (React Router v7 Data Mode):
// <Route path="licencas" element={<LicencasLayout />}>
//   <Route index element={<LicencasList />} />
//   <Route path="nova" element={<LicencaRequest />} />
//   <Route path=":id/aprovar" element={<LicencaApprove />} />
//   <Route path=":id/renovar" element={<LicencaRenew />} />
//   <Route path=":id/cancelar" element={<LicencaCancel />} />
//   <Route path=":id/validacao" element={<LicencaValidate />} />
// </Route>

const licencasMock = [
  { id: "LIC-2023-A01", type: "Construção Nova", obraId: "OBR-2023-001", status: "APROVADA", emission: "12/05/2023", expiry: "12/05/2024" },
  { id: "LIC-2023-A02", type: "Reforma", obraId: "OBR-2023-087", status: "PENDENTE_ANALISE", emission: "-", expiry: "-" },
  { id: "LIC-2023-A03", type: "Demolição", obraId: "OBR-2023-112", status: "PENDENTE_PAGAMENTO", emission: "-", expiry: "-" },
  { id: "LIC-2023-A04", type: "Alvará de Funcionamento", obraId: "OBR-2023-042", status: "EXPIRADA", emission: "10/01/2022", expiry: "10/01/2023" },
];

export function LicencasList({ currentRole }: { currentRole?: string }) {
  const [currentView, setCurrentView] = useState<"list" | "request" | "approve" | "validate" | "renew" | "cancel" | "details" | "pdf">("list");
  const [selectedLicenca, setSelectedLicenca] = useState<any>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const isAdmin = currentRole === "Administrador";
  const isRequerente = currentRole === "Requerente";
  const isTecnico = currentRole === "Técnico";
  const isPúblico = currentRole === "Público";

  const handleRequestLicenca = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      type: formData.get("type"),
      obraId: formData.get("obraId"),
      validade: formData.get("validade"),
      description: formData.get("description"),
    };

    try {
      const response = await fetch("https://udder-grudging-cola.ngrok-free.dev/api/licencas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("authToken")}`
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Erro ao solicitar licença.");
      }

      alert("Licença solicitada com sucesso!");
      setCurrentView("list");
    } catch (err: any) {
      alert(err.message || "Erro ao solicitar licença");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderRequestForm = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Solicitar Licença (Requerente)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Preencha os dados do requerimento</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"><X className="w-5 h-5" /></button>
      </div>
      <form onSubmit={handleRequestLicenca} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Tipo de Licença</label>
            <select name="type" required className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
              <option value="Construção Nova">Construção Nova</option>
              <option value="Reforma">Reforma</option>
              <option value="Demolição">Demolição</option>
              <option value="Alvará de Funcionamento">Alvará de Funcionamento</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Obra Vinculada</label>
            <select name="obraId" required className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
              <option value="OBR-2023-001">OBR-2023-001 - Residencial Bosque</option>
              <option value="OBR-2023-042">OBR-2023-042 - Galeria Comercial</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Data de Emissão Prevista</label>
            <input type="text" value="Automático após aprovação" disabled className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400 cursor-not-allowed" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Data de Validade (Opcional)</label>
            <input name="validade" type="date" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Descrição / Justificativa</label>
            <textarea name="description" rows={3} required className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Descreva o propósito da licença..."></textarea>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          {/* Endpoint API: Pedido de Licença POST https://udder-grudging-cola.ngrok-free.dev/api/licencas */}
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-colors disabled:opacity-50">Enviar Solicitação</button>
        </div>
      </form>
    </div>
  );

  const renderApproveForm = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Aprovar Licença (Técnico)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Avaliação do processo {selectedLicenca?.id}</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <form className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Status</label>
          <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
            <option>APROVADA</option>
            <option>REJEITADA</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Definir Validade</label>
          <input type="date" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Parecer Técnico</label>
          <textarea rows={4} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Baseado nos regulamentos..."></textarea>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors">Confirmar Parecer</button>
        </div>
      </form>
    </div>
  );

  const renderRenewForm = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-sm mx-auto">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Renovar Licença</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Licença: <strong>{selectedLicenca?.id}</strong></p>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nova Data de Validade</label>
          <input type="date" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all" />
        </div>
        <div className="flex items-center justify-end gap-3 pt-4">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors">Renovar</button>
        </div>
      </div>
    </div>
  );

  const renderCancelForm = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-sm mx-auto">
      <h2 className="text-lg font-bold text-rose-600 dark:text-rose-400 mb-4">Cancelar Licença</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Você está prestes a cancelar a licença <strong>{selectedLicenca?.id}</strong>.</p>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Motivo (Opcional)</label>
          <textarea rows={3} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none dark:text-white transition-all"></textarea>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Voltar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition-colors">Cancelar Licença</button>
        </div>
      </div>
    </div>
  );

  const renderValidateModal = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-sm mx-auto flex flex-col items-center text-center">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Validação Pública</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Aponte a câmera para verificar a autenticidade</p>
      <div className="p-4 bg-white border border-slate-200 rounded-xl mb-6 shadow-sm">
        {/* Fake QR Code using an icon just for visualization */}
        <QrCode className="w-32 h-32 text-slate-900" />
      </div>
      <div className="w-full text-left space-y-2 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg mb-6">
        <p className="text-sm text-slate-600 dark:text-slate-300"><span className="font-semibold">Licença:</span> {selectedLicenca?.id}</p>
        <p className="text-sm text-slate-600 dark:text-slate-300"><span className="font-semibold">Estado:</span> <span className="text-emerald-600 dark:text-emerald-400 font-medium">Válida</span></p>
        <p className="text-sm text-slate-600 dark:text-slate-300"><span className="font-semibold">Validade até:</span> {selectedLicenca?.expiry}</p>
      </div>
      <button onClick={() => setCurrentView("list")} className="w-full px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">Fechar</button>
    </div>
  );

  const renderDetails = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Detalhes da Licença</h2>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Número da Licença</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedLicenca?.id}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Tipo</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedLicenca?.type}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Estado</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedLicenca?.status}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Obra</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedLicenca?.obraId}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Data de Emissão</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedLicenca?.emission}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Data de Validade</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedLicenca?.expiry}</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Parecer Técnico</p>
          <p className="text-sm font-medium text-slate-900 dark:text-white mt-1 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
            Os documentos estão conformes os requisitos de urbanização e o projeto respeita a legislação vigente.
          </p>
        </div>
      </div>
      <div className="flex justify-end pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">Voltar</button>
      </div>
    </div>
  );

  const renderPdfView = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-3xl mx-auto flex flex-col items-center text-center">
      <div className="w-full flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white text-left">Licença Digital Assinada</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 text-left">Documento oficial com validade jurídica</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      
      {/* Document Mock */}
      <div className="w-full aspect-[1/1.4] max-w-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-md p-8 flex flex-col justify-between relative mb-6">
        <div className="text-center border-b-2 border-slate-800 dark:border-slate-400 pb-4 mb-4">
          <ShieldCheck className="w-12 h-12 text-slate-800 dark:text-slate-400 mx-auto mb-2" />
          <h1 className="text-xl font-serif font-bold text-slate-900 dark:text-slate-200 uppercase tracking-widest">Alvará de Licença</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">Município da Beira</p>
        </div>
        <div className="flex-1 text-left space-y-4 font-serif text-slate-800 dark:text-slate-300">
          <p><strong>Número:</strong> {selectedLicenca?.id}</p>
          <p><strong>Tipo:</strong> {selectedLicenca?.type}</p>
          <p><strong>Obra Referência:</strong> {selectedLicenca?.obraId}</p>
          <p><strong>Emitido em:</strong> {selectedLicenca?.emission}</p>
          <p><strong>Válido até:</strong> {selectedLicenca?.expiry}</p>
          <p className="mt-8">Concede-se o presente alvará para a execução dos trabalhos descritos, sujeito às normas em vigor.</p>
        </div>
        <div className="mt-8 border-t border-slate-300 dark:border-slate-700 pt-4 flex justify-between items-end">
          <div className="text-left">
            <p className="text-xs text-slate-500">Assinado Digitalmente por:</p>
            <p className="font-bold text-sm text-slate-800 dark:text-slate-300">Departamento de Urbanismo</p>
          </div>
          <QrCode className="w-16 h-16 text-slate-800 dark:text-slate-400" />
        </div>
      </div>

      <div className="w-full flex justify-end gap-3">
        <button onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors">Voltar</button>
        <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm flex items-center gap-2">
          Baixar PDF
        </button>
      </div>
    </div>
  );

  const renderList = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Buscar licença por ID ou Obra..." className="w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"/>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
            <tr>
              <th className="px-6 py-3 font-medium">ID Licença</th>
              <th className="px-6 py-3 font-medium">Tipo / Obra</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Emissão/Validade</th>
              <th className="px-6 py-3 font-medium text-right">Ações Rápidas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/50">
            {licencasMock.map((licenca) => (
              <tr key={licenca.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">{licenca.id}</td>
                <td className="px-6 py-4">
                  <div className="text-slate-900 dark:text-slate-200 font-medium">{licenca.type}</div>
                  <div className="text-slate-500 dark:text-slate-400 text-xs text-blue-600 hover:underline cursor-pointer">{licenca.obraId}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                    ${licenca.status === 'APROVADA' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800/30' : ''}
                    ${licenca.status === 'PENDENTE_ANALISE' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800/30' : ''}
                    ${licenca.status === 'PENDENTE_PAGAMENTO' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/30' : ''}
                    ${licenca.status === 'EXPIRADA' ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800/30' : ''}
                  `}>
                    {licenca.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                  <div className="text-xs">E: {licenca.emission}</div>
                  <div className="text-xs">V: {licenca.expiry}</div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => { setSelectedLicenca(licenca); setCurrentView("details"); }} className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" title="Detalhes">
                      <FileText className="w-4 h-4" />
                    </button>
                    {isTecnico && licenca.status === 'PENDENTE_ANALISE' && (
                      <button onClick={() => { setSelectedLicenca(licenca); setCurrentView("approve"); }} className="px-2 py-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 rounded transition-colors text-xs font-medium flex items-center gap-1">
                        <ThumbsUp className="w-3.5 h-3.5" /> Aprovar
                      </button>
                    )}
                    {isTecnico && licenca.status === 'EXPIRADA' && (
                      <button onClick={() => { setSelectedLicenca(licenca); setCurrentView("renew"); }} className="px-2 py-1 bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 rounded transition-colors text-xs font-medium flex items-center gap-1">
                        <RefreshCw className="w-3.5 h-3.5" /> Renovar
                      </button>
                    )}
                    {licenca.status === 'APROVADA' && (
                      <button onClick={() => { setSelectedLicenca(licenca); setCurrentView("pdf"); }} className="px-2 py-1 bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 rounded transition-colors text-xs font-medium flex items-center gap-1" title="Ver PDF Assinado">
                        <ShieldCheck className="w-3.5 h-3.5" /> PDF
                      </button>
                    )}
                    {licenca.status === 'APROVADA' && (
                      <button onClick={() => { setSelectedLicenca(licenca); setCurrentView("validate"); }} className="px-2 py-1 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 rounded transition-colors text-xs font-medium flex items-center gap-1">
                        <QrCode className="w-3.5 h-3.5" /> Validar
                      </button>
                    )}
                    {(isAdmin || isTecnico) && (
                      <button onClick={() => { setSelectedLicenca(licenca); setCurrentView("cancel"); }} className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" title="Cancelar Licença">
                        <XCircle className="w-4 h-4" />
                      </button>
                    )}
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Gestão de Licenças</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Solicitação e aprovação de alvarás e licenças</p>
        </div>
        {currentView === "list" && isRequerente && (
          <button 
            onClick={() => setCurrentView("request")}
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Solicitar Licença
          </button>
        )}
      </div>

      {currentView === "list" && renderList()}
      {currentView === "request" && renderRequestForm()}
      {currentView === "approve" && renderApproveForm()}
      {currentView === "renew" && renderRenewForm()}
      {currentView === "cancel" && renderCancelForm()}
      {currentView === "validate" && renderValidateModal()}
      {currentView === "details" && renderDetails()}
      {currentView === "pdf" && renderPdfView()}
    </div>
  );
}