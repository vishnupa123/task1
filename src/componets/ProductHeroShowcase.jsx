import React, { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';

const ProductHeroShowcase = () => {
  const [selectedSize, setSelectedSize] = useState(12);
  const [selectedColor, setSelectedColor] = useState('red');

  return (
    <section className="bg-[#FAF3E9] w-full py-16 px-6 sm:px-12 lg:px-20 select-none overflow-hidden min-h-[550px] flex items-center">
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative">
        
        {/* LEFT COLUMN: Typography & Content */}
        <div className="md:col-span-5 space-y-6 text-left z-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-900/40 block">
            Product
          </span>
          {/* Reduced font size for better visual proportion */}
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#141724] tracking-tight leading-[1.2]">
            Shopping the way <br /> you like it
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed font-medium max-w-sm">
            Lorem ipsum dolor sit amet, consectetur some adipiscing elit, sed do eiusmod temp ncinim quis nostrud.
          </p>
          
          {/* Call to Action Button */}
          <button className="flex items-center gap-4 group text-slate-800 font-bold text-sm transition-all duration-200">
            <span>Explore Now</span>
            <div className="bg-[#FF8E53] text-white p-2.5 rounded-xl shadow-md shadow-orange-500/20 group-hover:bg-[#ff7b36] group-hover:translate-x-1 transition-all duration-200">
              <ArrowRight size={16} strokeWidth={2.5} />
            </div>
          </button>
        </div>

        {/* RIGHT COLUMN: Overlapping Floating Showcase Cards Canvas */}
        <div className="md:col-span-7 flex items-center justify-center relative min-h-[400px] w-full mt-8 md:mt-0 scale-90 sm:scale-100">
          
          {/* Radial Warm Backdrop Gradient Glow behind the cards */}
          <div className="absolute w-[450px] h-[450px] bg-gradient-to-tr from-orange-100/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

          {/* MAIN CONTAINER: White Product Card */}
          <div className="bg-white rounded-[32px] p-6 w-[270px] sm:w-[320px] shadow-2xl shadow-amber-900/5 border border-white/60 relative flex flex-col items-start pt-8 pb-10">
            {/* Top Row Title & Plus Action */}
            <div className="w-full flex justify-between items-start mb-1">
              <h3 className="text-xl font-black text-[#141724] tracking-tight">Nike shoe</h3>
              <button className="bg-[#1C1F2A] text-white p-1.5 rounded-full hover:opacity-90 transition shadow-md">
                <Plus size={14} strokeWidth={3} />
              </button>
            </div>
            
            {/* Price tag & Small stars indicator */}
            <span className="text-xs font-bold text-slate-300 block mb-3">$2500</span>
            <div className="text-[8px] tracking-widest text-[#FF8E53] mb-4">★★★★★</div>
            
            {/* Main Product Image Container */}
            <div className="w-full h-32 my-2 relative flex items-center justify-center">
              <div className="absolute w-44 h-24 bg-gradient-to-r from-slate-100 to-slate-200 rounded-2xl rotate-[-15deg] blur-[2px] opacity-20 pointer-events-none" />
              <img 
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80" 
                alt="Nike Sneaker" 
                className="w-48 object-contain z-10 drop-shadow-[0_15px_20px_rgba(0,0,0,0.15)] -rotate-[20deg] hover:rotate-[-15deg] transition-transform duration-300 pointer-events-none"
              />
            </div>

            {/* Bottom mini color selection dot previews */}
            <div className="w-full flex justify-center gap-1.5 mt-4">
              <div className={`w-2 h-2 rounded-full bg-red-500 cursor-pointer border ${selectedColor === 'red' ? 'ring-2 ring-offset-2 ring-red-500' : ''}`} onClick={() => setSelectedColor('red')} />
              <div className={`w-2 h-2 rounded-full bg-blue-500 cursor-pointer border ${selectedColor === 'blue' ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`} onClick={() => setSelectedColor('blue')} />
              <div className={`w-2 h-2 rounded-full bg-amber-400 cursor-pointer border ${selectedColor === 'yellow' ? 'ring-2 ring-offset-2 ring-amber-400' : ''}`} onClick={() => setSelectedColor('yellow')} />
            </div>

            {/* FLOATING CARD 1: Left Feedback / Ratings Badge */}
            <div className="absolute -left-6 sm:-left-12 top-1/3 bg-white rounded-2xl p-3 shadow-xl shadow-amber-900/5 border border-slate-100 flex flex-col gap-1 w-28 scale-95 sm:scale-100 animate-bounce-slow">
              <span className="text-[9px] font-extrabold text-[#141724]">Best ratings</span>
              <div className="w-12 h-1 bg-slate-100 rounded-full" />
              <div className="w-8 h-1 bg-slate-100 rounded-full mb-1" />
              <div className="flex gap-0.5 text-xs">
                <span>🤬</span><span>🤨</span><span>😐</span><span>😊</span><span>😁</span>
              </div>
            </div>

            {/* FLOATING CARD 2: Right Multi-color Hue Slider Badge */}
            <div className="absolute -right-6 sm:-right-14 top-[38%] bg-white rounded-xl p-2.5 shadow-xl shadow-amber-900/5 border border-slate-100 flex flex-col gap-1 w-28 scale-95 sm:scale-100">
              <span className="text-[8px] font-bold text-slate-400">Choose color</span>
              <div className="w-full h-1.5 rounded-full bg-gradient-to-r from-red-500 via-green-400  to-blue-500 relative mt-0.5">
                <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-orange-500 rounded-full shadow-sm" />
              </div>
            </div>

            {/* FLOATING CARD 3: Bottom Right "Choose Your Size" Panel */}
            <div className="absolute -right-4 sm:-right-10 -bottom-6 bg-[#161926] rounded-2xl p-4 shadow-2xl shadow-slate-900/30 w-44 text-white space-y-3 scale-95 sm:scale-100 z-20">
              <span className="text-[10px] font-bold tracking-tight block text-slate-400">Choose Your Size</span>
              <div className="flex items-center justify-between gap-1.5">
                {[10, 12, 14].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-8 h-8 rounded-full text-[10px] font-bold transition-all duration-200 ${
                      selectedSize === size 
                        ? 'bg-white text-[#161926] scale-110 shadow-lg' 
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
      
      {/* Custom slow floating micro-animation */}
      <style>{`
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0) scale(0.95); }
          50% { transform: translateY(-6px) scale(0.95); }
        }
        @media (min-width: 640px) {
          @keyframes bounceSlow {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-6px) scale(1); }
          }
        }
        .animate-bounce-slow {
          animation: bounceSlow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default ProductHeroShowcase;