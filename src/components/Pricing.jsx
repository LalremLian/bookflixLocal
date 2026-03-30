import React from 'react';
import { motion } from 'framer-motion';
import { pricingPlans } from '../data/pricing';
import { Check, Star, Crown } from 'lucide-react';

const Pricing = () => {
  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-800">
            Choose Your <span className="text-primary font-black">Plan</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
             Explore our flexible pricing plans and choose the best one for your child's reading journey. 
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch pt-12">
           {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-10 rounded-[3rem] bg-white border border-slate-100 flex flex-col items-center text-center group transition-all duration-500 shadow-xl ${plan.popular ? 'lg:scale-110 z-20 border-primary-light shadow-2xl ring-4 ring-primary/5' : ''}`}
                whileHover={{ y: -10, boxShadow: plan.popular ? "0 40px 100px -15px rgba(79, 127, 255, 0.4)" : "0 30px 60px -12px rgba(0, 0, 0, 0.1)" }}
              >
                {plan.popular && (
                  <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 bg-primary px-8 py-2.5 rounded-full text-white text-sm font-black shadow-xl flex items-center space-x-2 border-4 border-white transform rotate-[-2deg]">
                     <Crown size={18} fill="currentColor" />
                     <span>MOST POPULAR CHOICE</span>
                  </div>
                )}

                <div className={`w-16 h-16 rounded-[2rem] flex items-center justify-center mb-8 ${plan.popular ? 'bg-primary text-white' : 'bg-slate-50 text-slate-800'}`}>
                   {plan.id === 'free' ? <Star size={28} /> : (plan.id === 'monthly' ? <Star size={28} className="fill-secondary" /> : <Crown size={28} />)}
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline mb-8">
                   <span className="text-4xl font-extrabold text-slate-900">$</span>
                   <span className="text-6xl font-black text-slate-900 tracking-tight">{plan.price}</span>
                   <span className="text-slate-500 font-bold ml-2">/{plan.id === 'yearly' ? 'year' : 'month'}</span>
                </div>

                <ul className="w-full space-y-5 mb-10 text-left">
                   {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3 text-slate-600 font-medium leading-relaxed group">
                         <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${plan.popular ? 'bg-primary/10 text-primary' : 'bg-emerald-50 text-emerald-500'}`}>
                           <Check size={16} strokeWidth={3} />
                         </div>
                         <span className="group-hover:text-slate-800 transition-all">{feature}</span>
                      </li>
                   ))}
                </ul>

                <motion.button
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className={`w-full py-5 rounded-[2rem] text-lg font-black transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                >
                   {plan.cta}
                </motion.button>
              </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
