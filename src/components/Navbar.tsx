import { ShoppingBag, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between max-w-7xl">
        
        <Link to="/" className="text-2xl font-bold tracking-tighter text-brand-green-dark">
          AJIY<span className="text-brand-orange">KE</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-text">
          <Link to="/" className="hover:text-brand-orange transition-colors">Home</Link>
          <Link to="/products" className="hover:text-brand-orange transition-colors">Products</Link>
          <Link to="/categories" className="hover:text-brand-orange transition-colors">Categories</Link>
          <Link to="/about" className="hover:text-brand-orange transition-colors">About</Link>
          <Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="p-2 hover:bg-brand-green-light rounded-full transition-colors relative">
            <ShoppingBag className="w-5 h-5 text-brand-green" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/products" className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-brand-green text-white text-sm font-medium rounded-md hover:bg-brand-green-dark transition-colors shadow-sm">
            Shop Now
          </Link>
          <button className="md:hidden p-2 text-brand-text">
            <Menu className="w-6 h-6" />
          </button>
        </div>

      </div>
    </header>
  );
}