import React from 'react';
import { TermData } from '../types';

interface DocumentPreviewProps {
  data: TermData;
}

export function DocumentPreview({ data }: DocumentPreviewProps) {
  const formattedDate = data.deliveryDate 
    ? new Date(data.deliveryDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }) 
    : '___/___/______';

  const monthYear = data.deliveryDate 
    ? (() => {
        const d = new Date(data.deliveryDate);
        return `${String(d.getUTCMonth() + 1).padStart(2, '0')} / ${d.getUTCFullYear()}`;
      })()
    : '___ / ______';

  return (
    <div id="print-area" className="flex flex-col bg-gray-100 print:bg-white shadow-xl ring-1 ring-gray-900/5 mx-auto">
      
      {/* PÁGINA 1 - CAPA */}
      <div 
        className="pdf-page-element text-white h-[1123px] w-[794px] mx-auto p-16 relative box-border flex flex-col font-sans overflow-hidden" 
        style={{ 
          backgroundImage: 'linear-gradient(to bottom, rgba(30, 35, 40, 0.85), rgba(20, 24, 28, 0.95)), url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          WebkitPrintColorAdjust: 'exact', 
          printColorAdjust: 'exact', 
          pageBreakAfter: 'always' 
        }}
      >
        
        <div className="print:p-16 flex flex-col h-full flex-1 relative z-10">
          {/* Top */}
          <div className="flex justify-between items-start">
            <div className="mt-8 bg-white/90 p-4 rounded-xl shadow-lg">
              <img src={`${import.meta.env.BASE_URL}logo_horizontal_color_transparent.png`} alt="Morada Urbana" className="h-[48px] object-contain" />
            </div>
          </div>

          {/* Middle */}
          <div className="flex-1 flex flex-col justify-center">
            <p className="text-[#8a8d91] text-[14px] leading-relaxed max-w-[450px] uppercase mb-20 tracking-wider">
              SOLUÇÕES IMOBILIÁRIAS PERSONALIZADAS COM FOCO EM EXCELÊNCIA, TRANSPARÊNCIA E VALORIZAÇÃO PATRIMONIAL.
            </p>

            <h2 className="text-[#E86E25] font-bold tracking-[0.1em] text-[14px] mb-4">DOCUMENTO DE REFERÊNCIA</h2>
            <h3 className="text-white font-bold text-[56px] leading-[1.1] max-w-2xl uppercase tracking-wide">
              Termo de<br/>Entrega de<br/>Chaves
            </h3>
          </div>

          {/* Bottom */}
          <div className="flex justify-between items-end pb-8">
            <div>
              <p className="text-[#8a8d91] text-[12px] tracking-[0.1em] mb-1 uppercase">PREPARADO POR</p>
              <p className="text-white text-[14px] tracking-wide uppercase">EQUIPE MORADA URBANA</p>
            </div>
          </div>
        </div>
      </div>

      {/* PÁGINA 2 - CONTEÚDO */}
      <div className="pdf-page-element bg-white text-gray-900 min-h-[1123px] w-[794px] mx-auto py-16 px-20 relative box-border flex flex-col font-sans break-before-page">
        
        <div className="print:px-4 print:py-8 flex flex-col h-full flex-1">
          {/* Header exactly like PDF */}
          <header className="flex justify-between items-start mb-16">
            <h2 className="text-[28px] font-bold text-[#8a8d91] tracking-tight mt-1">Termo de entrega de chaves</h2>
            <div className="flex items-center">
              <img src={`${import.meta.env.BASE_URL}logo_horizontal_color_transparent.png`} alt="Morada Urbana" className="h-[48px] object-contain" />
            </div>
          </header>

          {/* Info Section strictly formatted like the PDF rows */}
          <section className="text-[12px] text-gray-900 space-y-2 mb-8">
            <div className="grid grid-cols-[100px_1fr] gap-4 items-center">
              <span className="text-[#8a8d91] font-bold">LOCADOR(A):</span>
              <span>{data.locadorName || '___________________________________________________________'}</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-4 items-center">
              <span className="text-[#8a8d91] font-bold">CPF/CNPJ:</span>
              <span>{data.locadorCpf || '___________________________________________________________'}</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-4 items-center">
              <span className="text-[#8a8d91] font-bold">LOCATÁRIO(A):</span>
              <span>{data.locatarioName || '___________________________________________________________'}</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-4 items-center">
              <span className="text-[#8a8d91] font-bold">CPF/CNPJ:</span>
              <span>{data.locatarioCpf || '___________________________________________________________'}</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-4 items-center">
              <span className="text-[#8a8d91] font-bold">IMOBILIÁRIA:</span>
              <span>Morada Urbana Consultoria Imobiliária</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-4 items-center">
              <span className="text-[#8a8d91] font-bold">CNPJ:</span>
              <span>52.098.528/0001-49</span>
            </div>
          </section>

          {/* Section 1 */}
          <section className="mb-6">
            <h3 className="text-[12px] font-bold text-[#1E2328] tracking-[0.05em] mb-2 uppercase">1. Identificação do Imóvel</h3>
            <div className="border-t-2 border-[#1E2328] mb-3"></div>
            <div className="text-[12px] px-2 space-y-2">
              <p><span className="font-bold text-[#8a8d91]">Endereço:</span> {data.address || '_________________________________________________________________________________________________'}</p>
              <div className="flex gap-4 items-center flex-wrap">
                <span className="font-bold text-[#8a8d91]">Tipo de imóvel:</span>
                <label className="flex items-center gap-1"><div className="w-3 h-3 border border-gray-800 flex items-center justify-center font-bold text-[10px]">{data.propertyType === 'Residencial' && 'X'}</div> Residencial</label>
                <label className="flex items-center gap-1"><div className="w-3 h-3 border border-gray-800 flex items-center justify-center font-bold text-[10px]">{data.propertyType === 'Comercial' && 'X'}</div> Comercial</label>
                <label className="flex items-center gap-1"><div className="w-3 h-3 border border-gray-800 flex items-center justify-center font-bold text-[10px]">{data.propertyType === 'Industrial' && 'X'}</div> Industrial</label>
                <label className="flex items-center gap-1"><div className="w-3 h-3 border border-gray-800 flex items-center justify-center font-bold text-[10px]">{data.propertyType === 'Terreno' && 'X'}</div> Terreno</label>
                <label className="flex items-center gap-1"><div className="w-3 h-3 border border-gray-800 flex items-center justify-center font-bold text-[10px]">{data.propertyType === 'Outro' && 'X'}</div> Outro: {data.propertyType === 'Outro' ? (data.propertyTypeOther || '_______________') : '_______________'}</label>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="mb-6">
            <h3 className="text-[12px] font-bold text-[#1E2328] tracking-[0.05em] mb-2 uppercase">2. Entrega das Chaves</h3>
            <div className="border-t-2 border-[#1E2328] mb-3"></div>
            <p className="text-[12px] text-gray-700 leading-relaxed text-justify px-2">
              Pelo presente instrumento, o(a) LOCADOR(A), por intermédio da IMOBILIÁRIA acima identificada, entrega ao(à) LOCATÁRIO(A), nesta data, a posse do imóvel acima descrito, em conformidade com o Contrato de Locação firmado entre as partes.
            </p>
          </section>

          {/* Section 3 */}
          <section className="mb-6">
            <h3 className="text-[12px] font-bold text-[#1E2328] tracking-[0.05em] mb-2 uppercase">3. Quantidade de Itens Entregues</h3>
            <div className="border-t-2 border-[#1E2328] mb-3"></div>
            
            <div className="space-y-2 text-[12px] px-2">
              {data.items.length > 0 ? (
                data.items.map((item) => (
                  <div key={item.id} className="flex justify-between border-b border-gray-100 pb-1">
                    <span className="text-gray-700">{item.description}</span>
                    <span className="font-bold text-gray-900">{item.quantity}</span>
                  </div>
                ))
              ) : (
                <div className="space-y-4 pt-2 pb-2">
                  <div className="border-b border-gray-300 w-full"></div>
                  <div className="border-b border-gray-300 w-full"></div>
                </div>
              )}
            </div>
            
            {data.items.length > 0 && (
              <div className="bg-[#1E2328] text-white mt-4 px-4 py-2 flex justify-between items-center print:bg-[#1E2328] print:text-white" style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}>
                <span className="text-[12px] font-bold">Total de Itens</span>
                <span className="text-[#E86E25] font-bold text-[14px]">
                  {data.items.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0)}
                </span>
              </div>
            )}
          </section>

          {/* Section 4 */}
          <section className="mb-6">
            <h3 className="text-[12px] font-bold text-[#1E2328] tracking-[0.05em] mb-2 uppercase">4. Estado do Imóvel</h3>
            <div className="border-t-2 border-[#1E2328] mb-3"></div>
            <div className="text-[12px] text-gray-700 px-2 space-y-1">
              <p>O(A) LOCATÁRIO(A) declara que:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Recebeu o imóvel na presente data.</li>
                <li>Recebeu cópia do Laudo de Vistoria Inicial, ou teve ciência de seu conteúdo.</li>
                <li>Compromete-se a conservar o imóvel durante a vigência da locação, devolvendo-o nas condições previstas no contrato.</li>
                <li>Compromete-se a comunicar imediatamente qualquer divergência relevante constatada após a posse, observando o prazo previsto no Contrato de Locação.</li>
              </ul>
            </div>
          </section>

          {/* Section 5 */}
          <section className="mb-6">
            <h3 className="text-[12px] font-bold text-[#1E2328] tracking-[0.05em] mb-2 uppercase">5. Responsabilidades do Locatário</h3>
            <div className="border-t-2 border-[#1E2328] mb-3"></div>
            <div className="text-[12px] text-gray-700 px-2 space-y-1">
              <p>A partir da entrega das chaves, passam a ser de responsabilidade do(a) LOCATÁRIO(A), observadas as disposições contratuais:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>A guarda e conservação das chaves e dispositivos de acesso;</li>
                <li>A utilização adequada do imóvel;</li>
                <li>O cumprimento do Regulamento Interno e da Convenção Condominial, quando aplicáveis.</li>
              </ul>
            </div>
          </section>

          {/* Footer & Signatures */}
          <footer className="mt-auto break-inside-avoid">
            <div className="text-[11px] text-gray-700 grid grid-cols-2 gap-4 mb-8 px-2">
              <div>
                <p><span className="font-bold">Data da entrega:</span> {data.deliveryDate ? formattedDate : '____/____/________'}</p>
                <p><span className="font-bold">Horário:</span> {data.deliveryTime || '____:____'}</p>
              </div>
              <div>
                <p><span className="font-bold">Responsável pela entrega:</span> {data.corretorName || '___________________________________'}</p>
                <p><span className="font-bold">Responsável pelo recebimento:</span> {data.locatarioName || '___________________________________'}</p>
              </div>
            </div>

            <div className="flex flex-row justify-between items-center mb-6 px-10 gap-8">
              {/* Locatário */}
              <div className="flex flex-col items-center w-full">
                <div className="h-8 flex items-end justify-center w-full border-b border-[#8a8d91] relative mb-2">
                </div>
                <span className="text-[12px] font-bold text-gray-800">LOCATÁRIO(A)</span>
                <span className="text-[11px] text-gray-600">{data.locatarioName || 'Nome do Locatário'}</span>
              </div>
              
              {/* Imobiliária */}
              <div className="flex flex-col items-center w-full">
                <div className="h-8 flex items-end justify-center w-full border-b border-[#8a8d91] relative mb-2">
                </div>
                <span className="text-[12px] font-bold text-gray-800">IMOBILIÁRIA</span>
                <span className="text-[11px] text-gray-600">Morada Urbana Consultoria Imobiliária</span>
              </div>
            </div>

            <div className="text-center text-[10px] text-[#8a8d91] mt-16 font-medium">
              <p>Rua General Alencastro Guimarães, 253 CEP: 05101-050 - São Paulo - SP</p>
              <p>www.moradaurbana.com.br</p>
            </div>
          </footer>
        </div>
      </div>

    </div>
  );
}
