import React from 'react';

const Options = () => {
  return (
    <section className="bg-white w-full py-12 pb-24 px-6 sm:px-12 lg:px-20 select-none">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 text-center">
        
        {/* OPTION 1: Quick Response */}
        <div className="flex flex-col items-center space-y-6">
          {/* Card 1 Mini Graphic */}
          <div className="relative w-40 h-32 flex items-center justify-center">
            {/* White chat box container layer */}
            <div className="w-32 h-20 bg-white rounded-xl shadow-xl shadow-slate-100 border border-slate-50 p-2 flex flex-col justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[10px]">🧑‍💼</div>
                <div className="w-14 h-1.5 bg-slate-100 rounded-full"></div>
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="bg-sky-50 text-[8px] font-bold text-sky-500 px-2 py-1 rounded-md scale-90 -ml-1">
                  How Can I..
                </div>
                <div className="w-5 h-5 bg-[#2296F3] rounded-full shadow-md shadow-blue-200"></div>
              </div>
            </div>
          </div>
          
          {/* Text content */}
          <div className="space-y-2.5 max-w-xs">
            <h3 className="text-lg font-black text-[#1A1F36]">Quick Response</h3>
            {/* Reduced from text-xs sm:text-sm to text-[11px] sm:text-xs */}
            <p className="text-slate-400 text-[11px] sm:text-xs leading-relaxed font-medium">
              The Final tech sit amet, consectetur some adipiscing elit, sed do eiusmod.
            </p>
          </div>
        </div>

        {/* OPTION 2: Best Value */}
        <div className="flex flex-col items-center space-y-6">
          {/* Card 2 Mini Graphic */}
          <div className="relative w-40 h-32 flex items-center justify-center">
            {/* Large pink/peach circle discount layout */}
            <div className="w-20 h-20 bg-orange-50 rounded-full flex flex-col items-center justify-center text-center p-2 rotate-[-8deg] shadow-lg shadow-orange-100 relative">
              <span className="text-[8px] text-orange-500 font-extrabold uppercase tracking-wider">Get</span>
              <span className="text-[10px] font-black text-orange-600 leading-tight">50% Discount</span>
              
              {/* Floating tiny dollar coin badge attached below */}
              <div className="absolute -bottom-1 -right-1 bg-orange-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold shadow-md rotate-[8deg]">
                $
              </div>
            </div>
            {/* Small floating white trophy icon bubble */}
            <div className="absolute top-6 left-6 bg-white w-6 h-6 rounded-full shadow-md border border-slate-50 flex items-center justify-center text-[10px]">
              🏆
            </div>
          </div>
          
          {/* Text content */}
          <div className="space-y-2.5 max-w-xs">
            <h3 className="text-lg font-black text-[#1A1F36]">Best Value</h3>
            {/* Reduced from text-xs sm:text-sm to text-[11px] sm:text-xs */}
            <p className="text-slate-400 text-[11px] sm:text-xs leading-relaxed font-medium">
              Lorem ipsum dolor sit amet, consectetur some adipiscing elit, sed do eiusmod.
            </p>
          </div>
        </div>

        {/* OPTION 3: Cahs-Back */}
        <div className="flex flex-col items-center space-y-6">
          {/* Card 3 Mini Graphic */}
          <div className="relative w-40 h-32 flex items-center justify-center">
            {/* Main soft yellow product square background */}
            <div className="w-24 h-[68px] bg-amber-50/70 rounded-xl relative flex items-center justify-center">
              {/* Inner floating target shopping bag circle */}
              <div className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-xs border border-amber-100/40">
                🛍️
              </div>
              
              {/* Top-Left overlapping dark cash/hand icon widget */}
              <div className="absolute -top-3 -left-3 bg-[#1A1F36] text-white p-1.5 rounded-lg shadow-md flex items-center justify-center text-[10px] w-7 h-7">
                🪙
              </div>
              
              {/* Faint side background bubbles accent */}
              <div className="absolute -right-4 bottom-2 flex flex-col gap-1 opacity-60 scale-75">
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-orange-400 rounded-full translate-x-1"></div>
              </div>
            </div>
          </div>
          
          {/* Text content */}
          <div className="space-y-2.5 max-w-xs">
            <h3 className="text-lg font-black text-[#1A1F36]">Cash-Back</h3>
            {/* Reduced from text-xs sm:text-sm to text-[11px] sm:text-xs */}
            <p className="text-slate-400 text-[11px] sm:text-xs leading-relaxed font-medium">
              Busam ipsum dolor sit amet, consectetur some adipiscing elit, sed do eiusmod.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Options;