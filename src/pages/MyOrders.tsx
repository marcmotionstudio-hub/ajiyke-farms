import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';
import { Loader2, Package, ArrowLeft, CheckCircle2, Circle, XCircle } from 'lucide-react'; // <-- Removed 'Truck'
import { toast } from 'sonner';

type Order = {
  id: string;
  order_number: string;
  subtotal: number;
  status: string;
  created_at: string;
};

const TRACKING_STEPS = [
  { key: 'pending', label: 'Order Placed (Awaiting Payment)' },
  { key: 'processing', label: 'Payment Confirmed & Processing' },
  { key: 'left_warehouse', label: 'Order Left the Warehouse' },
  { key: 'at_park', label: 'Order Arrived at the Park' },
  { key: 'departed_park', label: 'Order Departed from the Park' },
  { key: 'at_sorting_center', label: 'Order Arrived at Sorting Center' },
  { key: 'out_for_delivery', label: 'Out for Delivery' },
  { key: 'completed', label: 'Order Delivered' },
];

export default function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      if (!user) return;
      
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id) 
        .order('created_at', { ascending: false });
      
      if (!error && data) setOrders(data);
      setLoading(false);
    }
    fetchOrders();
  }, [user]);

  const requestCancel = async (orderId: string) => {
    if (!window.confirm("Are you sure you want to request a cancellation for this order?")) return;
    
    const { error } = await supabase
      .from('orders')
      .update({ status: 'cancel_requested' })
      .eq('id', orderId);

    if (error) {
      toast.error('Failed to request cancellation');
    } else {
      toast.success('Cancellation requested. The admin will review it.');
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: 'cancel_requested' } : o));
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-brand-green" /></div>;

  return (
    <div className="bg-brand-bg min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to="/profile" className="inline-flex items-center gap-2 text-sm font-bold text-brand-muted hover:text-brand-orange mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Profile
        </Link>

        <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark mb-8">Live Order Tracking</h1>

        {orders.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border-2 border-brand-orange/30 shadow-lg text-center">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-brand-text mb-1">No orders yet</h3>
            <p className="text-brand-muted text-sm mb-6">You haven't placed any orders yet.</p>
            <Link to="/products" className="bg-brand-green text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-green-dark transition-all">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => {
              const isCancelled = order.status === 'cancelled' || order.status === 'cancel_requested';
              
              let currentStepIndex = TRACKING_STEPS.findIndex(s => s.key === order.status);
              if (currentStepIndex === -1 && !isCancelled) currentStepIndex = 0;

              return (
                <div key={order.id} className="bg-white p-6 rounded-3xl border-2 border-brand-orange/30 shadow-lg">
                  
                  {/* Order Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 pb-4 border-b border-brand-border gap-4">
                    <div>
                      <p className="text-sm font-bold text-brand-muted">Order: {order.order_number}</p>
                      <p className="text-xs text-brand-muted">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Total Amount</p>
                      <p className="text-xl font-black text-brand-green">₦{order.subtotal.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Cancellation Status / Request Button */}
                  {order.status === 'cancel_requested' ? (
                    <div className="bg-brand-orange-light p-4 rounded-xl border border-brand-orange/20 mb-6 flex items-center gap-3">
                      <Loader2 className="w-5 h-5 text-brand-orange animate-spin" />
                      <p className="text-sm font-bold text-brand-orange">Your cancellation request is being reviewed by the Admin.</p>
                    </div>
                  ) : order.status === 'cancelled' ? (
                    <div className="bg-red-50 p-4 rounded-xl border border-red-200 mb-6 flex items-center gap-3">
                      <XCircle className="w-5 h-5 text-red-500" />
                      <p className="text-sm font-bold text-red-700">This order has been cancelled.</p>
                    </div>
                  ) : (
                    (order.status === 'pending' || order.status === 'processing') && (
                      <div className="mb-6 flex justify-end">
                        <button onClick={() => requestCancel(order.id)} className="text-sm font-bold text-red-500 hover:underline flex items-center gap-1">
                          <XCircle className="w-4 h-4" /> Request Cancellation
                        </button>
                      </div>
                    )
                  )}

                  {/* ALIEXPRESS-STYLE VERTICAL TIMELINE */}
                  {!isCancelled && (
                    <div className="relative pl-6 space-y-6 mt-4">
                      {/* Fixed Tailwind classes here (left-2.75 instead of left-[11px]) */}
                      <div className="absolute left-2.75 top-2 bottom-2 w-0.5 bg-gray-100 z-0" />
                      
                      {TRACKING_STEPS.map((step, index) => {
                        const isCompleted = index <= currentStepIndex;
                        const isCurrent = index === currentStepIndex;
                        
                        return (
                          <div key={step.key} className="relative z-10 flex items-start gap-4">
                            {/* Fixed Tailwind classes here (-ml-2.75 instead of -ml-[11px]) */}
                            <div className={`flex items-center justify-center w-6 h-6 rounded-full shrink-0 -ml-2.75 border-2 bg-white ${
                              isCompleted ? 'border-brand-green' : 'border-gray-200'
                            }`}>
                              {isCompleted ? (
                                isCurrent ? <div className="w-2.5 h-2.5 bg-brand-orange rounded-full animate-pulse" /> : <CheckCircle2 className="w-4 h-4 text-brand-green bg-white" />
                              ) : (
                                <Circle className="w-2 h-2 text-gray-300 fill-current" />
                              )}
                            </div>
                            
                            <div className={`pt-0.5 ${isCurrent ? 'opacity-100' : isCompleted ? 'opacity-70' : 'opacity-40'}`}>
                              <p className={`text-sm ${isCurrent ? 'font-bold text-brand-orange' : isCompleted ? 'font-bold text-brand-green-dark' : 'font-medium text-gray-500'}`}>
                                {step.label}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}