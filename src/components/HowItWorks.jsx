import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, UserCircle, BookOpen } from 'lucide-react';

const steps = [
  {
    title: "Create Parent Account",
    description: "Start with a simple signup and setup your parent profile with ease.",
    icon: <UserPlus className="w-10 h-10 text-white" />,
    color: "bg-primary",
  },
  {
    title: "Add Child Profile",
    description: "Customize profiles for each child to track their personal reading journey.",
    icon: <UserCircle className="w-10 h-10 text-white" />,
    color: "bg-secondary",
  },
  {
    title: "Start Reading",
    description: "Explore the library together and enjoy stories in English and Arabic.",
    icon: <BookOpen className="w-10 h-10 text-white" />,
    color: "bg-accent",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-800">
            3 Simple Steps to <span className="text-primary font-bold">Start</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Setting up Bookflix takes only a few minutes. We've made it as simple as reading a story.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] h-1 border-t-2 border-dashed border-slate-200 -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex-1 flex flex-col items-center text-center group max-w-sm"
            >
              <div className={`w-28 h-28 ${step.color} rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl shadow-indigo-500/20 group-hover:rotate-6 transition-transform relative z-10`}>
                {step.icon}
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-white shadow-xl rounded-full flex items-center justify-center text-lg font-black text-slate-800">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-4">{step.title}</h3>
              <p className="text-slate-500 text-lg leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
