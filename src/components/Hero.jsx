import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden hero-gradient">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-accent/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 text-primary rounded-full mb-6">
            <Star className="w-4 h-4 fill-primary" />
            <span className="text-xs font-bold uppercase tracking-wider">Trusted by 50,000+ Parents</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Interactive Reading for <br />
            <span className="gradient-text">Smart Young Minds</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Discover a magical world of stories, audiobooks, and interactive learning. 
            Empower your child to learn English and Arabic through play.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -15px rgba(79, 127, 255, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-full text-lg font-bold shadow-xl shadow-primary/30 flex items-center justify-center space-x-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-white text-slate-800 px-10 py-5 rounded-full text-lg font-bold border-2 border-slate-100 flex items-center justify-center space-x-2 hover:bg-slate-50 transition-all font-poppins"
            >
              <Play className="w-5 h-5 fill-primary text-primary" />
              <span>Explore Library</span>
            </motion.button>
          </div>

          <div className="mt-12 flex items-center justify-center lg:justify-start space-x-6">
             <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=child${i}`} className="w-10 h-10 rounded-full border-2 border-white" alt="child user" />
                ))}
             </div>
             <p className="text-sm font-medium text-slate-500">
               <span className="text-slate-800 font-bold">4.9/5</span> average rating from 10k stores.
             </p>
          </div>
        </motion.div>

        {/* Visual content */}
        <motion.div
           initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
           animate={{ opacity: 1, scale: 1, rotate: 0 }}
           transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
           className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform hover:rotate-2 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1544333333-a3d839396384?q=80&w=1200&auto=format&fit=crop" 
              className="w-full aspect-[4/3] object-cover" 
              alt="Magical reading time" 
            />
          </div>
          
          {/* Floating cards */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center space-x-3 border border-slate-50"
          >
            <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
              <Star className="text-secondary fill-secondary w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400">Weekly Achievement</p>
              <p className="font-bold text-slate-800">10 Books Read! 🏆</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center space-x-3 border border-slate-50"
          >
            <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
               <Play className="text-accent fill-accent w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400">Now Narating</p>
              <p className="font-bold text-slate-800">The Space Adventurer</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
