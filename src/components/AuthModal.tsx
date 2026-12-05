import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Mail, Lock, User, Loader2 } from 'lucide-react';

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, signIn, signUp, sendResetOtp, verifyOtpAndReset } = useAuth();
  
  // 'login' | 'signup' | 'forgot' | 'reset'
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | 'reset'>('login');
  const [isLoading, setIsLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');

  if (!isAuthModalOpen) return null;

  const handleLoginOrSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    if (mode === 'login') await signIn(email, password);
    if (mode === 'signup') await signUp(email, password, name);
    setIsLoading(false);
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await sendResetOtp(email);
    if (success) setMode('reset');
    setIsLoading(false);
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await verifyOtpAndReset(email, otp, newPassword);
    if (success) setMode('login');
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-white rounded-3xl border-2 border-brand-orange/30 shadow-2xl w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        <button onClick={closeAuthModal} className="absolute top-4 right-4 text-gray-400 hover:text-brand-text z-10">
          <X className="w-6 h-6" />
        </button>

        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-brand-green-dark">
              {mode === 'login' && 'Welcome Back'}
              {mode === 'signup' && 'Create an Account'}
              {mode === 'forgot' && 'Reset Password'}
              {mode === 'reset' && 'Enter OTP'}
            </h2>
            <p className="text-brand-muted text-sm mt-2">
              {mode === 'login' && 'Sign in to continue'}
              {mode === 'signup' && 'Join AJIYKE Farms today'}
              {mode === 'forgot' && 'We will send you a One-Time Password'}
              {mode === 'reset' && `Enter the code sent to ${email}`}
            </p>
          </div>

          {/* LOGIN & SIGNUP FORM */}
          {(mode === 'login' || mode === 'signup') && (
            <form onSubmit={handleLoginOrSignup} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-bold text-brand-text mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none transition-all" placeholder="John Doe" />
                  </div>
                </div>
              )}
              <div>
                <label className="block text-sm font-bold text-brand-text mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none transition-all" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-bold text-brand-text">Password</label>
                  {mode === 'login' && (
                    <button type="button" onClick={() => setMode('forgot')} className="text-xs font-bold text-brand-orange hover:underline">Forgot?</button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none transition-all" placeholder="••••••••" />
                </div>
              </div>
              <button type="submit" disabled={isLoading} className="w-full bg-brand-green text-white font-bold py-3.5 rounded-xl hover:bg-brand-green-dark transition-all shadow-md flex justify-center items-center h-12 mt-2">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (mode === 'login' ? 'Sign In' : 'Sign Up')}
              </button>
            </form>
          )}

          {/* FORGOT PASSWORD (EMAIL INPUT) */}
          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-brand-text mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none transition-all" placeholder="you@example.com" />
                </div>
              </div>
              <button type="submit" disabled={isLoading} className="w-full bg-brand-orange text-white font-bold py-3.5 rounded-xl hover:bg-orange-600 transition-all shadow-md flex justify-center items-center h-12 mt-2">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send OTP'}
              </button>
              <div className="text-center mt-4">
                <button type="button" onClick={() => setMode('login')} className="text-sm font-bold text-brand-muted hover:text-brand-orange">Back to Login</button>
              </div>
            </form>
          )}

          {/* RESET PASSWORD (OTP INPUT) */}
          {mode === 'reset' && (
            <form onSubmit={handleReset} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-brand-text mb-1">6-Digit OTP</label>
                <input required type="text" maxLength={6} value={otp} onChange={e => setOtp(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none transition-all text-center tracking-[0.5em] font-bold text-lg" placeholder="000000" />
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-text mb-1">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input required type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-brand-orange/20 focus:border-brand-orange outline-none transition-all" placeholder="••••••••" />
                </div>
              </div>
              <button type="submit" disabled={isLoading} className="w-full bg-brand-green text-white font-bold py-3.5 rounded-xl hover:bg-brand-green-dark transition-all shadow-md flex justify-center items-center h-12 mt-2">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Reset Password'}
              </button>
            </form>
          )}

          {/* TOGGLE MODES */}
          {(mode === 'login' || mode === 'signup') && (
            <div className="mt-6 text-center">
              <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="text-sm font-bold text-brand-orange hover:underline">
                {mode === 'login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}