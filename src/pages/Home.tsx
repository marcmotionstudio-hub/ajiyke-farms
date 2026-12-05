import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Headset, Plus, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  unit: string;
  image_url: string;
  category: { name: string } | null;
};

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('id, name, slug, price, unit, image_url, category:categories(name)')
          .eq('is_featured', true)
          .limit(4); // Only get 4 for the homepage

        if (error) throw error;
        setFeaturedProducts(data || []);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="flex flex-col items-center justify-center pt-16 md:pt-24 pb-12 md:pb-20 px-4 text-center max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-brand-green-light text-brand-green text-xs md:text-sm font-semibold mb-6 md:mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
          Welcome to AJIYKE Farm
        </div>
        
        <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-brand-green-dark mb-4 md:mb-6 max-w-4xl">
          Fresh from the farm. <br className="hidden md:block"/>
          <span className="text-brand-orange">Quality you can trust.</span>
        </h1>
        
        <p className="text-brand-muted text-sm md:text-xl max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed">
          Discover quality farm products carefully selected for your home and business. From fresh poultry to other agricultural essentials, AJIYKE brings the farm closer to you.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto">
          <Link to="/products" className="px-6 md:px-8 py-3.5 bg-brand-orange text-white font-medium rounded-xl hover:bg-orange-600 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 inline-flex justify-center items-center">
            Explore Products
          </Link>
          <Link to="/about" className="px-6 md:px-8 py-3.5 bg-white text-brand-text border-2 border-brand-orange/20 font-medium rounded-xl hover:bg-gray-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 inline-flex justify-center items-center">
            Discover AJIYKE
          </Link>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="bg-brand-green py-8 md:py-10 w-full shadow-inner">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-white">
          <div className="flex items-center gap-4">
            <div className="p-3 md:p-4 bg-gradient-to-br from-brand-orange to-orange-600 rounded-2xl shadow-lg shadow-orange-900/40">
              <ShieldCheck className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm md:text-base">Quality Products</h3>
              <p className="text-gray-300 text-xs md:text-sm mt-1">Carefully selected farm products</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 md:p-4 bg-gradient-to-br from-brand-orange to-orange-600 rounded-2xl shadow-lg shadow-orange-900/40">
              <Truck className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm md:text-base">Easy Ordering</h3>
              <p className="text-gray-300 text-xs md:text-sm mt-1">A convenient shopping experience</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 md:p-4 bg-gradient-to-br from-brand-orange to-orange-600 rounded-2xl shadow-lg shadow-orange-900/40">
              <Headset className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm md:text-base">Customer Focused</h3>
              <p className="text-gray-300 text-xs md:text-sm mt-1">Service you can count on</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12 text-center md:text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-green-light text-brand-green text-[10px] md:text-xs font-bold uppercase tracking-wider mb-3 md:mb-4">
              <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
              Explore our collection
            </div>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-brand-green-dark">
              Shop by category
            </h2>
            <p className="text-brand-muted text-xs md:text-sm mt-2 md:mt-3">
              Find the farm products you need, all in one place.
            </p>
          </div>
          <Link to="/categories" className="text-xs md:text-sm font-bold text-brand-text border-2 border-brand-orange/20 px-4 md:px-6 py-2 md:py-3 rounded-xl hover:bg-gray-50 transition-colors bg-white shadow-sm self-center md:self-auto inline-flex justify-center items-center">
            View All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Link to="/products" className="group cursor-pointer rounded-2xl overflow-hidden bg-white border-2 border-brand-orange/30 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block">
            <div className="aspect-square md:aspect-[4/3] w-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80" alt="Poultry" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-3 md:p-5">
              <h3 className="text-sm md:text-lg font-bold text-brand-green-dark group-hover:text-brand-orange transition-colors">Poultry</h3>
              <p className="text-brand-muted text-[10px] md:text-sm mt-1 line-clamp-1">Chicken and poultry products</p>
            </div>
          </Link>
          <Link to="/products" className="group cursor-pointer rounded-2xl overflow-hidden bg-white border-2 border-brand-orange/30 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block">
            <div className="aspect-square md:aspect-[4/3] w-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80" alt="Eggs" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-3 md:p-5">
              <h3 className="text-sm md:text-lg font-bold text-brand-green-dark group-hover:text-brand-orange transition-colors">Eggs</h3>
              <p className="text-brand-muted text-[10px] md:text-sm mt-1 line-clamp-1">Farm-fresh eggs and more</p>
            </div>
          </Link>
          <Link to="/products" className="group cursor-pointer rounded-2xl overflow-hidden bg-white border-2 border-brand-orange/30 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block">
            <div className="aspect-square md:aspect-[4/3] w-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80" alt="Farm Produce" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-3 md:p-5">
              <h3 className="text-sm md:text-lg font-bold text-brand-green-dark group-hover:text-brand-orange transition-colors">Farm Produce</h3>
              <p className="text-brand-muted text-[10px] md:text-sm mt-1 line-clamp-1">A variety of produce</p>
            </div>
          </Link>
          <Link to="/products" className="group cursor-pointer rounded-2xl overflow-hidden bg-white border-2 border-brand-orange/30 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block">
            <div className="aspect-square md:aspect-[4/3] w-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=600&q=80" alt="Livestock" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-3 md:p-5">
              <h3 className="text-sm md:text-lg font-bold text-brand-green-dark group-hover:text-brand-orange transition-colors">Livestock</h3>
              <p className="text-brand-muted text-[10px] md:text-sm mt-1 line-clamp-1">Other farm animals</p>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS SECTION (Now Dynamic!) */}
      <section className="py-16 md:py-24 px-4 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12 text-center md:text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-green-light text-brand-green text-[10px] md:text-xs font-bold uppercase tracking-wider mb-3 md:mb-4">
                <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
                Our selection
              </div>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-brand-green-dark">
                Featured products
              </h2>
              <p className="text-brand-muted text-xs md:text-sm mt-2 md:mt-3">
                Explore some of the products available at AJIYKE.
              </p>
            </div>
            <Link to="/products" className="text-xs md:text-sm font-bold text-brand-text border-2 border-brand-orange/20 px-4 md:px-6 py-2 md:py-3 rounded-xl hover:bg-gray-50 transition-colors bg-white shadow-sm self-center md:self-auto inline-flex justify-center items-center">
              Explore All →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-brand-green" /></div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {featuredProducts.map((product) => (
                <Link key={product.id} to={`/products/${product.slug}`} className="group bg-white rounded-2xl border-2 border-brand-orange/30 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col block">
                  <div className="relative aspect-square md:aspect-[4/3] overflow-hidden bg-gray-50">
                    {/* HERE IS THE OPTIMIZED IMAGE CODE */}
                    <img 
                      src={`${product.image_url}?width=400&format=webp`} 
                      alt={product.name} 
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                    />
                    <span className="absolute top-2 left-2 md:top-4 md:left-4 bg-brand-green-light text-brand-green text-[10px] md:text-xs font-bold px-2 py-1 md:px-3 md:py-1 rounded-full shadow-sm">
                      {product.category?.name || 'Farm'}
                    </span>
                  </div>
                  <div className="p-3 md:p-5 flex flex-col flex-grow">
                    <p className="text-[10px] md:text-xs text-brand-muted uppercase tracking-wider">{product.unit}</p>
                    <h3 className="text-sm md:text-lg font-bold text-brand-green-dark mt-1 md:mt-2 group-hover:text-brand-orange transition-colors line-clamp-1">{product.name}</h3>
                    <div className="flex items-center justify-between mt-auto pt-3 md:pt-5">
                      <span className="text-brand-green font-extrabold text-sm md:text-lg">₦{product.price.toLocaleString()}</span>
                      <div className="bg-brand-orange-light text-brand-orange p-1.5 md:p-2 rounded-lg group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                        <Plus className="w-4 h-4 md:w-5 md:h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 md:py-24 px-4 bg-brand-bg">
        <div className="max-w-5xl mx-auto bg-brand-green-dark rounded-3xl p-8 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white/5 blur-3xl"></div>
          <h2 className="text-2xl md:text-5xl font-bold tracking-tight text-white mb-4 md:mb-6 relative z-10">
            Looking for quality farm products?
          </h2>
          <p className="text-gray-300 text-sm md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto relative z-10">
            Explore our collection and get in touch with AJIYKE to make your order.
          </p>
          <Link to="/products" className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-brand-orange text-white font-bold rounded-xl hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 relative z-10 text-sm md:text-base">
            Start Shopping
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}