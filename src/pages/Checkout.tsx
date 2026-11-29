import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In Phase 3, we will save this to Supabase here.
    // For now, we simulate a successful order.
    setIsSubmitted(true);
    clearCart();
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-brand-bg text-center">
        <CheckCircle2 className="w-20 h-20 text-brand-green mb-6" />
        <h2 className="text-3xl font-bold text-brand-green-dark mb-4">Order Received!</h2>
        <p className="text-brand-muted mb-8 max-w-md">Thank you for your order. We will contact you shortly to confirm delivery details.</p>
        <Link to="/products" className="px-8 py-3.5 bg-brand-green text-white font-medium rounded-md hover:bg-brand-green-dark transition-all shadow-sm">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-brand-bg">
        <h2 className="text-3xl font-bold text-brand-green-dark mb-4">Your cart is empty</h2>
        <Link to="/products" className="text-brand-orange hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Go back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-green transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to cart
        </Link>

        <h1 className="text-4xl font-bold tracking-tight text-brand-green-dark mb-10">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brand-text mb-2">Full Name</label>
              <input required type="text" className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white focus:ring-2 focus:ring-brand-green/20 outline-none transition-all shadow-sm" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-2">Phone Number</label>
              <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white focus:ring-2 focus:ring-brand-green/20 outline-none transition-all shadow-sm" placeholder="080 1234 5678" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-2">Delivery Address</label>
              <textarea required rows={3} className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white focus:ring-2 focus:ring-brand-green/20 outline-none transition-all shadow-sm" placeholder="Enter your full delivery address"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-2">Order Notes (Optional)</label>
              <textarea rows={2} className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white focus:ring-2 focus:ring-brand-green/20 outline-none transition-all shadow-sm" placeholder="Any special instructions?"></textarea>
            </div>

            <button type="submit" className="w-full bg-brand-orange text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-orange-600 transition-all shadow-md hover:shadow-lg">
              Place Order (₦{cartTotal.toLocaleString()})
            </button>
          </form>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl border border-brand-border shadow-sm p-8 h-fit">
            <h2 className="text-xl font-bold text-brand-green-dark mb-6">Your Order</h2>
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-brand-text font-medium">{item.quantity}x {item.name}</span>
                  <span className="text-brand-muted">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-brand-border pt-4">
              <div className="flex justify-between items-center font-bold text-lg text-brand-green-dark">
                <span>Total</span>
                <span>₦{cartTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}