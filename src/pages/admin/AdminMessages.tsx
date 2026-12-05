import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Loader2, MailOpen } from 'lucide-react';

type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export default function AdminMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMessages() {
      const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
      if (data) setMessages(data);
      setLoading(false);
    }
    fetchMessages();
  }, []);

  const markAsRead = async (id: string) => {
    await supabase.from('messages').update({ is_read: true }).eq('id', id);
    setMessages(messages.map(m => m.id === id ? { ...m, is_read: true } : m));
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Loader2 className="w-8 h-8 animate-spin text-brand-green" /></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark">Inbox</h1>
        <p className="text-brand-muted mt-2">Customer enquiries and messages.</p>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border-2 border-brand-orange/30 text-brand-muted">No messages yet.</div>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className={`p-6 rounded-2xl border-2 shadow-sm ${msg.is_read ? 'bg-gray-50 border-gray-200' : 'bg-white border-brand-orange/30 shadow-lg'}`}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className={`font-bold ${msg.is_read ? 'text-brand-muted' : 'text-brand-green-dark'}`}>{msg.name} <span className="text-sm font-normal">({msg.email})</span></h3>
                  <p className="text-xs text-brand-muted">{new Date(msg.created_at).toLocaleString()}</p>
                </div>
                {!msg.is_read && (
                  <button onClick={() => markAsRead(msg.id)} className="text-xs font-bold bg-brand-orange text-white px-3 py-1 rounded-md hover:bg-orange-600 flex items-center gap-1 transition-colors">
                    <MailOpen className="w-3 h-3" /> Mark Read
                  </button>
                )}
              </div>
              <p className={`text-sm mt-3 ${msg.is_read ? 'text-gray-500' : 'text-brand-text'}`}>{msg.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}