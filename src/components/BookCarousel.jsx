import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { books } from '../data/books';
import { ChevronLeft, ChevronRight, Eye, Play } from 'lucide-react';

const BookCarousel = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-soft-blue overflow-hidden" id="featured-books">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-800">
               Featured <span className="text-primary font-bold">Books</span>
            </h2>
            <p className="text-slate-500 max-w-xl text-lg">
              Explore our hand-picked collection of stories designed to spark imagination and curiosity in every child.
            </p>
          </div>

          <div className="flex space-x-3">
             <button
               onClick={scrollLeft}
               className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-400"
             >
                <ChevronLeft size={28} />
             </button>
             <button
               onClick={scrollRight}
               className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-400"
             >
                <ChevronRight size={28} />
             </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex space-x-8 overflow-x-auto no-scrollbar pb-12 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {books.map((book) => (
             <motion.div
               key={book.id}
               className="min-w-[280px] md:min-w-[320px] bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-50 snap-start flex flex-col group"
               whileHover={{ y: -8 }}
             >
                <div className="relative aspect-[3/4] overflow-hidden">
                   <img 
                      src={book.image} 
                      alt={book.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm">
                      {book.language === 'EN' ? '🇬🇧 English' : '🇸🇦 Arabic'}
                   </div>
                   
                   {/* Overlay Actions */}
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                      <button className="p-3 bg-white rounded-full text-primary hover:scale-110 transition-transform shadow-lg">
                         <Eye size={24} />
                      </button>
                      <button className="p-3 bg-primary rounded-full text-white hover:scale-110 transition-transform shadow-lg">
                         <Play size={24} fill="currentColor" />
                      </button>
                   </div>
                </div>

                <div className="p-8 flex flex-col items-center text-center">
                   <span className="text-secondary text-xs font-bold tracking-widest uppercase mb-2">{book.category}</span>
                   <h3 className={book.language === 'AR' ? 'text-2xl font-bold text-slate-800 mb-3 font-poppins' : 'text-xl font-bold text-slate-800 mb-3 font-poppins'}>
                     {book.title}
                   </h3>
                   <div className="flex items-center space-x-4 mt-auto">
                      <button className="text-sm font-bold text-slate-500 hover:text-primary transition-colors">
                        Preview
                      </button>
                      <button className="px-6 py-2 bg-primary text-white text-sm font-bold rounded-full shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
                        Read Now
                      </button>
                   </div>
                </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookCarousel;
