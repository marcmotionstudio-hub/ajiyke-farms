import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { mockProducts } from '../data/mockProducts';

export default function Products() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-brand-bg min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-brand-green-dark mb-4">All Products</h1>
          <p className="text-brand-muted max-w-2xl">Browse our complete range of fresh farm products.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-brand-border bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 transition-all shadow-sm"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button className="px-4 py-2 bg-brand-green text-white rounded-md text-sm font-medium whitespace-nowrap shadow-sm">All</button>
            <button className="px-4 py-2 bg-white border border-brand-border text-brand-text rounded-md text-sm font-medium hover:bg-gray-50 whitespace-nowrap shadow-sm">Poultry</button>
            <button className="px-4 py-2 bg-white border border-brand-border text-brand-text rounded-md text-sm font-medium hover:bg-gray-50 whitespace-nowrap shadow-sm">Eggs</button>
            <button className="px-4 py-2 bg-white border border-brand-border text-brand-text rounded-md text-sm font-medium hover:bg-gray-50 whitespace-nowrap shadow-sm">Produce</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <Link 
              key={product.id} 
              to={`/products/${product.slug}`}
              className="group bg-white rounded-2xl border-2 border-brand-orange/30 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                />
                <span className="absolute top-4 left-4 bg-brand-green-light text-brand-green text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {product.category}
                </span>
                {!product.isAvailable && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                    <span className="bg-brand-text text-white px-4 py-2 rounded-md font-medium text-sm shadow-lg">Out of Stock</span>
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-xs text-brand-muted uppercase tracking-wider">{product.unit}</p>
                <h3 className="text-xl font-bold text-brand-green-dark mt-2 group-hover:text-brand-orange transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-6">
                  <span className="text-brand-green font-extrabold text-xl">₦{product.price.toLocaleString()}</span>
                  <div className="bg-brand-orange-light text-brand-orange p-2.5 rounded-lg group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold text-brand-green-dark mb-2">No products found</h3>
            <p className="text-brand-muted">Try adjusting your search terms.</p>
          </div>
        )}

      </div>
    </div>
  );
}