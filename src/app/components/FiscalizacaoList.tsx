import React, { useState } from "react";
import { Camera, FileText, AlertTriangle, Search, Filter, MoreVertical, MapPin, X, Upload } from "lucide-react";

// Roteamento planejado para o futuro (React Router v7 Data Mode):
// <Route path="fiscalizacao" element={<FiscalizacaoLayout />}>
//   <Route index element={<FiscalizacaoList />} />
//   <Route path="upload-fotos" element={<UploadFotosFiscais />} />
//   <Route path="upload-relatorio" element={<UploadRelatorioFiscal />} />
//   <Route path="aplicar-multa" element={<AplicarMulta />} />
// </Route>

const fiscalizacoesMock = [
  { id: "FISC-2023-11", obra: "Residencial Bosque Dourado", date: "15/05/2023", inspector: "Carlos Mendes", status: "REGULAR", hasPhotos: true, hasReport: true },
  { id: "FISC-2023-10", obra: "Galeria Comercial Centro", date: "12/05/2023", inspector: "Ana Costa", status: "IRREGULARIDADE_ENCONTRADA", hasPhotos: true, hasReport: true },
  { id: "FISC-2023-09", obra: "Reforma Escola Municipal", date: "05/05/2023", inspector: "Carlos Mendes", status: "EM_AUTUACAO", hasPhotos: true, hasReport: false },
];

export function FiscalizacaoList({ currentRole }: { currentRole?: string }) {
  const [currentView, setCurrentView] = useState<"list" | "upload-fotos" | "upload-relatorio" | "aplicar-multa">("list");
  const [selectedObra, setSelectedObra] = useState<any>(null);

  const isFiscal = currentRole === "Fiscal";

  const renderUploadFotos = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upload de Fotos Fiscais (Fiscal)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Anexe imagens da vistoria no local</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <form className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Selecionar Obra</label>
          <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
            <option>OBR-2023-001 - Residencial Bosque Dourado</option>
            <option>OBR-2023-042 - Galeria Comercial Centro</option>
          </select>
        </div>
        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
          <Camera className="w-8 h-8 text-blue-500 mb-3" />
          <p className="text-sm font-medium text-slate-900 dark:text-slate-200">Clique para selecionar fotos ou arraste</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">PNG, JPG, JPEG (Múltiplos arquivos permitidos)</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Descrição / Notas da Vistoria</label>
          <textarea rows={3} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Descreva os detalhes observados..."></textarea>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-colors flex items-center gap-2">
            <Upload className="w-4 h-4" /> Enviar Fotos
          </button>
        </div>
      </form>
    </div>
  );

  const renderUploadRelatorio = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upload de Relatório Fiscal (Fiscal)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Anexe o relatório formal da vistoria</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <form className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Selecionar Obra</label>
          <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
            <option>OBR-2023-001 - Residencial Bosque Dourado</option>
          </select>
        </div>
        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
          <FileText className="w-8 h-8 text-emerald-500 mb-3" />
          <p className="text-sm font-medium text-slate-900 dark:text-slate-200">Selecione o arquivo do relatório</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">PDF ou DOCX (Max. 5MB)</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Resumo / Conclusões Principais</label>
          <textarea rows={3} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Resumo do relatório..."></textarea>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors flex items-center gap-2">
            <Upload className="w-4 h-4" /> Enviar Relatório
          </button>
        </div>
      </form>
    </div>
  );

  const renderAplicarMulta = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-rose-600 dark:text-rose-400">Aplicação de Multa (Fiscal)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Registrar infração identificada</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <form className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Selecionar Obra Infratora</label>
          <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none text-slate-900 dark:text-white transition-all">
            <option>OBR-2023-112 - Condomínio Vista Mar</option>
            <option>OBR-2023-087 - Reforma Escola Municipal</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Valor da Multa Sugerido (MT)</label>
          <input type="number" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Ex: 5000" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Descrição da Infração</label>
          <textarea rows={4} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Descreva os motivos da multa..."></textarea>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition-colors flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Aplicar Multa
          </button>
        </div>
      </form>
    </div>
  );

  const renderList = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Buscar por ID, Obra ou Fiscal..." className="w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"/>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
            <tr>
              <th className="px-6 py-3 font-medium">ID Inspeção</th>
              <th className="px-6 py-3 font-medium">Obra</th>
              <th className="px-6 py-3 font-medium">Data</th>
              <th className="px-6 py-3 font-medium">Fiscal</th>
              <th className="px-6 py-3 font-medium">Anexos</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/50">
            {fiscalizacoesMock.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">{item.id}</td>
                <td className="px-6 py-4 text-slate-900 dark:text-slate-200 font-medium">{item.obra}</td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{item.date}</td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{item.inspector}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {item.hasPhotos && <Camera className="w-4 h-4 text-blue-500" title="Contém Fotos" />}
                    {item.hasReport && <FileText className="w-4 h-4 text-emerald-500" title="Contém Relatório" />}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                    ${item.status === 'REGULAR' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800/30' : ''}
                    ${item.status === 'IRREGULARIDADE_ENCONTRADA' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800/30' : ''}
                    ${item.status === 'EM_AUTUACAO' ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800/30' : ''}
                  `}>
                    {item.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  {isFiscal && (
                    <button onClick={() => setCurrentView("aplicar-multa")} className="px-2 py-1 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-900/20 dark:text-rose-400 rounded transition-colors text-xs font-medium flex items-center gap-1" title="Aplicar Multa">
                      <AlertTriangle className="w-3.5 h-3.5" /> Autuar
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Fiscalização</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Acompanhamento, relatórios e autuações</p>
        </div>
        {currentView === "list" && isFiscal && (
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentView("upload-fotos")}
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
            >
              <Camera className="w-4 h-4" />
              Upload de Fotos
            </button>
            <button 
              onClick={() => setCurrentView("upload-relatorio")}
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
            >
              <FileText className="w-4 h-4" />
              Novo Relatório
            </button>
          </div>
        )}
      </div>

      {currentView === "list" && renderList()}
      {currentView === "upload-fotos" && renderUploadFotos()}
      {currentView === "upload-relatorio" && renderUploadRelatorio()}
      {currentView === "aplicar-multa" && renderAplicarMulta()}
    </div>
  );
}