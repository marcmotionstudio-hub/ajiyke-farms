import { useState } from 'react';
import { ShoppingBag, User, LogOut, MapPin, ClipboardList } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Modal from './Modal'; // <-- Importing our custom modal

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleLogout = () => {
    signOut();
    setIsLogoutModalOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between max-w-7xl">
        
        <Link to="/" className="text-2xl font-bold tracking-tighter text-brand-green-dark">
          AJIY<span className="text-brand-orange">KE</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-text">
          <Link to="/" className="hover:text-brand-orange transition-colors">Home</Link>
          <Link to="/products" className="hover:text-brand-orange transition-colors">Products</Link>
          <Link to="/about" className="hover:text-brand-orange transition-colors">About</Link>
          <Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          
          {/* Cart Icon */}
          <Link to="/cart" className="p-2.5 bg-gray-50 hover:bg-brand-orange-light text-brand-text hover:text-brand-orange rounded-full transition-all relative border border-gray-200 shadow-sm">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Tracking Icon (For logged in customers) */}
          {user && !isAdmin && (
            <Link to="/my-orders" className="p-2.5 bg-gray-50 hover:bg-brand-green-light text-brand-text hover:text-brand-green rounded-full transition-all border border-gray-200 shadow-sm hidden sm:block" title="Track Orders">
              <MapPin className="w-5 h-5" />
            </Link>
          )}
          
          {user ? (
            <div className="flex items-center gap-2">
              {/* Profile / Admin Icon */}
              <Link to={isAdmin ? "/admin" : "/profile"} className="p-2.5 bg-brand-green-light hover:bg-brand-green text-brand-green hover:text-white rounded-full transition-all border border-brand-green/20 shadow-sm" title={isAdmin ? "Admin Dashboard" : "My Profile"}>
                {isAdmin ? <ClipboardList className="w-5 h-5" /> : <User className="w-5 h-5" />}
              </Link>
              {/* Logout Icon */}
              <button onClick={() => setIsLogoutModalOpen(true)} className="p-2.5 bg-red-50 hover:bg-red-500 text-red-500 hover:text-white rounded-full transition-all border border-red-200 shadow-sm" title="Sign Out">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-brand-green text-white text-sm font-bold rounded-xl hover:bg-brand-green-dark transition-all shadow-md">
              Log In
            </Link>
          )}
        </div>

      </div>

      {/* LOGOUT CONFIRMATION MODAL */}
      <Modal isOpen={isLogoutModalOpen} onClose={() => setIsLogoutModalOpen(false)} title="Sign Out">
        <p className="text-brand-text mb-6">Are you sure you want to log out of your account?</p>
        <div className="flex gap-3">
          <button onClick={() => setIsLogoutModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl border-2 border-brand-border font-bold text-brand-text hover:bg-gray-50 transition-colors">Cancel</button>
          <button onClick={handleLogout} className="flex-1 px-4 py-3 rounded-xl bg-red-500 font-bold text-white hover:bg-red-600 transition-colors shadow-md">Yes, Sign Out</button>
        </div>
      </Modal>

    </header>
  );
}