import React, { useState } from "react";
import { Plus, Search, Filter, MoreVertical, HardHat, MapPin, Calendar, Check, X, UserPlus, PlayCircle, CheckCircle } from "lucide-react";

// Roteamento planejado para o futuro (React Router v7 Data Mode):
// <Route path="obras" element={<ObrasLayout />}>
//   <Route index element={<ObrasList />} />
//   <Route path="nova" element={<ObraCreate />} />
//   <Route path=":id/designar" element={<ObraDesignate />} />
//   <Route path=":id/prosseguir" element={<ObraProsseguir />} />
//   <Route path=":id/concluir" element={<ObraConcluir />} />
// </Route>

const obrasMock = [
  { id: "OBR-2023-001", name: "Residencial Bosque Dourado", type: "Residencial", status: "EM CURSO", zone: "Norte", startDate: "10/05/2023", adminHasAssigned: true },
  { id: "OBR-2023-042", name: "Galeria Comercial Centro", type: "Comercial", status: "PLANEADA", zone: "Centro", startDate: "15/06/2023", adminHasAssigned: false },
  { id: "OBR-2023-087", name: "Reforma Escola Municipal", type: "Pública", status: "SUSPENSA", zone: "Leste", startDate: "01/04/2023", adminHasAssigned: true },
];

