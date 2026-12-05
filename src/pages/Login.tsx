import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, Lock } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, user, isAdmin } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate(isAdmin ? '/admin' : '/');
    }
  }, [user, isAdmin, navigate]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await signIn(email, password);
    setIsLoading(false);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-brand-bg px-4">
      <div className="bg-white p-8 rounded-3xl border-2 border-brand-orange/30 shadow-2xl w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-brand-orange-light rounded-full flex items-center justify-center mb-4 shadow-sm">
            <Lock className="w-6 h-6 text-brand-orange" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-green-dark">Login</h1>
          <p className="text-brand-muted text-sm mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-brand-text mb-2">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-bold text-brand-text mb-2">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 bg-white shadow-sm focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={isLoading} className="w-full bg-brand-green text-white font-bold py-3.5 rounded-xl hover:bg-brand-green-dark transition-all shadow-md flex justify-center items-center h-12 mt-2">
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}