import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Landmark, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

const BANKS = ["Kuda", "OPay", "PalmPay", "First Bank", "GTBank", "Access Bank", "Other"];

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showBankModal, setShowBankModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '', phone: '', address: '', notes: '', bank_name: ''
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !user) return;
    if (!formData.bank_name) {
      toast.error('Please select the bank you will transfer from');
      return;
    }

    setIsSubmitting(true);
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await (supabase.rpc as any)('place_order', {
        p_user_id: user.id, // <-- CRITICAL FIX: Linking order to customer account
        p_customer_name: formData.name,
        p_customer_phone: formData.phone,
        p_delivery_address: formData.address,
        p_order_notes: formData.notes,
        p_items: cart,
        p_bank_name: formData.bank_name
      });

      if (error) throw error;

      toast.success('Order placed! Please complete your bank transfer.');
      clearCart();
      navigate('/order-success');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user || cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-brand-bg">
        <h2 className="text-3xl font-bold text-brand-green-dark mb-4">Cart is empty or not logged in</h2>
        <Link to="/products" className="px-8 py-3.5 bg-brand-green text-white font-medium rounded-md hover:bg-brand-green-dark transition-all shadow-sm">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-bold text-brand-muted hover:text-brand-orange transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to cart
        </Link>

        <h1 className="text-4xl font-bold tracking-tight text-brand-green-dark mb-10">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="bg-white p-6 rounded-2xl border-2 border-brand-orange/30 shadow-lg space-y-4">
              <h2 className="text-xl font-bold text-brand-green-dark mb-4">Delivery Details</h2>
              <div>
                <label className="block text-sm font-bold text-brand-text mb-2">Full Name</label>
                <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-text mb-2">Phone Number</label>
                <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-text mb-2">Delivery Address</label>
                <textarea required name="address" value={formData.address} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange outline-none"></textarea>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border-2 border-brand-orange/30 shadow-lg space-y-4">
              <h2 className="text-xl font-bold text-brand-green-dark mb-4 flex items-center gap-2"><Landmark className="w-5 h-5 text-brand-orange" /> Payment Method</h2>
              <p className="text-sm text-brand-muted mb-4">We currently accept Online Bank Transfers only.</p>
              
              <div>
                <label className="block text-sm font-bold text-brand-text mb-2">Which bank are you transferring from?</label>
                {/* CUSTOM MODAL SELECT TRIGGER */}
                <button type="button" onClick={() => setShowBankModal(true)} className="w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange outline-none text-left">
                  <span className={formData.bank_name ? "text-brand-text" : "text-gray-400"}>
                    {formData.bank_name || "Select your bank"}
                  </span>
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="bg-brand-orange-light p-4 rounded-xl border border-brand-orange/20 mt-4">
                <p className="text-xs font-bold text-brand-orange uppercase tracking-wider mb-1">Our Account Details</p>
                <p className="text-lg font-extrabold text-brand-green-dark">AJIYKE FARMS</p>
                <p className="text-sm font-medium text-brand-text">GTBank - 0123456789</p>
              </div>
            </div>

            <button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all shadow-md disabled:opacity-70">
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : `Place Order (₦${cartTotal.toLocaleString()})`}
            </button>
          </form>

          <div className="bg-white rounded-2xl border-2 border-brand-orange/30 shadow-lg p-8 h-fit">
            <h2 className="text-xl font-bold text-brand-green-dark mb-6">Your Order</h2>
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-brand-text font-medium">{item.quantity}x {item.name}</span>
                  <span className="text-brand-muted">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-brand-border pt-4 flex justify-between items-center font-bold text-lg text-brand-green-dark">
              <span>Total</span>
              <span>₦{cartTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CUSTOM BANK SELECTOR MODAL */}
      {showBankModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-3xl border-2 border-brand-orange/30 shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95">
            <div className="p-4 border-b border-brand-border flex justify-between items-center">
              <h3 className="font-bold text-brand-green-dark text-lg">Select Bank</h3>
              <button onClick={() => setShowBankModal(false)} className="text-gray-400 hover:text-brand-text font-bold">✕</button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {BANKS.map(bank => (
                <button key={bank} onClick={() => { setFormData({...formData, bank_name: bank}); setShowBankModal(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-brand-green-light font-medium text-brand-text transition-colors">
                  {bank}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}