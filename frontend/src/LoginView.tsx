import React from 'react';
import { Shield, Lock, Mail, User, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginViewProps {
  onLoginSuccess: () => void;
}

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [isLogin, setIsLogin] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate authentication protocol
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto mt-12 space-y-8">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto border border-gold/20 mb-4">
          <Shield className="text-gold" size={32} />
        </div>
        <h2 className="text-3xl font-serif italic text-ink">
          {isLogin ? 'Access Terminal' : 'Register Analyst'}
        </h2>
        <p className="text-ink-muted text-sm uppercase tracking-widest">
          {isLogin ? 'Enter credentials for secure uplink' : 'Initialize new intelligence profile'}
        </p>
      </div>

      <div className="bg-surface border border-border p-8 rounded-sm shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-ink-muted font-bold">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
                <input 
                  type="text" 
                  required
                  placeholder="Analyst Name"
                  className="w-full bg-bg border border-border p-3 pl-10 rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-all font-mono"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-ink-muted font-bold">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
              <input 
                type="email" 
                required
                placeholder="analyst@goldendossier.intel"
                className="w-full bg-bg border border-border p-3 pl-10 rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-all font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-ink-muted font-bold">Access Key</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
              <input 
                type="password" 
                required
                placeholder="••••••••••••"
                className="w-full bg-bg border border-border p-3 pl-10 rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-all font-mono"
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-gold text-bg py-3 text-xs font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-gold-muted transition-all flex items-center justify-center space-x-2 group"
          >
            {isLoading ? (
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full"
              />
            ) : (
              <>
                <span>{isLogin ? 'Initialize Uplink' : 'Create Profile'}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>

      <div className="text-center">
        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="text-[10px] uppercase tracking-widest text-ink-muted hover:text-gold transition-colors"
        >
          {isLogin ? "Don't have an account? Register here" : "Already have an account? Login here"}
        </button>
      </div>

      <div className="flex items-center justify-center space-x-4 pt-8 opacity-30 grayscale">
        <div className="h-[1px] w-12 bg-border" />
        <span className="text-[8px] uppercase tracking-[0.3em] font-mono">End-to-End Encryption Active</span>
        <div className="h-[1px] w-12 bg-border" />
      </div>
    </div>
  );
}
