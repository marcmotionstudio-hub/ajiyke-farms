import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { toast } from 'sonner';
import { Loader2, Package, Phone, MapPin, Landmark, XCircle } from 'lucide-react';

type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  delivery_address: string;
  subtotal: number;
  status: string;
  bank_name: string;
  created_at: string;
};

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending Payment' },
  { value: 'processing', label: 'Processing (Payment Confirmed)' },
  { value: 'left_warehouse', label: 'Left Warehouse' },
  { value: 'at_park', label: 'Arrived at Park' },
  { value: 'departed_park', label: 'Departed from Park' },
  { value: 'at_sorting_center', label: 'Arrived at Sorting Center' },
  { value: 'out_for_delivery', label: 'Out for Delivery' },
  { value: 'completed', label: 'Delivered' },
  { value: 'cancel_requested', label: 'Customer Requested Cancel' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadOrders = async () => {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (isMounted) setOrders(data || []);
      } catch (error) {
        if (isMounted) {
          console.error('Error fetching orders:', error);
          toast.error('Failed to load orders');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadOrders();
    return () => { isMounted = false; };
  }, []);

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;

      toast.success(`Order status updated!`);
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update order status');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-brand-green animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark">Customer Orders</h1>
        <p className="text-brand-muted mt-2">Manage, track, and update delivery statuses.</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border-2 border-brand-orange/30 shadow-lg text-center">
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-brand-text mb-1">No orders yet</h3>
          <p className="text-brand-muted text-sm">When a customer places an order, it will show up here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-2xl border-2 border-brand-orange/30 shadow-lg flex flex-col md:flex-row justify-between gap-6">
              
              <div className="grow">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    order.status === 'pending' || order.status === 'cancel_requested' ? 'bg-brand-orange-light text-brand-orange' :
                    order.status === 'completed' ? 'bg-green-100 text-green-700' :
                    order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {STATUS_OPTIONS.find(s => s.value === order.status)?.label || order.status}
                  </span>
                  <span className="text-sm font-medium text-brand-muted">
                    {new Date(order.created_at).toLocaleDateString()}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-brand-green-dark mb-1">{order.customer_name}</h3>
                <p className="text-sm font-bold text-brand-muted mb-3">Order: {order.order_number}</p>
                
                <div className="space-y-2 text-sm text-brand-text">
                  <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-muted" /> {order.customer_phone}</p>
                  <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-muted" /> {order.delivery_address}</p>
                  <p className="flex items-center gap-2 font-medium text-brand-orange bg-brand-orange-light px-2 py-1 rounded w-fit">
                    <Landmark className="w-4 h-4" /> Paid via: {order.bank_name || 'Not specified'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:items-end justify-between border-t md:border-t-0 md:border-l border-brand-border pt-4 md:pt-0 md:pl-6">
                <div className="text-right mb-4">
                  <p className="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Total Amount</p>
                  <p className="text-2xl font-black text-brand-green">₦{order.subtotal.toLocaleString()}</p>
                </div>

                <div className="flex flex-col gap-2 w-full md:w-64">
                  {/* Dropdown to update status */}
                  <select 
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange outline-none font-medium text-sm"
                  >
                    {STATUS_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                  
                  {/* Cancel Button */}
                  {order.status !== 'cancelled' && order.status !== 'completed' && (
                    <button 
                      onClick={() => updateStatus(order.id, 'cancelled')}
                      className="flex items-center justify-center gap-1 bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-red-100 transition-colors w-full"
                    >
                      <XCircle className="w-4 h-4" /> Cancel Order
                    </button>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}