import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Star, ShieldCheck, Heart } from 'lucide-react';

const benefits = [
  {
    title: "Improve Reading Skills",
    description: "Our scientifically-backed approach helps children read faster and better.",
    icon: <Star className="text-secondary fill-secondary" />,
  },
  {
    title: "Enhance Vocabulary",
    description: "Learn thousands of new words in context in both English and Arabic.",
    icon: <Heart className="text-accent fill-accent" />,
  },
  {
    title: "Safe Learning Environment",
    description: "A secure, ad-free space where kids can explore safely without distractions.",
    icon: <ShieldCheck className="text-primary fill-primary" />,
  },
  {
    title: "Daily Motivation",
    description: "Rewards and badges keep children motivated to read more every day.",
    icon: <CheckCircle2 className="text-emerald-500 fill-emerald-500" />,
  }
];

const Benefits = () => {
  return (
    <section className="py-24 bg-white" id="benefits">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Visual Content */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="relative"
        >
           <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-3xl transform -rotate-2 hover:rotate-0 transition-all duration-700">
               <img 
                 src="https://images.unsplash.com/photo-1473679408190-06929dd35661?q=80&w=1200&auto=format&fit=crop" 
                 alt="Safe reading for kids" 
                 className="w-full h-full object-cover"
               />
           </div>
           
           {/* Decorative elements */}
           <div className="absolute top-[-20px] left-[-20px] w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse" />
           <div className="absolute bottom-[-20px] right-[-20px] w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
        </motion.div>

        {/* Text Content */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-10 text-slate-800 leading-tight">
            More than just stories, <br />
            <span className="gradient-text font-black tracking-tight">an adventure awaits.</span>
          </h2>

          <div className="space-y-8">
             {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-5 group">
                   <div className="w-12 h-12 rounded-2xl bg-white shadow-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      {benefit.icon}
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2 truncate max-w-xs">{benefit.title}</h3>
                      <p className="text-slate-500 leading-relaxed max-w-md">{benefit.description}</p>
                   </div>
                </div>
             ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 bg-primary text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl shadow-primary/30 transition-all hover:bg-primary-dark"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
