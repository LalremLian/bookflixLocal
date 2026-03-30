import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
       {/* Decorative circles */}
       <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -z-0" />
       <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl -z-0" />

       <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
          >
             <div className="inline-flex items-center space-x-2 px-6 py-2.5 bg-white/20 text-white rounded-full mb-8 font-black text-sm uppercase tracking-widest shadow-xl backdrop-blur-md border border-white/30">
                <Sparkles size={20} className="text-secondary fill-secondary" />
                <span>Join the Magic Today</span>
             </div>

             <h2 className="text-4xl md:text-7xl font-black text-white mb-10 leading-tight">
                Start Your Child’s <br />
                Reading <span className="text-secondary font-black tracking-tighter">Journey.</span>
             </h2>

             <p className="text-white/80 text-xl md:text-2xl mb-14 max-w-3xl mx-auto leading-relaxed font-medium">
                Unlock thousands of stories and interactive learning activities. No commitment, cancel anytime.
             </p>

             <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
                <motion.button
                   whileHover={{ scale: 1.05, boxShadow: "0 30px 60px -15px rgba(255, 255, 255, 0.3)" }}
                   whileTap={{ scale: 0.95 }}
                   className="w-full sm:w-auto bg-white text-primary px-12 py-6 rounded-[2.5rem] text-xl font-black shadow-2xl transition-all"
                >
                   Sign Up Now
                </motion.button>
                <motion.button
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className="w-full sm:w-auto bg-primary text-white border-4 border-white border-opacity-30 px-12 py-6 rounded-[2.5rem] text-xl font-black shadow-xl flex items-center justify-center space-x-3 hover:bg-white/10 transition-all font-poppins"
                >
                   <span>Free Trial</span>
                   <ArrowRight className="w-6 h-6" />
                </motion.button>
             </div>
          </motion.div>
       </div>
    </section>
  );
};

export default FinalCTA;
