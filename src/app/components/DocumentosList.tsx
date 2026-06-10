import React, { useState } from "react";
import { Search, Filter, MoreVertical, Upload, Download, Eye, FileText, File, FolderOpen, Trash2, CheckCircle2, AlertCircle, X, ShieldCheck } from "lucide-react";

// Roteamento planejado para o futuro (React Router v7 Data Mode):
// <Route path="documentos" element={<DocumentosLayout />}>
//   <Route index element={<DocumentosList />} />
//   <Route path="upload/documento" element={<UploadDocumento />} />
//   <Route path="upload/comprovativo" element={<UploadComprovativo />} />
//   <Route path=":id/obter-comprovativo" element={<ObterComprovativo />} />
// </Route>

const documentosMock = [
  { id: "DOC-2023-104", name: "Planta Arquitetônica v2.pdf", type: "Planta", size: "4.2 MB", relation: "OBR-2023-001", date: "16/05/2023", status: "VALIDADO" },
  { id: "DOC-2023-103", name: "Alvará Antigo 2022.pdf", type: "Documento Legal", size: "1.1 MB", relation: "LIC-2023-A04", date: "10/01/2022", status: "EXPIRADO" },
  { id: "DOC-2023-102", name: "Comprovante de Pagamento.png", type: "Comprovante", size: "850 KB", relation: "GUI-2023-091", date: "15/05/2023", status: "EM_ANALISE" },
  { id: "DOC-2023-101", name: "Relatório de Vistoria_01.pdf", type: "Relatório", size: "2.5 MB", relation: "FISC-2023-11", date: "15/05/2023", status: "VALIDADO" },
  { id: "DOC-2023-100", name: "Memorial Descritivo.docx", type: "Documentação", size: "1.8 MB", relation: "OBR-2023-042", date: "12/05/2023", status: "EM_ANALISE" },
];

