import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Facebook, Instagram, Twitter, Globe, Phone, MapPin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-12 font-poppins">
       <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
             {/* Brand info */}
             <div className="flex flex-col space-y-8">
                <Link to="/" className="flex items-center space-x-2 group">
                   <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
                      <Rocket className="text-white w-6 h-6 " />
                   </div>
                   <span className="text-2xl font-black tracking-tight text-white">
                      Book<span className="text-primary">flix</span>
                   </span>
                </Link>
                <p className="text-slate-400 font-medium leading-relaxed">
                   Providing magical reading experiences for children across the world. Quality stories in English and Arabic that inspire smart young minds.
                </p>
                <div className="flex space-x-4">
                   {[Facebook, Instagram, Twitter].map((Icon, index) => (
                      <motion.a
                         key={index}
                         href="#"
                         whileHover={{ y: -5, color: '#4f7fff' }}
                         className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center transition-colors shadow-xl"
                      >
                         <Icon size={20} />
                      </motion.a>
                   ))}
                </div>
             </div>

             {/* Navigation Links */}
             <div>
                <h4 className="text-white font-black text-xl mb-10 tracking-widest uppercase text-xs">Resources</h4>
                <ul className="space-y-4">
                   {['Home', 'Library', 'Pricing', 'About'].map((text) => (
                      <li key={text}>
                         <Link to={text === 'Home' ? '/' : `/${text.toLowerCase()}`} className="hover:text-primary transition-colors font-semibold">
                            {text}
                         </Link>
                      </li>
                   ))}
                </ul>
             </div>

             {/* Support and Privacy */}
             <div>
                <h4 className="text-white font-black text-xl mb-10 tracking-widest uppercase text-xs">Support</h4>
                <ul className="space-y-4">
                   {['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact Us'].map((text) => (
                      <li key={text}>
                         <a href="#" className="hover:text-primary transition-colors font-semibold">
                            {text}
                         </a>
                      </li>
                   ))}
                </ul>
             </div>

             {/* Contact details */}
             <div>
                <h4 className="text-white font-black text-xl mb-10 tracking-widest uppercase text-xs">Contact Info</h4>
                <ul className="space-y-6">
                   <li className="flex items-start space-x-4">
                      <MapPin size={24} className="text-primary flex-shrink-0" />
                      <span className="font-medium text-sm leading-relaxed">123 Story Lane, <br />Imagination City, WB 56789</span>
                   </li>
                   <li className="flex items-center space-x-4">
                      <Phone size={20} className="text-primary flex-shrink-0" />
                      <span className="font-medium text-sm">+1 123 456 7890</span>
                   </li>
                   <li className="flex items-center space-x-4">
                      <Mail size={20} className="text-primary flex-shrink-0" />
                      <span className="font-medium text-sm">hello@bookflix.com</span>
                   </li>
                </ul>
             </div>
          </div>

          <hr className="border-slate-800 mb-12" />

          {/* Language selector and Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
             <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">
                &copy; 2026 Bookflix Entertainment. All rights reserved.
             </p>

             <div className="flex items-center space-x-6">
                <button className="flex items-center space-x-2 text-sm font-bold text-slate-400 hover:text-white transition-colors border border-slate-700 px-4 py-2 rounded-full">
                   <Globe size={18} />
                   <span>EN</span>
                   <span className="text-slate-700 font-black">|</span>
                   <span>AR</span>
                </button>
             </div>
          </div>
       </div>
    </footer>
  );
};

export default Footer;
