import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl font-bold text-brand-green-dark mb-4">Your cart is empty</h2>
        <p className="text-brand-muted mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="px-8 py-3.5 bg-brand-green text-white font-medium rounded-md hover:bg-brand-green-dark transition-all shadow-sm">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark">Shopping Cart</h1>
          <button 
            onClick={clearCart} 
            className="text-red-500 font-medium text-sm hover:text-red-700 flex items-center gap-2 border border-red-200 bg-red-50 px-4 py-2 rounded-md transition-colors w-fit"
          >
            <Trash2 className="w-4 h-4" />
            Clear Entire Cart
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden">
          <div className="divide-y divide-brand-border">
            {cart.map((item) => (
              <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg border border-brand-border" />
                
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-lg font-semibold text-brand-green-dark">{item.name}</h3>
                  <p className="text-sm text-brand-muted">{item.unit}</p>
                  <p className="text-brand-green font-bold mt-1">₦{item.price.toLocaleString()}</p>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 border border-brand-border rounded-md p-1">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-brand-orange transition-colors"><Minus className="w-4 h-4" /></button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-brand-orange transition-colors"><Plus className="w-4 h-4" /></button>
                </div>

                <div className="text-right">
                  <p className="font-bold text-brand-text">₦{(item.price * item.quantity).toLocaleString()}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1 mt-1 justify-end">
                    <Trash2 className="w-4 h-4" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl border border-brand-border shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-brand-green-dark mb-4">Order Summary</h2>
          <div className="flex justify-between items-center mb-2">
            <span className="text-brand-muted">Subtotal</span>
            <span className="font-semibold">₦{cartTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center mb-6 pb-6 border-b border-brand-border">
            <span className="text-brand-muted">Delivery</span>
            <span className="text-brand-muted text-sm italic">Calculated at checkout</span>
          </div>
          <div className="flex justify-between items-center mb-8">
            <span className="text-lg font-bold text-brand-green-dark">Total</span>
            <span className="text-2xl font-bold text-brand-green">₦{cartTotal.toLocaleString()}</span>
          </div>
          <Link to="/checkout" className="w-full flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-md font-medium hover:bg-orange-600 transition-all shadow-sm hover:shadow-md">
            Proceed to Checkout <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </div>
  );
}