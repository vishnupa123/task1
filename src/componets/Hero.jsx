import React from 'react';
import { Play, Plus } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-[#F0F7FD] min-h-[70vh] px-6 sm:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 overflow-hidden pt-2 pb-14">
      
      {/* LEFT COLUMN: Text Content & CTA Buttons */}
      <div className="max-w-md z-10 space-y-4 text-left lg:pl-6">
        <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black text-[#1A1F36] leading-[1.15] tracking-tight">
          Experts <br /> 
          with mega <br /> 
          vision<span className="text-[#FF6B4A]">.</span>
        </h1>
        
        <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-xs font-medium">
          Best agency is dolor sit amet, consectetur some adipiscing elit, 
          sed do eiusmod temp incinim veniam quis nostrud.
        </p>
        
        <div className="pt-1">
          <button className="bg-[#2296F3] text-white font-bold px-6 py-3 rounded-lg hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all duration-200 text-xs tracking-wide shadow-md shadow-blue-200/50">
            Explore Now
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN: Increased to lg:-translate-x-[60px] to move it significantly left */}
      <div className="relative w-full h-[340px] sm:h-[420px] flex items-center justify-center lg:justify-end lg:pr-16 mt-6 lg:mt-0 select-none scale-90 sm:scale-100 lg:-translate-x-[60px]">
        
        {/* BASE LAYER: Main White Dashboard Grid Card */}
        <div className="relative w-[290px] sm:w-[380px] h-[200px] sm:h-[260px] bg-white rounded-[24px] shadow-xl shadow-slate-200/50 p-4 sm:p-6 grid grid-cols-3 gap-y-3 sm:gap-y-4 gap-x-2 sm:gap-x-3 items-center border border-white/80">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex flex-col items-center justify-center space-y-1.5 opacity-20">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-slate-300 rounded-full"></div>
              <div className="w-8 h-1 sm:w-10 sm:h-1.5 bg-slate-300 rounded-full"></div>
            </div>
          ))}
        </div>

        {/* FLOATING CARD 1: 100% Original Product Badge */}
        <div className="absolute top-2 left-2 sm:left-12 lg:left-8 bg-[#1A1F36] text-white w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center text-center p-2 sm:p-3 -rotate-[12deg] shadow-xl z-30 transition-transform hover:scale-105 duration-300">
          <span className="text-[8px] sm:text-[9px] text-amber-400 font-extrabold uppercase tracking-widest mb-0.5">100%</span>
          <span className="text-[10px] sm:text-[11px] font-black leading-tight tracking-tight">Original Product</span>
        </div>

        {/* FLOATING CARD 2: Blue Sneaker Display Card */}
        <div className="absolute top-8 right-0 sm:right-6 lg:right-2 bg-[#41A5EE] w-[180px] sm:w-[230px] h-[110px] sm:h-[135px] rounded-[18px] p-2 sm:p-3 shadow-xl shadow-blue-300/40 rotate-[6deg] z-10 flex flex-col justify-between overflow-visible">
          <div className="space-y-1.5 mt-1 pl-12 sm:pl-16">
            <div className="w-10 sm:w-12 h-1 bg-white/40 rounded-full ml-auto"></div>
            <div className="w-6 sm:w-8 h-1 bg-white/30 rounded-full ml-auto"></div>
          </div>
          <div className="w-8 sm:w-10 h-1 bg-yellow-300/50 rounded-full mb-0.5 pl-12 sm:pl-16 ml-auto"></div>
          
          <img 
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" 
            alt="Sneaker" 
            className="absolute -left-7 sm:-left-9 -top-5 sm:-top-6 w-28 sm:w-40 object-contain drop-shadow-[0_15px_10px_rgba(0,0,0,0.3)] -rotate-[20deg] scale-110 pointer-events-none" 
          />
        </div>

        {/* FLOATING CARD 3: Yellow Sunglasses Status Row */}
        <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-16 lg:right-10 bg-[#FFD700] w-[160px] sm:w-[200px] h-[55px] sm:h-[70px] rounded-xl p-2 sm:p-3 shadow-lg shadow-yellow-600/15 z-20 flex items-center justify-between">
          <div className="bg-white w-7 h-7 sm:w-9 sm:h-9 rounded-full text-slate-800 flex items-center justify-center text-sm sm:text-base shadow-sm">
            🕶️
          </div>
          <div className="flex-1 ml-2 space-y-1 sm:space-y-1.5">
            <div className="w-10 sm:w-14 h-1 sm:h-1.5 bg-slate-900/40 rounded-full"></div>
            <div className="w-6 sm:w-8 h-1 bg-slate-900/20 rounded-full"></div>
          </div>
          <button className="bg-slate-900 text-white p-0.5 rounded-full absolute -right-2 top-1/2 -translate-y-1/2 shadow-md">
            <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3" strokeWidth={3} />
          </button>
        </div>

        {/* FLOATING ACTION 4: Orange Circular Play Button */}
        <button className="absolute bottom-10 sm:bottom-16 left-20 sm:left-28 bg-[#FF6B4A] text-white p-2.5 sm:p-3 rounded-full shadow-lg shadow-orange-300 hover:scale-110 transition z-30 flex items-center justify-center">
          <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 ml-0.5" fill="currentColor" />
        </button>

        {/* FLOATING ORNAMENTAL ELEMENTS */}
        <div className="absolute top-16 right-28 sm:right-36 bg-orange-50 text-orange-500 w-6 h-6 sm:w-7 sm:h-7 rounded-full shadow-md flex items-center justify-center text-[10px] sm:text-xs z-20 border border-orange-100">
          🛍️
        </div>
        <div className="absolute bottom-20 sm:bottom-24 left-4 sm:left-8 bg-white w-7 h-7 sm:w-8 sm:h-8 rounded-full shadow-md z-20 border border-slate-100 flex items-center justify-center text-[10px] sm:text-xs">
          🏆
        </div>
      </div>

      {/* SCREEN EDGE CONTROL LAYER: Floating Profile Badge */}
      <div className="absolute right-0 top-1/3 bg-white py-2.5 px-1 rounded-l-xl shadow-lg border border-r-0 border-slate-200 flex flex-col gap-2 items-center z-40">
        <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 text-[10px] border border-slate-200 cursor-pointer">
          👤
        </div>
        <div className="w-4 h-[1.5px] bg-slate-300 rounded-full"></div>
      </div>
      
    </section>
  );
};

export default Hero;