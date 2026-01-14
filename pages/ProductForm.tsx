
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  X, 
  Image as ImageIcon,
  DollarSign,
  Layers,
  FileText,
  Tag,
  Hash,
  Palette
} from 'lucide-react';

const ProductForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [images, setImages] = useState<string[]>([
    'https://picsum.photos/seed/p1/400/400',
    'https://picsum.photos/seed/p2/400/400'
  ]);

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Standard file input as requested
    const files = e.target.files;
    if (files) {
      // Logic for handling multiple files
      // For demo, just adding placeholders
      setImages([...images, ...Array.from({ length: files.length }).map((_, i) => `https://picsum.photos/seed/new-${Date.now() + i}/400/400`)]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-right-4 duration-500 mb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/products')} className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-500 hover:text-orange-600 hover:border-orange-200 transition-all shadow-sm">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{isEdit ? 'Editar Produto' : 'Novo Produto'}</h1>
            <p className="text-slate-500">Preencha as informações detalhadas do item abaixo.</p>
          </div>
        </div>
        <button className="hidden md:flex items-center gap-2 px-8 py-3 bg-primary-gradient text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 hover:opacity-90 transition-all">
          <Save className="w-5 h-5" />
          {isEdit ? 'Salvar Alterações' : 'Cadastrar Produto'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Basic Info & Details */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-orange-600" />
              Informações Gerais
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Descrição / Nome do Produto</label>
                <input 
                  type="text" 
                  placeholder="Ex: Smartwatch Premium Edition 2024"
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Categoria</label>
                  <select className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium">
                    <option>Eletrônicos</option>
                    <option>Alimentos</option>
                    <option>Higiene</option>
                    <option>Moda</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Unidade de Medida</label>
                  <select className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium">
                    <option>UN (Unidade)</option>
                    <option>KG (Quilograma)</option>
                    <option>PC (Peça)</option>
                    <option>LT (Litro)</option>
                    <option>CX (Caixa)</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-orange-600" />
              Precificação & Estoque
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Valor de Venda (R$)</label>
                <input type="number" step="0.01" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium" placeholder="0,00" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Valor de Custo (R$)</label>
                <input type="number" step="0.01" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium" placeholder="0,00" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Estoque Inicial</label>
                <input type="number" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium" placeholder="0" />
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Tag className="w-5 h-5 text-orange-600" />
              Dados Fiscais & Atributos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1">
                  <Hash className="w-3.5 h-3.5" />
                  SKU
                </label>
                <input type="text" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium" placeholder="SC-0001" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5" />
                  Cor
                </label>
                <input type="text" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium" placeholder="Preto / Branco" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">NCM</label>
                <input type="text" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium" placeholder="0000.00.00" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">CFOP</label>
                <input type="text" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium" placeholder="5102" />
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar: Images & Actions */}
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-orange-600" />
                Imagens
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase">{images.length}/6</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {images.map((src, idx) => (
                <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group border border-slate-100">
                  <img src={src} className="w-full h-full object-cover" alt={`Preview ${idx}`} />
                  <button 
                    onClick={() => removeImage(idx)}
                    className="absolute top-2 right-2 p-1.5 bg-rose-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {images.length < 6 && (
                <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50 transition-all cursor-pointer">
                  <Plus className="w-6 h-6" />
                  <span className="text-xs font-bold uppercase tracking-widest">Adicionar</span>
                  <input type="file" multiple className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
              )}
            </div>
            <p className="text-[10px] text-slate-400 text-center uppercase font-bold">Resolução sugerida: 800x800px</p>
          </section>

          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-orange-600" />
              Visibilidade
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:bg-slate-100 transition-all">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-900">Ativo no Site</span>
                  <span className="text-[10px] text-slate-500">O produto ficará visível para compras</span>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 accent-orange-600" />
              </label>
              <label className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:bg-slate-100 transition-all">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-900">Em Destaque</span>
                  <span className="text-[10px] text-slate-500">Exibir em banners da Home</span>
                </div>
                <input type="checkbox" className="w-5 h-5 accent-orange-600" />
              </label>
            </div>
          </section>

          <div className="block md:hidden">
            <button className="w-full flex items-center justify-center gap-2 py-4 bg-primary-gradient text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 hover:opacity-90 transition-all">
              <Save className="w-5 h-5" />
              {isEdit ? 'Salvar Alterações' : 'Cadastrar Produto'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
