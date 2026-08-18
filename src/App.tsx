import React, { useState } from 'react';
import { Plus, Trash2, Printer, FileText } from 'lucide-react';
import * as htmlToImage from 'html-to-image';
import { jsPDF } from 'jspdf';
import { TermData, KeyItem } from './types';
import { formatCPF } from './utils/format';
import { DocumentPreview } from './components/DocumentPreview';

const initialData: TermData = {
  locadorName: '',
  locadorCpf: '',
  locatarioName: '',
  locatarioCpf: '',
  address: '',
  propertyType: 'Residencial',
  deliveryDate: new Date().toISOString().split('T')[0],
  deliveryTime: '',
  corretorName: '',
  items: [
    { id: '1', description: 'Chaves da porta principal', quantity: 2 },
    { id: '2', description: 'Controle do portão da garagem', quantity: 1 }
  ]
};

export default function App() {
  const [data, setData] = useState<TermData>(initialData);
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemQtd, setNewItemQtd] = useState('1');

  const handleChange = (field: keyof TermData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleCpfChange = (field: 'locadorCpf' | 'locatarioCpf', value: string) => {
    handleChange(field, formatCPF(value));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemDesc.trim()) return;
    
    const newItem: KeyItem = {
      id: Date.now().toString(),
      description: newItemDesc,
      quantity: parseInt(newItemQtd) || 1
    };
    
    setData(prev => ({ ...prev, items: [...prev.items, newItem] }));
    setNewItemDesc('');
    setNewItemQtd('1');
  };

  const handleRemoveItem = (id: string) => {
    setData(prev => ({ ...prev, items: prev.items.filter(i => i.id !== id) }));
  };

  const handlePrint = async () => {
    const pages = document.querySelectorAll('.pdf-page-element');
    if (!pages || pages.length === 0) return;

    const printContainer = document.getElementById('print-container');
    const scrollContainer = printContainer?.parentElement;
    
    const originalTransform = printContainer ? printContainer.style.transform : '';
    const originalOverflow = scrollContainer ? scrollContainer.style.overflow : '';
    const originalHeight = scrollContainer ? scrollContainer.style.height : '';

    if (printContainer) {
      printContainer.style.transform = 'none';
    }
    if (scrollContainer) {
      scrollContainer.style.overflow = 'visible';
      scrollContainer.style.height = 'auto';
    }

    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      for (let i = 0; i < pages.length; i++) {
        const pageEl = pages[i] as HTMLElement;
        const dataUrl = await htmlToImage.toPng(pageEl, {
          quality: 0.98,
          pixelRatio: 2,
          backgroundColor: '#ffffff'
        });

        const imgProps = pdf.getImageProperties(dataUrl);
        const pdfWidth = 210; // A4 width in mm
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        if (i === 0) {
          // Capa
          pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
        } else {
          // Conteudo - Adiciona uma pagina com a altura exata da imagem, para nao cortar nada
          pdf.addPage([pdfWidth, pdfHeight]);
          pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
        }
      }

      pdf.save(`termo_entrega_chaves_${data.locatarioName.replace(/\\s+/g, '_') || 'documento'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      if (printContainer) {
        printContainer.style.transform = originalTransform;
      }
      if (scrollContainer) {
        scrollContainer.style.overflow = originalOverflow;
        scrollContainer.style.height = originalHeight;
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row overflow-hidden font-sans">
      
      {/* Left Panel - UI / Form */}
      <div id="ui-panel" className="w-full md:w-[450px] lg:w-[480px] bg-[#1E2328] text-white border-r border-[#15191C] flex flex-col h-screen z-10 shadow-2xl relative">
        
        <div className="p-8 shrink-0 relative overflow-hidden">
          <div className="w-[52px] h-[52px] mb-4">
            <img src={`${import.meta.env.BASE_URL}icon_app_dark_1024.png`} alt="App Icon" className="w-full h-full object-contain rounded-[14px] shadow-lg shadow-black/20" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Gerador de Termo</h1>
          <p className="text-slate-400 text-sm mt-1">Gestão Imobiliária Digital</p>
        </div>

        <div className="flex-1 overflow-y-auto px-8 pb-8 space-y-8 scroll-smooth">
          
          {/* Locador Info */}
          <section className="space-y-4">
            <h3 className="font-semibold text-slate-500 border-b border-[#15191C] pb-2 text-[10px] uppercase tracking-widest">Dados do Locador</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">NOME COMPLETO</label>
                <input 
                  type="text" 
                  value={data.locadorName} 
                  onChange={e => handleChange('locadorName', e.target.value)}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500"
                  placeholder="Ex: João da Silva"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">CPF</label>
                <input 
                  type="text" 
                  value={data.locadorCpf} 
                  onChange={e => handleCpfChange('locadorCpf', e.target.value)}
                  maxLength={14}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500"
                  placeholder="000.000.000-00"
                />
              </div>
            </div>
          </section>

          {/* Locatário Info */}
          <section className="space-y-4">
            <h3 className="font-semibold text-slate-500 border-b border-[#15191C] pb-2 text-[10px] uppercase tracking-widest">Dados do Locatário</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">NOME COMPLETO</label>
                <input 
                  type="text" 
                  value={data.locatarioName} 
                  onChange={e => handleChange('locatarioName', e.target.value)}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500"
                  placeholder="Ex: Maria Oliveira"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">CPF</label>
                <input 
                  type="text" 
                  value={data.locatarioCpf} 
                  onChange={e => handleCpfChange('locatarioCpf', e.target.value)}
                  maxLength={14}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500"
                  placeholder="000.000.000-00"
                />
              </div>
            </div>
          </section>

          {/* Imóvel e Entrega */}
          <section className="space-y-4">
            <h3 className="font-semibold text-slate-500 border-b border-[#15191C] pb-2 text-[10px] uppercase tracking-widest">Imóvel e Entrega</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">ENDEREÇO COMPLETO</label>
                <input 
                  type="text" 
                  value={data.address} 
                  onChange={e => handleChange('address', e.target.value)}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500"
                  placeholder="Rua, número, complemento, bairro"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">TIPO DE IMÓVEL</label>
                <select
                  value={data.propertyType}
                  onChange={e => handleChange('propertyType', e.target.value)}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white"
                >
                  <option value="Residencial">Residencial</option>
                  <option value="Comercial">Comercial</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Terreno">Terreno</option>
                  <option value="Outro">Outro</option>
                </select>
                {data.propertyType === 'Outro' && (
                  <input
                    type="text"
                    value={data.propertyTypeOther || ''}
                    onChange={e => handleChange('propertyTypeOther', e.target.value)}
                    className="w-full mt-2 p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500"
                    placeholder="Especifique o tipo..."
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">DATA DE ENTREGA</label>
                  <input 
                    type="date" 
                    value={data.deliveryDate} 
                    onChange={e => handleChange('deliveryDate', e.target.value)}
                    className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500 [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">HORÁRIO</label>
                  <input 
                    type="time" 
                    value={data.deliveryTime} 
                    onChange={e => handleChange('deliveryTime', e.target.value)}
                    className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500 [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-1.5 tracking-wider">NOME DO CORRETOR / RESPONSÁVEL</label>
                <input 
                  type="text" 
                  value={data.corretorName} 
                  onChange={e => handleChange('corretorName', e.target.value)}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] focus:border-transparent outline-none transition-all text-sm text-white placeholder-slate-500"
                  placeholder="Nome do responsável"
                />
              </div>
            </div>
          </section>

          {/* Itens */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#15191C] pb-2">
              <h3 className="font-semibold text-slate-500 text-[10px] uppercase tracking-widest">Itens Entregues</h3>
              <span className="text-[10px] text-slate-500">Opcional</span>
            </div>
            
            <form onSubmit={handleAddItem} className="flex gap-2">
              <input 
                type="text" 
                value={newItemDesc}
                onChange={e => setNewItemDesc(e.target.value)}
                placeholder="Descrição (ex: Controle Portão)"
                className="flex-1 p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] outline-none text-sm text-white placeholder-slate-500 transition-all"
              />
              <input 
                type="number" 
                min="1"
                value={newItemQtd}
                onChange={e => setNewItemQtd(e.target.value)}
                className="w-16 p-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-[#E86E25] outline-none text-sm text-white text-center transition-all"
              />
              <button 
                type="submit"
                disabled={!newItemDesc.trim()}
                className="bg-[#E86E25] text-white p-2.5 rounded-lg hover:bg-[#d65f1a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus size={20} />
              </button>
            </form>

            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-sm">
              {data.items.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  <p>Nenhum item adicionado.</p>
                  <p className="text-xs mt-1">O documento terá linhas para preenchimento manual.</p>
                </div>
              ) : (
                <ul className="divide-y divide-slate-700/50">
                  {data.items.map(item => (
                    <li key={item.id} className="p-3 flex items-center justify-between group hover:bg-slate-700/50 transition-colors">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-200">{item.description}</span>
                        <span className="text-[11px] text-slate-400 uppercase tracking-wider">{item.quantity} unidade{item.quantity > 1 ? 's' : ''}</span>
                      </div>
                      <button 
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-md hover:bg-red-500/10"
                        title="Remover"
                      >
                        <Trash2 size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-[#1E2328] border-t border-[#15191C] shrink-0">
          <button 
            onClick={handlePrint}
            className="w-full py-3 px-4 bg-[#E86E25] hover:bg-[#d65f1a] text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-colors shadow-lg shadow-orange-900/20"
          >
            <FileText size={18} />
            Gerar arquivo
          </button>
        </div>
      </div>

      {/* Right Panel - Document Preview Container */}
      <div className="flex-1 overflow-y-auto flex justify-center p-4 md:p-8 lg:p-12 relative items-start print:p-0 print:overflow-visible">
        <div id="print-container" className="origin-top transform scale-[0.6] sm:scale-75 md:scale-75 lg:scale-90 xl:scale-100 transition-transform shadow-sm print:transform-none print:shadow-none print:w-full">
          <DocumentPreview data={data} />
        </div>
      </div>

    </div>
  );
}
