
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2,
  Package
} from 'lucide-react';

const ProductList: React.FC = () => {
  const navigate = useNavigate();
  const [showImportModal, setShowImportModal] = useState(false);

  const products = [
    { id: '1', name: 'Smartwatch Series 9', sku: 'SW-001', stock: 45, price: 1299.90, category: 'Eletrônicos', status: 'Ativo' },
    { id: '2', name: 'Kit Gourmet Café 500g', sku: 'COF-050', stock: 120, price: 89.90, category: 'Alimentos', status: 'Ativo' },
    { id: '3', name: 'Sabonete Líquido Lavanda', sku: 'HYG-200', stock: 8, price: 34.50, category: 'Higiene', status: 'Estoque Baixo' },
    { id: '4', name: 'Fritadeira Air Fryer 4L', sku: 'ELET-04', stock: 15, price: 459.00, category: 'Eletrodomésticos', status: 'Ativo' },
    { id: '5', name: 'Camiseta Dry Fit Masculina', sku: 'FASH-DF', stock: 0, price: 79.90, category: 'Moda', status: 'Sem Estoque' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gerenciamento de Produtos</h1>
          <p className="text-slate-500">Adicione, edite ou remova produtos do seu marketplace.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowImportModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold hover:bg-slate-50 transition-all text-sm"
          >
            <Upload className="w-4 h-4" />
            Importar CSV
          </button>
          <button 
            onClick={() => navigate('/products/new')}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary-gradient text-white rounded-xl font-bold shadow-lg shadow-orange-500/30 hover:opacity-90 transition-all text-sm"
          >
            <Plus className="w-4 h-4" />
            Novo Produto
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Pesquisar por nome ou SKU..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-transparent rounded-xl text-slate-600 font-medium hover:bg-slate-100 transition-all text-sm">
              <Filter className="w-4 h-4" />
              Filtros
            </button>
            <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Produto</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">SKU</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Categoria</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Estoque</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Preço</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden">
                        <img src={`https://picsum.photos/seed/${product.id}/200/200`} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-sm font-bold text-slate-900 line-clamp-1">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-mono uppercase">{product.sku}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">{product.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-bold ${product.stock < 10 ? 'text-rose-600' : 'text-slate-900'}`}>{product.stock} un</span>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase ${
                      product.status === 'Ativo' ? 'bg-emerald-50 text-emerald-600' :
                      product.status === 'Estoque Baixo' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-orange-600 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => navigate(`/products/edit/${product.id}`)}
                        className="p-2 text-slate-400 hover:text-orange-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-600 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[2rem] w-full max-w-lg p-8 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">Importar Produtos</h3>
              <button onClick={() => setShowImportModal(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-full">
                <Plus className="w-5 h-5 rotate-45" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col items-center justify-center text-center group hover:border-orange-500 hover:bg-orange-50 transition-all cursor-pointer">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-all">
                  <Upload className="w-8 h-8 text-slate-400 group-hover:text-orange-600" />
                </div>
                <p className="text-slate-900 font-bold mb-1">Selecione seu arquivo CSV</p>
                <p className="text-slate-400 text-sm">Arraste ou clique para navegar no seu computador</p>
                <input type="file" className="hidden" accept=".csv" />
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Package className="w-4 h-4 text-orange-600" />
                  Informações importantes
                </h4>
                <ul className="text-xs text-slate-500 space-y-2 list-disc pl-4">
                  <li>O arquivo deve seguir o modelo padrão Payckout</li>
                  <li>Campos obrigatórios: Nome, SKU, Preço e Categoria</li>
                  <li>Limite máximo de 500 produtos por importação</li>
                </ul>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={() => setShowImportModal(false)} className="flex-1 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-xl transition-all">
                  Cancelar
                </button>
                <button className="flex-1 py-3 bg-primary-gradient text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 hover:opacity-90 transition-all">
                  Iniciar Importação
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
