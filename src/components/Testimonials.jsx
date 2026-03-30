import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../data/testimonials';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-soft-purple overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
        {/* Left Side: Illustration */}
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="relative"
        >
           <div className="relative z-10 w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-[12px] border-white outline outline-4 outline-slate-100 flex items-center justify-center bg-slate-50">
             <img 
               src="https://images.unsplash.com/photo-1543332164-6e82f3555db1?q=80&w=800&auto=format&fit=crop" 
               alt="Happy kids" 
               className="w-full h-full object-cover"
             />
           </div>
           
           <div className="absolute top-10 right-[-20px] bg-secondary p-4 rounded-3xl shadow-xl z-20 flex items-center space-x-2 border-4 border-white transform rotate-12">
             <Star className="text-white fill-white w-5 h-5" />
             <span className="text-white font-black text-xs uppercase tracking-widest">Top Rated Platform</span>
           </div>
        </motion.div>

        {/* Right Side: Content */}
        <div className="flex-1 text-center lg:text-left relative w-full">
           <Quote className="absolute top-[-30px] left-[-30px] w-20 h-20 text-indigo-100 rotate-180 -z-10" />
           
           <h2 className="text-3xl md:text-5xl font-extrabold mb-10 text-slate-800 leading-tight">
             Trusted by <span className="text-primary font-bold">Parents around the Globe</span>
           </h2>

           <div className="relative mb-12 min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                   key={index}
                   initial={{ opacity: 0, x: 50 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -50 }}
                   transition={{ duration: 0.5 }}
                   className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-50 flex flex-col md:flex-row items-center md:items-start gap-8"
                >
                   <img src={testimonials[index].avatar} alt={testimonials[index].name} className="w-20 h-20 rounded-full border-4 border-primary/20 shadow-lg" />
                   <div className="flex-1">
                      <div className="flex justify-center md:justify-start mb-4">
                         {[...Array(testimonials[index].rating)].map((_, i) => (
                           <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />
                         ))}
                      </div>
                      <p className="text-xl md:text-2xl text-slate-700 italic font-medium leading-relaxed mb-6 font-poppins">
                        "{testimonials[index].text}"
                      </p>
                      <h4 className="text-xl font-bold text-slate-900">{testimonials[index].name}</h4>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{testimonials[index].role}</p>
                   </div>
                </motion.div>
              </AnimatePresence>
           </div>

           <div className="flex justify-center lg:justify-start space-x-4">
              <button
                onClick={prev}
                className="w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-400 border border-slate-50"
              >
                 <ChevronLeft size={28} />
              </button>
              <button
                onClick={next}
                className="w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-400 border border-slate-50"
              >
                 <ChevronRight size={28} />
              </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