export function DocumentosList({ currentRole }: { currentRole?: string }) {
  const [currentView, setCurrentView] = useState<"list" | "upload-doc" | "upload-comp" | "obter-comp" | "remove">("list");
  const [selectedDoc, setSelectedDoc] = useState<any>(null);

  const isRequerente = currentRole === "Requerente";
  const isAdmin = currentRole === "Administrador";

  const renderUploadDocumento = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upload de Documento (Requerente)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Anexar documentos obrigatórios</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <form className="space-y-6">
        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
          <Upload className="w-8 h-8 text-blue-500 mb-3" />
          <p className="text-sm font-medium text-slate-900 dark:text-slate-200">Clique para selecionar ou arraste o arquivo</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">PDF, DOCX, PNG, JPG (Max. 10MB)</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Selecionar Licença</label>
            <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
              <option>LIC-2023-A02 (Construção Nova)</option>
              <option>LIC-2023-A03 (Demolição)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Tipo de Documento</label>
            <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
              <option>BI do Requerente</option>
              <option>NUIT</option>
              <option>Planta de Localização</option>
              <option>Projeto Arquitetônico</option>
              <option>DUAT</option>
            </select>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Descrição Opcional</label>
            <textarea rows={2} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all" placeholder="Adicione notas se necessário..."></textarea>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-colors">Fazer Upload</button>
        </div>
      </form>
    </div>
  );

  const renderUploadComprovativo = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upload de Comprovativo (Requerente)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Envie o comprovante de pagamento da guia</p>
        </div>
        <button onClick={() => setCurrentView("list")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
      </div>
      <form className="space-y-6">
        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
          <Upload className="w-8 h-8 text-blue-500 mb-3" />
          <p className="text-sm font-medium text-slate-900 dark:text-slate-200">Clique para selecionar ou arraste o recibo</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">PDF, PNG, JPG (Max. 5MB)</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Selecionar Licença Vinculada</label>
          <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all">
            <option>LIC-2023-A02 (Pendente Pagamento)</option>
          </select>
        </div>
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
          <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-colors">Enviar Comprovativo</button>
        </div>
      </form>
    </div>
  );

  const renderObterComprovativo = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-sm mx-auto text-center">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Comprovativo de Pagamento</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Documento submetido pelo requerente</p>
      <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-2xl mx-auto flex items-center justify-center mb-6">
        <FileText className="w-12 h-12 text-slate-400" />
      </div>
      <p className="text-sm font-medium text-slate-900 dark:text-slate-200 mb-1">{selectedDoc?.name || "comprovativo_final.pdf"}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Enviado em: 15/05/2023 • 850 KB</p>
      <div className="flex flex-col gap-2">
        <button onClick={() => setCurrentView("list")} className="w-full flex justify-center items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm">
          <Download className="w-4 h-4" /> Baixar Documento
        </button>
        <button onClick={() => setCurrentView("list")} className="w-full px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors">
          Fechar
        </button>
      </div>
    </div>
  );

  const renderRemove = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 animate-in slide-in-from-bottom-4 fade-in duration-300 max-w-sm mx-auto">
      <h2 className="text-lg font-bold text-rose-600 dark:text-rose-400 mb-4">Remover Documento</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Tem certeza que deseja apagar o documento <strong>{selectedDoc?.name}</strong>? Esta ação não poderá ser desfeita.</p>
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
        <button type="button" onClick={() => setCurrentView("list")} className="px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition-colors flex items-center gap-2">
          <Trash2 className="w-4 h-4" /> Remover
        </button>
      </div>
    </div>
  );

  const renderList = () => (
    <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por nome, tipo ou referência..." 
            className="w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <FolderOpen className="w-4 h-4" /> Categorias
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
            <tr>
              <th className="px-6 py-3 font-medium">Nome do Arquivo</th>
              <th className="px-6 py-3 font-medium">Referência</th>
              <th className="px-6 py-3 font-medium">Tamanho</th>
              <th className="px-6 py-3 font-medium">Data de Envio</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/50">
            {documentosMock.map((doc) => (
              <tr key={doc.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      doc.name.endsWith('.pdf') ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' :
                      doc.name.endsWith('.png') ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' :
                      'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                    }`}>
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 dark:text-slate-200">{doc.name}</div>
                      <div className="text-slate-500 dark:text-slate-400 text-xs">{doc.type}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer font-medium">
                    {doc.relation}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{doc.size}</td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{doc.date}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border gap-1
                    ${doc.status === 'VALIDADO' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800/30' : ''}
                    ${doc.status === 'EM_ANALISE' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800/30' : ''}
                    ${doc.status === 'EXPIRADO' ? 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' : ''}
                  `}>
                    {doc.status === 'VALIDADO' && <CheckCircle2 className="w-3 h-3" />}
                    {doc.status === 'EM_ANALISE' && <AlertCircle className="w-3 h-3" />}
                    {doc.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                  <button onClick={() => { setSelectedDoc(doc); setCurrentView("obter-comp"); }} className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" title="Visualizar">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" title="Baixar">
                    <Download className="w-4 h-4" />
                  </button>
                  {(isAdmin || isRequerente) && (
                    <button onClick={() => { setSelectedDoc(doc); setCurrentView("remove"); }} className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" title="Remover">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Repositório de Documentos</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Gestão centralizada de arquivos, plantas e comprovantes</p>
        </div>
        {currentView === "list" && isRequerente && (
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentView("upload-comp")}
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
            >
              <Upload className="w-4 h-4" />
              Enviar Comprovativo
            </button>
            <button 
              onClick={() => setCurrentView("upload-doc")}
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
            >
              <Upload className="w-4 h-4" />
              Enviar Documento
            </button>
          </div>
        )}
      </div>

      {currentView === "list" && renderList()}
      {currentView === "upload-doc" && renderUploadDocumento()}
      {currentView === "upload-comp" && renderUploadComprovativo()}
      {currentView === "obter-comp" && renderObterComprovativo()}
      {currentView === "remove" && renderRemove()}
    </div>
  );
}