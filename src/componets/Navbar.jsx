import React, { useState } from 'react';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    /* Outer wrapper providing the light blue background and padding */
    <div className="bg-[#F0F7FD] w-full px-4 sm:px-8 pt-6 pb-2">
      
      {/* The Floating Navbar Container */}
      <nav className="max-w-[100%] mx-auto bg-white rounded-2xl shadow-xl shadow-slate-200/50 flex items-center justify-between px-4 sm:px-8 py-3.5 border border-white/60">
        
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-2 select-none cursor-pointer">
          {/* Custom SVG wrapper to match the dark topographic-style circular logo */}
          <div className="w-9 h-9 rounded-full bg-[#1A1F36] flex items-center justify-center text-white relative overflow-hidden shadow-sm">
            <span className="font-serif text-lg font-bold lowercase tracking-tighter relative z-10">b</span>
            {/* Faux background waves to simulate the logo texture */}
            <div className="absolute inset-0 opacity-20 border-2 border-white rounded-full scale-75 translate-x-1 translate-y-1"></div>
            <div className="absolute inset-0 opacity-10 border border-white rounded-full scale-110 -translate-x-1"></div>
          </div>
          <span className="text-xl font-black text-[#1A1F36] tracking-tight">
            Besnik<span className="text-[#FF6B4A] font-black">.</span>
          </span>
        </div>

        {/* Center Side: Navigation Links (Desktop only) */}
        <div className="hidden md:flex items-center gap-8 font-bold text-slate-500 text-[11px] tracking-widest">
          <a href="/" className="hover:text-blue-600 transition duration-200">
            HOME
          </a>
          
          {/* "Products" link wrapped with the small orange speech-bubble pill */}
          <div className="relative group">
            <a href="/products" className="text-slate-800 font-extrabold">
              PRODUCTS
            </a>
            {/* Small pointed tooltip-style badge */}
            <span className="absolute -top-[15px] left-1/2 -translate-x-1/2 bg-[#FF6B4A] text-[8px] text-white px-1.5 py-0.5 rounded-md uppercase font-black tracking-normal shadow-sm">
              New
              {/* Little down arrow for the speech bubble effect */}
              <span className="absolute bottom-[-2px] left-1/2 -translate-x-1/2 w-1 h-1 bg-[#FF6B4A] rotate-45"></span>
            </span>
          </div>
          
          <a href="#about" className="hover:text-blue-600 transition duration-200">
            ABOUT
          </a>
          <a href="#support" className="hover:text-blue-600 transition duration-200">
            SUPPORT
          </a>
        </div>

        {/* Right Side: Action Icons */}
        <div className="flex items-center gap-3 sm:gap-6">
          {/* Search Button */}
          <button className="text-slate-700 hover:text-blue-600 transition-colors duration-200 p-1">
            <Search size={18} strokeWidth={2.5} />
          </button>
          
          {/* Cyan/Blue Circular Cart Button */}
          <button className="relative bg-[#2296F3] text-white p-2.5 rounded-full hover:bg-blue-600 hover:scale-105 transition-all duration-200 shadow-md shadow-blue-200 flex items-center justify-center">
            <ShoppingCart size={15} strokeWidth={2.5} fill="currentColor" className="fill-transparent" />
          </button>

          {/* Hamburger Menu Toggle (Mobile only) */}
          <button 
            onClick={() => setIsOpen(true)}
            className="md:hidden text-slate-700 hover:text-blue-600 transition-colors duration-200 p-1"
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={2.5} />
          </button>
        </div>

      </nav>

      {/* MOBILE DRAWER SIDE MENU */}
      <div 
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop Overlay */}
        <div 
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
        
        {/* Sliding Drawer Body */}
        <div 
          className={`absolute top-0 right-0 h-full w-[280px] bg-white shadow-2xl flex flex-col p-6 transition-transform duration-300 ease-out transform ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-100">
            {/* Logo */}
            <div className="flex items-center gap-2 select-none">
              <div className="w-8 h-8 rounded-full bg-[#1A1F36] flex items-center justify-center text-white relative overflow-hidden">
                <span className="font-serif text-sm font-bold lowercase relative z-10">b</span>
              </div>
              <span className="text-lg font-black text-[#1A1F36] tracking-tight">
                Besnik<span className="text-[#FF6B4A] font-black">.</span>
              </span>
            </div>
            {/* Close Button */}
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-500 hover:text-slate-800 p-1 rounded-full hover:bg-slate-100 transition duration-200"
              aria-label="Close menu"
            >
              <X size={20} strokeWidth={2.5} />
            </button>
          </div>

          {/* Navigation links stack */}
          <div className="flex flex-col gap-6 pt-8 font-bold text-slate-600 text-sm tracking-wider">
            <a 
              href="/" 
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition duration-200 py-1.5 border-b border-slate-50"
            >
              HOME
            </a>
            
            <div className="relative w-fit py-1.5 border-b border-slate-50 w-full flex items-center justify-between">
              <a 
                href="/products" 
                onClick={() => setIsOpen(false)}
                className="text-slate-800 font-extrabold"
              >
                PRODUCTS
              </a>
              <span className="bg-[#FF6B4A] text-[8px] text-white px-2 py-0.5 rounded-md uppercase font-black tracking-normal shadow-sm">
                New
              </span>
            </div>
            
            <a 
              href="#about" 
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition duration-200 py-1.5 border-b border-slate-50"
            >
              ABOUT
            </a>
            <a 
              href="#support" 
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition duration-200 py-1.5 border-b border-slate-50"
            >
              SUPPORT
            </a>
          </div>

          {/* Drawer Footer decoration */}
          <div className="mt-auto pt-6 text-center text-[10px] text-slate-400 font-medium">
            &copy; 2026 Besnik. All rights reserved.
          </div>
        </div>
      </div>

    </div>
  );
};

export default Navbar;