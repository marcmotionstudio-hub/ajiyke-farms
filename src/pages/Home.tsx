import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Headset, Plus, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="flex flex-col items-center justify-center pt-24 pb-20 px-4 text-center max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green-light text-brand-green text-sm font-semibold mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
          Welcome to AJIYKE Farm
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-brand-green-dark mb-6 max-w-4xl">
          Fresh from the farm. <br className="hidden md:block"/>
          <span className="text-brand-orange">Quality you can trust.</span>
        </h1>
        
        <p className="text-brand-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Discover quality farm products carefully selected for your home and business. From fresh poultry to other agricultural essentials, AJIYKE brings the farm closer to you.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/products" className="px-8 py-3.5 bg-brand-orange text-white font-medium rounded-md hover:bg-orange-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 inline-flex justify-center items-center">
            Explore Products
          </Link>
          <Link to="/about" className="px-8 py-3.5 bg-white text-brand-text border border-brand-border font-medium rounded-md hover:bg-gray-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 inline-flex justify-center items-center">
            Discover AJIYKE
          </Link>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="bg-brand-green py-8 w-full">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-full">
              <ShieldCheck className="w-6 h-6 text-brand-orange" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Quality Products</h3>
              <p className="text-gray-300 text-xs mt-1">Carefully selected farm products</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-full">
              <Truck className="w-6 h-6 text-brand-orange" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Easy Ordering</h3>
              <p className="text-gray-300 text-xs mt-1">A convenient shopping experience</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-full">
              <Headset className="w-6 h-6 text-brand-orange" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Customer Focused</h3>
              <p className="text-gray-300 text-xs mt-1">Service you can count on</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green-light text-brand-green text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
              Explore our collection
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-green-dark">
              Shop by category
            </h2>
            <p className="text-brand-muted text-sm mt-3">
              Find the farm products you need, all in one place.
            </p>
          </div>
          <Link to="/categories" className="text-sm font-semibold text-brand-text border border-brand-border px-6 py-3 rounded-md hover:bg-gray-50 transition-colors bg-white shadow-sm self-start md:self-auto inline-flex justify-center items-center">
            View All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/products" className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-brand-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80" alt="Poultry" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-brand-green-dark group-hover:text-brand-orange transition-colors">Poultry</h3>
              <p className="text-brand-muted text-sm mt-1">Chicken and poultry products</p>
            </div>
          </Link>
          <Link to="/products" className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-brand-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80" alt="Eggs" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-brand-green-dark group-hover:text-brand-orange transition-colors">Eggs</h3>
              <p className="text-brand-muted text-sm mt-1">Farm-fresh eggs and more</p>
            </div>
          </Link>
          <Link to="/products" className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-brand-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80" alt="Farm Produce" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-brand-green-dark group-hover:text-brand-orange transition-colors">Farm Produce</h3>
              <p className="text-brand-muted text-sm mt-1">A variety of agricultural produce</p>
            </div>
          </Link>
          <Link to="/products" className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-brand-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=600&q=80" alt="Livestock" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-brand-green-dark group-hover:text-brand-orange transition-colors">Livestock</h3>
              <p className="text-brand-muted text-sm mt-1">Other farm animals and products</p>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS SECTION (UPDATED WITH ORANGE STROKE & SHADOWS) */}
      <section className="py-24 px-4 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green-light text-brand-green text-xs font-bold uppercase tracking-wider mb-4">
                <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
                Our selection
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-green-dark">
                Featured products
              </h2>
              <p className="text-brand-muted text-sm mt-3">
                Explore some of the products available at AJIYKE.
              </p>
            </div>
            <Link to="/products" className="text-sm font-semibold text-brand-text border border-brand-border px-6 py-3 rounded-md hover:bg-gray-50 transition-colors bg-white shadow-sm self-start md:self-auto inline-flex justify-center items-center">
              Explore All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Product 1 */}
            <Link to="/products/live-chicken" className="group bg-white rounded-2xl border-2 border-brand-orange/30 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col block">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                <img src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80" alt="Live Chicken" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                <span className="absolute top-4 left-4 bg-brand-green-light text-brand-green text-xs font-bold px-3 py-1 rounded-full shadow-sm">Poultry</span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-xs text-brand-muted uppercase tracking-wider">Farm product</p>
                <h3 className="text-xl font-bold text-brand-green-dark mt-2 group-hover:text-brand-orange transition-colors">Live Chicken</h3>
                <div className="flex items-center justify-between mt-auto pt-6">
                  <span className="text-brand-green font-extrabold text-xl">Contact for price</span>
                  <div className="bg-brand-orange-light text-brand-orange p-2.5 rounded-lg group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Product 2 */}
            <Link to="/products/farm-eggs" className="group bg-white rounded-2xl border-2 border-brand-orange/30 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col block">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                <img src="https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?auto=format&fit=crop&w=600&q=80" alt="Farm Eggs" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                <span className="absolute top-4 left-4 bg-brand-green-light text-brand-green text-xs font-bold px-3 py-1 rounded-full shadow-sm">Eggs</span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-xs text-brand-muted uppercase tracking-wider">Farm product</p>
                <h3 className="text-xl font-bold text-brand-green-dark mt-2 group-hover:text-brand-orange transition-colors">Farm Eggs</h3>
                <div className="flex items-center justify-between mt-auto pt-6">
                  <span className="text-brand-green font-extrabold text-xl">Contact for price</span>
                  <div className="bg-brand-orange-light text-brand-orange p-2.5 rounded-lg group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Product 3 */}
            <Link to="/products/fresh-tomatoes" className="group bg-white rounded-2xl border-2 border-brand-orange/30 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col block">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80" alt="Fresh Produce" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                <span className="absolute top-4 left-4 bg-brand-green-light text-brand-green text-xs font-bold px-3 py-1 rounded-full shadow-sm">Produce</span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-xs text-brand-muted uppercase tracking-wider">Farm product</p>
                <h3 className="text-xl font-bold text-brand-green-dark mt-2 group-hover:text-brand-orange transition-colors">Fresh Produce</h3>
                <div className="flex items-center justify-between mt-auto pt-6">
                  <span className="text-brand-green font-extrabold text-xl">Contact for price</span>
                  <div className="bg-brand-orange-light text-brand-orange p-2.5 rounded-lg group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Product 4 */}
            <Link to="/products/goat-meat" className="group bg-white rounded-2xl border-2 border-brand-orange/30 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-orange transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col block">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=600&q=80" alt="Farm Livestock" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                <span className="absolute top-4 left-4 bg-brand-green-light text-brand-green text-xs font-bold px-3 py-1 rounded-full shadow-sm">Livestock</span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-xs text-brand-muted uppercase tracking-wider">Farm product</p>
                <h3 className="text-xl font-bold text-brand-green-dark mt-2 group-hover:text-brand-orange transition-colors">Farm Livestock</h3>
                <div className="flex items-center justify-between mt-auto pt-6">
                  <span className="text-brand-green font-extrabold text-xl">Contact for price</span>
                  <div className="bg-brand-orange-light text-brand-orange p-2.5 rounded-lg group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 px-4 bg-brand-bg">
        <div className="max-w-5xl mx-auto bg-brand-green-dark rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white/5 blur-3xl"></div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 relative z-10">
            Looking for quality farm products?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto relative z-10">
            Explore our collection and get in touch with AJIYKE to make your order.
          </p>
          <Link to="/products" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange text-white font-medium rounded-md hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 relative z-10">
            Start Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}