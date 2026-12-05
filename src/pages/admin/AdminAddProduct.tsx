import { useState, useEffect } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { toast } from 'sonner';
import { ArrowLeft, Loader2, UploadCloud } from 'lucide-react';

type Category = {
  id: string;
  name: string;
};

export default function AdminAddProduct() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    unit: 'per item',
    category_id: ''
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await supabase.from('categories').select('id, name');
      if (data && data.length > 0) {
        setCategories(data);
        setFormData(prev => ({ ...prev, category_id: data[0].id }));
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      toast.error('Please select an image for the product');
      return;
    }

    setIsSubmitting(true);

    try {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, imageFile);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);

      const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

      const { error: dbError } = await supabase
        .from('products')
        .insert({
          name: formData.name,
          slug,
          description: formData.description,
          price: parseFloat(formData.price),
          unit: formData.unit,
          category_id: formData.category_id,
          image_url: publicUrl,
          is_available: true
        });

      if (dbError) throw dbError;

      toast.success('Product added successfully!');
      navigate('/admin/products');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error('Error adding product:', error);
      toast.error(error.message || 'Failed to add product');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/admin/products" className="inline-flex items-center gap-2 text-sm font-bold text-brand-muted hover:text-brand-orange mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>
      
      {/* Upgraded Form Container */}
      <div className="bg-white p-8 rounded-3xl border-2 border-brand-orange/30 shadow-xl">
        <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark mb-8">Add New Product</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-brand-text mb-2">Product Image (From Phone)</label>
            <div className="flex items-center justify-center w-full">
              <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-56 border-2 border-brand-orange/30 border-dashed rounded-2xl cursor-pointer bg-brand-orange-light/50 hover:bg-brand-orange-light transition-colors overflow-hidden relative shadow-sm">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadCloud className="w-10 h-10 text-brand-orange mb-3" />
                    <p className="text-sm text-brand-text font-medium"><span className="font-bold text-brand-orange">Click to upload</span> from gallery</p>
                  </div>
                )}
                <input id="dropzone-file" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-brand-text mb-2">Product Name</label>
              <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all text-brand-text" placeholder="e.g. Fresh Organic Eggs" />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Category</label>
              <select required name="category_id" value={formData.category_id} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all text-brand-text">
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Unit Type</label>
              <input required name="unit" value={formData.unit} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all text-brand-text" placeholder="e.g. per crate, per bird" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-brand-text mb-2">Price (₦)</label>
              <input required name="price" value={formData.price} onChange={handleChange} type="number" min="0" step="0.01" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all text-brand-text" placeholder="e.g. 4500" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-brand-text mb-2">Description</label>
              <textarea required name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all text-brand-text" placeholder="Write a detailed description..."></textarea>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-green-dark transition-all shadow-md hover:shadow-lg disabled:opacity-70 mt-4">
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Product'}
          </button>
        </form>
      </div>
    </div>
  );
}