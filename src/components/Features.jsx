import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Mic, Type, Trophy, LayoutDashboard } from 'lucide-react';

const features = [
  {
    title: "Interactive Books",
    description: "Every story comes to life with touch and animation.",
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    bg: "bg-primary/10",
  },
  {
    title: "Audio Narration",
    description: "Listen to high-quality audio in English and Arabic.",
    icon: <Mic className="w-8 h-8 text-secondary" />,
    bg: "bg-secondary/10",
  },
  {
    title: "Word Highlighting",
    description: "Build reading skills with real-time text sync.",
    icon: <Type className="w-8 h-8 text-accent" />,
    bg: "bg-accent/10",
  },
  {
    title: "Quizzes & Rewards",
    description: "Gamified learning that keeps your child engaged.",
    icon: <Trophy className="w-8 h-8 text-emerald-500" />,
    bg: "bg-emerald-50/20",
  },
  {
    title: "Parent Dashboard",
    description: "Follow your child's progress with clear insights.",
    icon: <LayoutDashboard className="w-8 h-8 text-rose-500" />,
    bg: "bg-rose-50/20",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-800">
            Why Choose <span className="text-primary font-bold">Bookflix?</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Essential tools designed to make reading an adventure your child will love every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.08)" }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center group transition-all"
            >
              <div className={`w-16 h-16 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
