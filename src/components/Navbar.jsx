import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Menu, X, Rocket, LogIn, UserPlus } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import AuthModal from './AuthModal';

const cn = (...args) => twMerge(clsx(args));

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authType, setAuthType] = useState('login');
  const location = useLocation();

  const openAuth = (type) => {
    setAuthType(type);
    setIsAuthModalOpen(true);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Library', path: '/library' },
    { name: 'Pricing', path: '/#pricing' },
    { name: 'About', path: '/#about' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-poppins px-4 md:px-8",
        isScrolled ? "py-3 bg-white/80 backdrop-blur-md shadow-sm border-b" : "py-6 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
            <Rocket className="text-white w-6 h-6 " />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-800">
            Book<span className="text-primary">flix</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={cn(
                "text-sm font-semibold transition-colors hover:text-primary",
                location.pathname === link.path ? "text-primary" : "text-slate-600"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button 
            onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')}
            className="flex items-center space-x-1 text-sm font-medium text-slate-600 hover:text-primary transition-colors px-3 py-2 rounded-full border border-slate-200"
          >
            <Globe className="w-4 h-4" />
            <span>{lang}</span>
          </button>
          
          <button 
            onClick={() => openAuth('login')}
            className="text-sm font-bold text-slate-700 hover:text-primary transition-colors flex items-center space-x-2"
          >
            <LogIn size={18} />
            <span>Login</span>
          </button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openAuth('signup')}
            className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all flex items-center space-x-2"
          >
            <UserPlus size={18} />
            <span>Sign Up</span>
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-800"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t p-6 md:hidden flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold text-slate-700 hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
            <hr />
            <div className="flex flex-col space-y-3">
               <button 
                 onClick={() => openAuth('login')}
                 className="w-full text-center py-3 text-slate-700 font-bold border rounded-xl"
               >
                Login
              </button>
               <button 
                 onClick={() => openAuth('signup')}
                 className="w-full text-center py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20"
               >
                Sign Up
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        type={authType} 
      />
    </nav>
  );
};

export default Navbar;
