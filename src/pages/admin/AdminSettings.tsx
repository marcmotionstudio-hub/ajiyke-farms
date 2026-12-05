import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { toast } from 'sonner';
import { Loader2, Save, Settings as SettingsIcon, Landmark, Share2 } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export default function AdminSettings() {
  const { refreshSettings } = useSettings();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    contact_email: '', contact_phone: '',
    bank_name: '', bank_account_name: '', bank_account_number: '',
    whatsapp_number: '', facebook_url: ''
  });

  useEffect(() => {
    async function getSettings() {
      const { data } = await supabase.from('store_settings').select('*').eq('id', 1).single();
      if (data) {
        setFormData({
          contact_email: data.contact_email || '',
          contact_phone: data.contact_phone || '',
          bank_name: data.bank_name || '',
          bank_account_name: data.bank_account_name || '',
          bank_account_number: data.bank_account_number || '',
          whatsapp_number: data.whatsapp_number || '',
          facebook_url: data.facebook_url || ''
        });
      }
      setLoading(false);
    }
    getSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const { error } = await supabase
      .from('store_settings')
      .update(formData)
      .eq('id', 1);

    if (error) {
      toast.error('Failed to save settings');
    } else {
      toast.success('Store settings updated successfully!');
      await refreshSettings(); // Update global state instantly
    }
    setSaving(false);
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="w-8 h-8 animate-spin text-brand-green" /></div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark">Store Settings</h1>
        <p className="text-brand-muted mt-2">Manage your contact info, bank details, and social links.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Contact Info */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-brand-orange/30 shadow-xl space-y-4">
          <h2 className="text-xl font-bold text-brand-green-dark flex items-center gap-2 mb-4"><SettingsIcon className="w-5 h-5 text-brand-orange" /> Contact Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Email Address</label>
              <input name="contact_email" value={formData.contact_email} onChange={handleChange} type="email" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Phone Number</label>
              <input name="contact_phone" value={formData.contact_phone} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
          </div>
        </div>

        {/* Bank Details */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-brand-orange/30 shadow-xl space-y-4">
          <h2 className="text-xl font-bold text-brand-green-dark flex items-center gap-2 mb-4"><Landmark className="w-5 h-5 text-brand-orange" /> Bank Details (For Checkout)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Bank Name</label>
              <input name="bank_name" value={formData.bank_name} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Account Name</label>
              <input name="bank_account_name" value={formData.bank_account_name} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Account Number</label>
              <input name="bank_account_number" value={formData.bank_account_number} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-brand-orange/30 shadow-xl space-y-4">
          <h2 className="text-xl font-bold text-brand-green-dark flex items-center gap-2 mb-4"><Share2 className="w-5 h-5 text-brand-orange" /> Social Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">WhatsApp Number (e.g. +2348012345678)</label>
              <input name="whatsapp_number" value={formData.whatsapp_number} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Facebook URL</label>
              <input name="facebook_url" value={formData.facebook_url} onChange={handleChange} type="url" className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="w-full flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-green-dark transition-all shadow-md">
          {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Save Settings</>}
        </button>
      </form>
    </div>
  );
}