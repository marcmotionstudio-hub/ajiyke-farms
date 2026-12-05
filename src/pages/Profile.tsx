import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';
import { Loader2, Save, User as UserIcon, KeyRound, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    delivery_address: '',
    preferred_bank: ''
  });

  useEffect(() => {
    async function getProfile() {
      if (!user) return;
      
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (data) {
        setFormData({
          full_name: data.full_name || '',
          phone_number: data.phone_number || '',
          delivery_address: data.delivery_address || '',
          preferred_bank: data.preferred_bank || ''
        });
      }
      setLoading(false);
    }
    getProfile();
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);

    const { error } = await supabase
      .from('profiles')
      .update(formData)
      .eq('id', user.id);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Profile updated successfully!');
    }
    setSaving(false);
  };

  const handlePasswordReset = async () => {
    if (!user?.email) return;
    const { error } = await supabase.auth.resetPasswordForEmail(user.email);
    if (error) toast.error(error.message);
    else toast.success('Password reset link sent to your email!');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-brand-green" /></div>;

  return (
    <div className="bg-brand-bg min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-brand-orange/30 shadow-xl">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mb-8 text-center md:text-left">
            <div className="w-20 h-20 bg-gradient-to-br from-brand-green-light to-green-200 rounded-full flex items-center justify-center shrink-0 shadow-inner">
              <UserIcon className="w-10 h-10 text-brand-green" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-brand-green-dark">My Profile</h1>
              <p className="text-brand-muted text-sm">{user?.email}</p>
              
              <div className="flex flex-col md:flex-row items-center gap-4 mt-3">
                <button onClick={handlePasswordReset} className="text-sm font-bold text-brand-orange hover:underline flex items-center gap-1">
                  <KeyRound className="w-4 h-4" /> Reset Password
                </button>
                <Link to="/my-orders" className="text-sm font-bold text-brand-green hover:underline flex items-center gap-1">
                  <Package className="w-4 h-4" /> View My Orders & Tracking
                </Link>
              </div>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Full Name</label>
              <input required name="full_name" value={formData.full_name} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Phone Number</label>
              <input required name="phone_number" value={formData.phone_number} onChange={handleChange} type="tel" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all" placeholder="080 1234 5678" />
            </div>

            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Delivery Address</label>
              <textarea required name="delivery_address" value={formData.delivery_address} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all" placeholder="Enter your full address"></textarea>
            </div>

            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Preferred Bank</label>
              <select name="preferred_bank" value={formData.preferred_bank} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all">
                <option value="">Select a bank</option>
                <option value="Kuda">Kuda</option>
                <option value="OPay">OPay</option>
                <option value="PalmPay">PalmPay</option>
                <option value="First Bank">First Bank</option>
                <option value="GTBank">GTBank</option>
                <option value="Access Bank">Access Bank</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button type="submit" disabled={saving} className="w-full flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-green-dark transition-all shadow-md hover:shadow-lg disabled:opacity-70 mt-4">
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Save Profile</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}