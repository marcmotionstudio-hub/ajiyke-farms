import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, ShieldCheck, Truck, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // <-- Added

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  unit: string;
  image_url: string;
  is_available: boolean;
  category: { name: string } | null;
};

export default function ProductDetails() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const { user, openAuthModal } = useAuth(); // <-- Added
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select(`*, category:categories(name)`)
          .eq('slug', slug)
          .single();

        if (error) throw error;
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-brand-bg">
        <Loader2 className="w-10 h-10 text-brand-green animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl font-bold text-brand-green-dark mb-4">Product not found</h2>
        <Link to="/products" className="text-brand-orange hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-green transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to all products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100 border border-brand-border shadow-sm">
            <img 
              src={product.image_url} 
              alt={product.name} 
              className="w-full h-full object-cover" 
            />
            {!product.is_available && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                <span className="bg-brand-text text-white px-6 py-3 rounded-md font-medium text-lg">Out of Stock</span>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-2">
              <span className="bg-brand-green-light text-brand-green text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {product.category?.name || 'Uncategorized'}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-green-dark mb-4">
              {product.name}
            </h1>
            
            <p className="text-2xl font-bold text-brand-orange mb-6">
              ₦{product.price.toLocaleString()} <span className="text-sm font-normal text-brand-muted">/ {product.unit}</span>
            </p>

            <p className="text-brand-text text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-8">
              <button 
                onClick={() => {
                  if (!user) {
                    openAuthModal(); // <-- Trigger Modal if not logged in
                  } else {
                    addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image_url,
                      unit: product.unit
                    });
                  }
                }}
                disabled={!product.is_available}
                className="flex-1 flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-4 rounded-md font-medium hover:bg-brand-green-dark transition-all shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-5 h-5" />
                Add to Cart
              </button>
            </div>

            <div className="border-t border-brand-border pt-6 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-green" />
                <span className="text-sm font-medium text-brand-text">Quality Guaranteed</span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-brand-green" />
                <span className="text-sm font-medium text-brand-text">Easy Delivery</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}