export function ObrasList({ currentRole }: { currentRole?: string }) {
  const [currentView, setCurrentView] = useState<"list" | "create" | "designate" | "prosseguir" | "conclude" | "details" | "delete">("list");
  const [selectedObra, setSelectedObra] = useState<any>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter actions based on role
  const isAdmin = currentRole === "Administrador";
  const isRequerente = currentRole === "Requerente";
  const isTecnico = currentRole === "Técnico";

  const handleCreateObra = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      description: formData.get("description"),
      address: formData.get("address"),
      zone: formData.get("zone"),
      coordinates: formData.get("coordinates"),
      startDate: formData.get("startDate"),
      endDate: formData.get("endDate"),
    };

    try {
      const response = await fetch("https://udder-grudging-cola.ngrok-free.dev/api/obras", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("authToken")}`
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Erro ao criar obra.");
      }

      alert("Obra criada com sucesso!");
      setCurrentView("list");
    } catch (err: any) {
      alert(err.message || "Erro ao salvar obra");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderCreateForm = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Criar Nova Obra (Requerente)</h2>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <form onSubmit={handleCreateObra} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nome da Obra</label>
            <input name="name" required type="text" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Ex: Edifício Horizonte" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Descrição Detalhada</label>
            <textarea name="description" required rows={3} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Descreva os detalhes da obra..."></textarea>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Endereço Completo</label>
            <input name="address" required type="text" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Rua, Número, Complemento" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Zona / Bairro</label>
            <select name="zone" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
              <option>Norte</option>
              <option>Sul</option>
              <option>Leste</option>
              <option>Oeste</option>
              <option>Centro</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Latitude / Longitude</label>
            <input name="coordinates" type="text" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="-19.832, 34.833" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Data de Início Prevista</label>
            <input name="startDate" required type="date" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Data de Fim Prevista</label>
            <input name="endDate" type="date" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" />
          </div>
        </div>
        
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          {/* Endpoint API: Criação de Obra POST https://udder-grudging-cola.ngrok-free.dev/api/obras */}
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-colors disabled:opacity-50">Salvar Obra</button>
        </div>
      </form>
    </div>
  );

  const renderDesignateForm = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Designação de Técnico e Fiscal (Admin)</h2>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-blue-700 dark:text-blue-400 font-medium">Obra Selecionada:</p>
        <p className="text-base text-slate-900 dark:text-slate-200 font-bold">{selectedObra?.name} ({selectedObra?.id})</p>
      </div>
      <form className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Selecionar Técnico</label>
            <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
              <option value="">Selecione um técnico...</option>
              <option>Carlos Mendes (Técnico Sênior)</option>
              <option>Ana Clara (Técnico Pleno)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Selecionar Fiscal</label>
            <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
              <option value="">Selecione um fiscal...</option>
              <option>Paulo Santos (Fiscal de Campo)</option>
              <option>Roberto Almeida (Fiscal Ambiental)</option>
            </select>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors">Confirmar Designação</button>
        </div>
      </form>
    </div>
  );

  const renderProsseguirForm = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Prosseguir Obra (Técnico)</h2>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
        <p className="text-sm text-slate-500 dark:text-slate-400">Obra:</p>
        <p className="text-base text-slate-900 dark:text-slate-200 font-bold mb-2">{selectedObra?.name} ({selectedObra?.id})</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">Estado Atual:</p>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800/30">
          SUSPENSA
        </span>
      </div>
      <form className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Novo Estado</label>
          <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
            <option>EM CURSO</option>
            <option>SUSPENSA</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Observações (Opcional)</label>
          <textarea rows={3} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all"></textarea>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors">Prosseguir Obra</button>
        </div>
      </form>
    </div>
  );

  const renderConcluirForm = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Conclusão da Obra (Técnico)</h2>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      
      <div className="space-y-4 mb-6">
        <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">Verificação Automática</h3>
        
        <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800/30 rounded-lg">
          <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-sm text-emerald-800 dark:text-emerald-300">Licença Aprovada</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800/30 rounded-lg">
          <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-sm text-emerald-800 dark:text-emerald-300">Relatório Final Enviado</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800/30 rounded-lg">
          <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-sm text-emerald-800 dark:text-emerald-300">Fotos Fiscais Anexadas</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors">Concluir Obra</button>
      </div>
    </div>
  );

  const renderDetails = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Detalhes da Obra</h2>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-2 mb-3">Informações Gerais</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">ID da Obra</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedObra?.id}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Nome</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedObra?.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Estado</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedObra?.status}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Zona</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedObra?.zone}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-2 mb-3">Equipa Técnica</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Técnico Responsável</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedObra?.adminHasAssigned ? "Carlos Mendes" : "Não atribuído"}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Fiscal Responsável</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedObra?.adminHasAssigned ? "Paulo Santos" : "Não atribuído"}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-2 mb-3">Requerente</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Nome</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">Empresa Construções Lda</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Contato</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">+258 84 123 4567</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-end pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">Voltar</button>
      </div>
    </div>
  );

  const renderDelete = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-sm mx-auto">
      <h2 className="text-lg font-bold text-rose-600 dark:text-rose-400 mb-4">Eliminar Obra</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Deseja remover esta obra ({selectedObra?.id})? Esta ação não pode ser desfeita.</p>
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition-colors">Remover</button>
      </div>
    </div>
  );

  const renderList = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Buscar por ID ou Nome..." className="w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"/>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <Filter className="w-4 h-4" />
          Filtros
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
            <tr>
              <th className="px-6 py-3 font-medium">ID da Obra</th>
              <th className="px-6 py-3 font-medium">Nome / Tipo</th>
              <th className="px-6 py-3 font-medium">Zona</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium text-right">Ações Rápidas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/50">
            {obrasMock.map((obra) => (
              <tr key={obra.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">{obra.id}</td>
                <td className="px-6 py-4">
                  <div className="text-slate-900 dark:text-slate-200 font-medium">{obra.name}</div>
                  <div className="text-slate-500 dark:text-slate-400 text-xs">{obra.type}</div>
                </td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300 flex items-center gap-1 mt-2">
                  <MapPin className="w-3.5 h-3.5" />
                  {obra.zone}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                    ${obra.status === 'EM CURSO' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/30' : ''}
                    ${obra.status === 'PLANEADA' ? 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' : ''}
                    ${obra.status === 'SUSPENSA' ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800/30' : ''}
                  `}>
                    {obra.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => { setSelectedObra(obra); setCurrentView("details"); }} className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" title="Ver Detalhes">
                      <Search className="w-4 h-4" />
                    </button>
                    {/* Admin Actions */}
                    {isAdmin && !obra.adminHasAssigned && obra.status === 'PLANEADA' && (
                      <button onClick={() => { setSelectedObra(obra); setCurrentView("designate"); }} className="flex items-center gap-1 px-2 py-1 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/20 dark:text-indigo-400 rounded transition-colors text-xs font-medium" title="Designar Técnico e Fiscal">
                        <UserPlus className="w-3.5 h-3.5" /> Designar
                      </button>
                    )}
                    {isAdmin && (
                      <button onClick={() => { setSelectedObra(obra); setCurrentView("delete"); }} className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" title="Eliminar Obra">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    {/* Técnico Actions */}
                    {isTecnico && (obra.status === 'SUSPENSA' || obra.status === 'EM CURSO') && (
                      <button onClick={() => { setSelectedObra(obra); setCurrentView("prosseguir"); }} className="flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-600 hover:bg-amber-100 dark:bg-amber-900/20 dark:text-amber-400 rounded transition-colors text-xs font-medium" title="Prosseguir Obra">
                        <PlayCircle className="w-3.5 h-3.5" /> Prosseguir
                      </button>
                    )}
                    {isTecnico && obra.status === 'EM CURSO' && (
                      <button onClick={() => { setSelectedObra(obra); setCurrentView("conclude"); }} className="flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 rounded transition-colors text-xs font-medium" title="Concluir Obra">
                        <Check className="w-3.5 h-3.5" /> Concluir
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Gestão de Obras</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Acompanhe e registre obras no município</p>
        </div>
        {currentView === "list" && isRequerente && (
          <button 
            onClick={() => setCurrentView("create")}
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Nova Obra
          </button>
        )}
      </div>

      {currentView === "list" && renderList()}
      {currentView === "create" && renderCreateForm()}
      {currentView === "designate" && renderDesignateForm()}
      {currentView === "prosseguir" && renderProsseguirForm()}
      {currentView === "conclude" && renderConcluirForm()}
      {currentView === "details" && renderDetails()}
      {currentView === "delete" && renderDelete()}
    </div>
  );
}