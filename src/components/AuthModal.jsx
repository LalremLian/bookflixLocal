import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Github } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, type = 'login' }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={onClose}
           className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
        />
        
        {/* Modal Content */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9, y: 20 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.9, y: 20 }}
           className="relative w-full max-w-md bg-white rounded-[3rem] shadow-3xl overflow-hidden p-10"
        >
           <button 
             onClick={onClose}
             className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-800 transition-colors"
           >
              <X size={24} />
           </button>

           <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-slate-900 mb-2">
                 {type === 'login' ? 'Welcome Back!' : 'Start Your Journey'}
              </h2>
              <p className="text-slate-500 font-medium tracking-tight uppercase text-xs">
                 {type === 'login' ? 'Login to your parent account' : 'Created for smart young minds'}
              </p>
           </div>

           <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {type === 'signup' && (
                <div className="relative">
                   <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                   <input
                     type="text"
                     placeholder="Full Name"
                     className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-full focus:outline-none focus:ring-4 focus:ring-primary/10 font-bold"
                   />
                </div>
              )}
              
              <div className="relative">
                 <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                 <input
                   type="email"
                   placeholder="Email Address"
                   className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-full focus:outline-none focus:ring-4 focus:ring-primary/10 font-bold"
                 />
              </div>

              <div className="relative">
                 <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                 <input
                   type="password"
                   placeholder="Password"
                   className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-full focus:outline-none focus:ring-4 focus:ring-primary/10 font-bold"
                 />
              </div>

              <button className="w-full py-4 bg-primary text-white rounded-full text-lg font-black shadow-xl shadow-primary/30 hover:bg-primary-dark transition-all transform hover:scale-[1.02] active:scale-95">
                 {type === 'login' ? 'Login' : 'Sign Up'}
              </button>
           </form>

           <div className="mt-8 relative text-center">
              <div className="absolute inset-0 flex items-center">
                 <div className="w-full border-t border-slate-100"></div>
              </div>
              <span className="relative z-10 px-4 bg-white text-slate-400 font-bold text-xs uppercase">Or with</span>
           </div>

           <div className="mt-8 grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-2 py-3 border border-slate-100 rounded-full hover:bg-slate-50 transition-colors font-bold text-slate-600">
                 <Github size={18} />
                 <span>Github</span>
              </button>
              <button className="flex items-center justify-center space-x-2 py-3 border border-slate-100 rounded-full hover:bg-slate-50 transition-colors font-bold text-slate-600">
                 <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] text-white font-black">G</div>
                 <span>Google</span>
              </button>
           </div>

           <p className="mt-10 text-center text-slate-500 font-medium">
              {type === 'login' ? "Don't have an account?" : "Already have an account?"}
              <button className="ml-2 text-primary font-bold hover:underline">
                 {type === 'login' ? 'Sign up for free' : 'Log in here'}
              </button>
           </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthModal;
