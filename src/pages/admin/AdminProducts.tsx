import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { toast } from 'sonner';
import { Loader2, Plus, Trash2 } from 'lucide-react'; // <-- No Edit icon here
import { Link } from 'react-router-dom';

type Product = {
  id: string;
  name: string;
  price: number;
  unit: string;
  image_url: string;
  is_available: boolean;
  category: { name: string } | null;
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select(`*, category:categories(name)`)
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (isMounted) setProducts(data || []);
      } catch (error) {
        if (isMounted) {
          console.error('Error fetching products:', error);
          toast.error('Failed to load products');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadProducts();
    return () => { isMounted = false; };
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;

    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      
      toast.success(`${name} deleted successfully`);
      setProducts(products.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product');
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
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark">Products</h1>
          <p className="text-brand-muted mt-2">Manage your store's inventory.</p>
        </div>
        <Link 
          to="/admin/products/new" 
          className="bg-brand-green text-white px-6 py-3 rounded-md font-medium hover:bg-brand-green-dark transition-all shadow-sm flex items-center gap-2 w-fit"
        >
          <Plus className="w-5 h-5" />
          Add New Product
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-brand-border text-brand-muted">
              <tr>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img src={product.image_url} alt={product.name} className="w-12 h-12 rounded-lg object-cover bg-gray-100" />
                      <span className="font-bold text-brand-green-dark">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-brand-text">{product.category?.name || 'Uncategorized'}</td>
                  <td className="px-6 py-4 font-medium">₦{product.price.toLocaleString()} <span className="text-xs text-brand-muted">/ {product.unit}</span></td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${product.is_available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {product.is_available ? 'Active' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleDelete(product.id, product.name)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors" 
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-brand-muted">
                    No products found. Click "Add New Product" to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}