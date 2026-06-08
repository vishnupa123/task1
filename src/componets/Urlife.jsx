import React from 'react';

const Urlife = () => {
  return (
    <section className="bg-white w-full py-10 sm:py-24  select-none">
      <div className="max-w-4xl mx-auto text-center ">
        
        {/* Small upper subtitle with wide letter spacing */}
        <p className="text-[#A3AED0] text-[8px] sm:text-xs font-bold tracking-[0.25em] uppercase">
          BEST SETVICE
        </p>
        
        {/* Main bold headline split across two balanced lines */}
        <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold  text-[#1A1F36] leading-[1.25] tracking-tight max-w-2xl mx-auto">
          Here to make your life <br className="hidden sm:inline" /> more easier
        </h2>
        
      </div>
    </section>
  );
};

export default Urlife;