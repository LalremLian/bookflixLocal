import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, ShieldCheck, Clock } from 'lucide-react';

const controls = [
  {
     title: "Track Reading Progress",
     description: "See what your child is reading and how they're improving.",
     icon: <LayoutDashboard className="w-8 h-8 text-primary" />,
     bg: "bg-primary/10",
  },
  {
     title: "Manage Multiple Children",
     description: "Create unique profiles for each of your little readers.",
     icon: <Users className="w-8 h-8 text-secondary" />,
     bg: "bg-secondary/10",
  },
  {
     title: "Set Screen Time Limits",
     description: "Control how much time your child spends reading daily.",
     icon: <Clock className="w-8 h-8 text-emerald-500" />,
     bg: "bg-emerald-50/20",
  },
  {
     title: "100% Safe Access",
     description: "No ads, no external links, just pure learning fun.",
     icon: <ShieldCheck className="w-8 h-8 text-rose-500" />,
     bg: "bg-rose-50/20",
  }
];

const ParentControl = () => {
  return (
    <section className="py-24 bg-soft-blue" id="parent-control">
       <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
             >
                <h2 className="text-3xl md:text-5xl font-extrabold mb-10 text-slate-800 leading-tight">
                   You're always <span className="text-primary font-black">in control.</span>
                </h2>
                <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">
                   Our comprehensive Parent Dashboard gives you all the tools you need to support and guide your child's learning journey effectively. 
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {controls.map((control, index) => (
                      <div key={index} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-50 hover:shadow-2xl hover:translate-y-[-5px] transition-all group">
                         <div className={`w-14 h-14 ${control.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                            {control.icon}
                         </div>
                         <h4 className="text-lg font-bold text-slate-800 mb-2 truncate">{control.title}</h4>
                         <p className="text-slate-500 text-sm leading-relaxed">{control.description}</p>
                      </div>
                   ))}
                </div>
             </motion.div>

             <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative"
             >
                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl skew-y-3 transform hover:rotate-0 transition-all duration-700">
                   <img 
                     src="https://images.unsplash.com/photo-1543332164-6e82f3555db1?q=80&w=1200" 
                     className="w-full h-full object-cover" 
                     alt="Parental control screen"
                   />
                </div>
                
                <motion.div 
                   animate={{ y: [0, -20, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="absolute -top-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl z-20 flex items-center space-x-4 border border-slate-50 border-8 border-white"
                >
                   <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                      <LayoutDashboard className="text-white w-8 h-8" />
                   </div>
                   <div>
                      <p className="text-sm font-bold text-slate-400">Total Reading Time</p>
                      <p className="text-2xl font-black text-slate-800">42 Hours</p>
                   </div>
                </motion.div>
             </motion.div>
          </div>
       </div>
    </section>
  );
};

export default ParentControl;
