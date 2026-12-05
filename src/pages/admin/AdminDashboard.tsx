import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';
import { Package, ShoppingCart, Clock, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ products: 0, orders: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true });
        const { count: orderCount } = await supabase.from('orders').select('*', { count: 'exact', head: true });
        const { count: pendingCount } = await supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending');

        setStats({
          products: productCount || 0,
          orders: orderCount || 0,
          pending: pendingCount || 0
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 text-brand-green animate-spin" /></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark">Dashboard Overview</h1>
        <p className="text-brand-muted mt-2">Welcome back, {user?.email}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Upgraded 3D Tiles */}
        <Link to="/admin/products" className="bg-white p-6 rounded-2xl border-2 border-brand-orange/30 shadow-lg hover:shadow-2xl hover:border-brand-orange hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 group">
          <div className="p-4 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform">
            <Package className="w-6 h-6 text-white" />
          </div>
          <div><p className="text-sm font-bold text-brand-muted mb-1 uppercase tracking-wider">Total Products</p><p className="text-3xl font-extrabold text-brand-green-dark">{stats.products}</p></div>
        </Link>

        <Link to="/admin/orders" className="bg-white p-6 rounded-2xl border-2 border-brand-orange/30 shadow-lg hover:shadow-2xl hover:border-brand-orange hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 group">
          <div className="p-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <div><p className="text-sm font-bold text-brand-muted mb-1 uppercase tracking-wider">Total Orders</p><p className="text-3xl font-extrabold text-brand-green-dark">{stats.orders}</p></div>
        </Link>

        <Link to="/admin/orders" className="bg-white p-6 rounded-2xl border-2 border-brand-orange/30 shadow-lg hover:shadow-2xl hover:border-brand-orange hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 group">
          <div className="p-4 bg-gradient-to-br from-brand-orange to-orange-600 rounded-2xl shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <div><p className="text-sm font-bold text-brand-muted mb-1 uppercase tracking-wider">Pending Orders</p><p className="text-3xl font-extrabold text-brand-orange">{stats.pending}</p></div>
        </Link>
      </div>
    </div>
  );
}