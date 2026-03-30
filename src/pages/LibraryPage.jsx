import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { books } from '../data/books';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Search, Filter, BookOpen, Eye, Play } from 'lucide-react';

const LibraryPage = () => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  const categories = ['All', 'Fantasy', 'Nature', 'Sci-Fi', 'Adventure', 'Learning', 'Mystery', 'Social', 'Daily Life'];

  const filteredBooks = books.filter(book => {
    const matchesFilter = filter === 'All' || book.category === filter;
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-poppins pt-24">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 md:px-8 py-16">
         {/* Search and Filters */}
         <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 px-4 py-8 bg-white rounded-[3rem] shadow-xl border border-slate-100">
            <div className="relative w-full md:w-[400px]">
               <input
                 type="text"
                 placeholder="Search for stories..."
                 className="w-full bg-slate-50 text-slate-800 px-14 py-4 rounded-full border border-slate-200 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder-slate-400"
                 onChange={(e) => setSearchTerm(e.target.value)}
                 value={searchTerm}
               />
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
               <div className="flex items-center space-x-2 mr-4 text-slate-400 font-bold text-sm uppercase tracking-widest">
                  <Filter size={18} />
                  <span>Category:</span>
               </div>
               {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${filter === cat ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                  >
                     {cat}
                  </button>
               ))}
            </div>
         </div>

         {/* Grid results */}
         {filteredBooks.length > 0 ? (
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
             {filteredBooks.map((book, index) => (
                <motion.div
                   key={book.id}
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ delay: index * 0.05 }}
                   whileHover={{ y: -10 }}
                   className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-50 group transition-all duration-300"
                >
                   <div className="relative aspect-[3/4] overflow-hidden">
                      <img 
                        src={book.image} 
                        alt={book.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm">
                        {book.language === 'EN' ? '🇬🇧 English' : '🇸🇦 Arabic'}
                      </div>
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                         <button className="p-3 bg-white rounded-full text-primary hover:scale-110 transition-transform">
                            <Eye size={24} />
                         </button>
                         <button className="p-3 bg-primary rounded-full text-white hover:scale-110 transition-transform">
                            <Play size={24} fill="currentColor" />
                         </button>
                      </div>
                   </div>

                   <div className="p-8 flex flex-col items-center text-center">
                      <span className="text-secondary text-xs font-black tracking-widest uppercase mb-3">{book.category}</span>
                      <h3 className="text-xl font-bold text-slate-800 mb-6 min-h-[56px] flex items-center justify-center leading-tight">
                         {book.title}
                      </h3>
                      <button className="w-full py-4 bg-slate-50 border border-slate-100 text-slate-700 text-sm font-black rounded-full hover:bg-primary hover:text-white hover:border-primary transition-all flex items-center justify-center space-x-2 uppercase tracking-widest">
                         <BookOpen size={18} />
                         <span>Read Story</span>
                      </button>
                   </div>
                </motion.div>
             ))}
           </div>
         ) : (
           <div className="py-32 text-center">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8">
                 <Search size={40} className="text-slate-300" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-4">No books found.</h3>
              <p className="text-slate-400 font-medium">Try another category or search term.</p>
           </div>
         )}
      </main>
      <Footer />
    </div>
  );
};

export default LibraryPage;
