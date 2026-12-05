import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  unit: string;
  image_url: string;
  is_available: boolean;
  category: { name: string } | null;
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All'); // <-- New State

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select(`id, name, slug, price, unit, image_url, is_available, category:categories(name)`);

        if (error) throw error;
        setProducts(data || []);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // COMBINED FILTER LOGIC (Search + Category)
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category?.name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg">
        <Loader2 className="w-10 h-10 text-brand-green animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen py-8 md:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-8 md:mb-12 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-green-dark mb-2 md:mb-4">All Products</h1>
          <p className="text-brand-muted text-sm md:text-base max-w-2xl">Browse our complete range of fresh farm products.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6 md:mb-10">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all shadow-sm text-sm"
            />
          </div>
          
          {/* FUNCTIONAL CATEGORY BUTTONS */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {['All', 'Poultry', 'Eggs', 'Farm Produce', 'Livestock'].map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap shadow-sm transition-colors border ${
                  selectedCategory === cat 
                  ? 'bg-brand-green text-white border-brand-green' 
                  : 'bg-white text-brand-text border-brand-border hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {filteredProducts.map((product) => (
            <Link 
              key={product.id} 
              to={`/products/${product.slug}`}
              className="group bg-white rounded-2xl border-2 border-brand-orange/30 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img 
                  src={`${product.image_url}?width=400&format=webp`} 
                  alt={product.name} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                />
                <span className="absolute top-2 left-2 md:top-4 md:left-4 bg-brand-green-light/90 backdrop-blur-sm text-brand-green text-[10px] md:text-xs font-bold px-2 py-1 md:px-3 md:py-1 rounded-full shadow-sm">
                  {product.category?.name || 'Uncategorized'}
                </span>
                {!product.is_available && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                    <span className="bg-brand-text text-white px-2 py-1 md:px-4 md:py-2 rounded-md font-medium text-[10px] md:text-sm shadow-lg">Out of Stock</span>
                  </div>
                )}
              </div>
              <div className="p-3 md:p-5 flex flex-col flex-grow">
                <p className="text-[10px] md:text-xs text-brand-muted uppercase tracking-wider">{product.unit}</p>
                <h3 className="text-sm md:text-lg font-bold text-brand-green-dark mt-1 md:mt-2 group-hover:text-brand-orange transition-colors line-clamp-1">{product.name}</h3>
                <p className="text-[11px] md:text-sm text-gray-500 mt-1 line-clamp-2 hidden md:block">{product.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-3 md:pt-4">
                  <span className="text-brand-green font-extrabold text-sm md:text-lg">₦{product.price.toLocaleString()}</span>
                  <div className="bg-brand-orange-light text-brand-orange p-1.5 md:p-2.5 rounded-lg group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <Plus className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold text-brand-green-dark mb-2">No products found</h3>
            <p className="text-brand-muted">Try adjusting your search or category filter.</p>
          </div>
        )}

      </div>
    </div>
  );
}