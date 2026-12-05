import { useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';
import { Loader2, Send } from 'lucide-react';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('messages').insert({
      name: formData.name,
      email: formData.email,
      message: formData.message
    });

    if (error) {
      toast.error('Failed to send message. Please try again.');
    } else {
      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    }
    setLoading(false);
  };

  return (
    <div className="bg-brand-bg min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-brand-green-dark mb-4">Get in Touch</h1>
          <p className="text-brand-muted">Have a question or want to place a bulk order? We're here to help.</p>
        </div>

        <div className="bg-white rounded-3xl border-2 border-brand-orange/30 shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Your Name</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-text mb-2">Email Address</label>
              <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-brand-text mb-2">Message</label>
              <textarea required rows={5} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none"></textarea>
            </div>
            <div className="md:col-span-2">
              <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-green-dark transition-all shadow-md disabled:opacity-70">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-5 h-5" /> Send Message</>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}