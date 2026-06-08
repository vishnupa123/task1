import React, { useState } from 'react';
import { Search, ShoppingBag, Share2, FileText, Package, Layers } from 'lucide-react';

const StoreDashboard = () => {
  const [activeTab, setActiveTab] = useState('Our Store');

  const menuItems = [
    { id: 'Our Store', label: 'Our Store', icon: ShoppingBag },
    { id: 'Social Media', label: 'Social Media', icon: Share2 },
    { id: 'Blog', label: 'Blog', icon: FileText },
    { id: 'Warehouse', label: 'Warehouse', icon: Package },
    { id: 'Others', label: 'Others', icon: Layers },
  ];

  return (
    // Increased vertical padding: 53px + 2px = 55px (top), 101px + 2px = 103px (bottom)
    <section className="bg-white w-full py-[55px] pb-[103px] px-6 sm:px-12 lg:px-20 select-none">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 items-start">

        {/* LEFT COLUMN: Dummy Tab Navigation Menu */}
        <div className="flex flex-row md:flex-col space-x-2 md:space-x-0 md:space-y-3 overflow-x-auto md:overflow-x-visible pb-3 md:pb-0 border-b md:border-b-0 md:border-r border-slate-100 pr-2 md:col-span-1 max-w-full md:max-w-[180px] w-full mx-auto md:mx-0 scrollbar-none">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="relative flex items-center gap-2.5 w-auto md:w-full py-2 px-3 sm:px-2.5 rounded-lg transition-all duration-200 group text-left flex-shrink-0"
              >
                {/* Active Soft Background Shadow Box */}
                <div className={`absolute inset-0 bg-white rounded-lg shadow-md shadow-slate-200/50 border border-slate-100/30 transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`} />

                {/* Icon Wrapper */}
                <div className={`relative z-10 p-1.5 rounded-md transition-colors duration-200 ${isActive ? 'text-slate-800 bg-slate-50' : 'text-slate-400'}`}>
                  <IconComponent size={14} strokeWidth={2.5} />
                </div>

                {/* Menu Label Text */}
                <span className={`relative z-10 text-[10px] font-bold tracking-tight leading-none transition-colors duration-200 ${isActive ? 'text-slate-800' : 'text-slate-400 group-hover:text-slate-600'}`}>
                  {item.label}
                </span>

                {/* Active Indicator Line */}
                {isActive && (
                  <>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[2.5px] h-5 bg-slate-800 rounded-l-full hidden md:block" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2.5px] bg-slate-800 rounded-t-full md:hidden" />
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Light Blue Workspace Canvas Card */}
        <div className="bg-[#EDF5FA] rounded-[10px] p-5 sm:p-6 md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4 items-start shadow-inner shadow-slate-100/60">

          {/* Main Workspace Left Grid Segment (Spans 2 columns) */}
          <div className="sm:col-span-2 space-y-4 w-full">

            {/* Search Input Utility Bar */}
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search your product.."
                disabled
                className="w-full bg-white text-[11px] text-slate-700 placeholder-slate-400 font-medium pl-4 pr-10 py-2.5 rounded-xl border border-white focus:outline-none shadow-sm cursor-not-allowed"
              />
              <Search size={13} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>

            {/* Product Marketing Showcase Container Box */}
            <div className="bg-white rounded-[20px] p-4 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">

              {/* Nested Inner Orange Metrics Badge Graphic */}
              <div className="bg-[#FF6B4A] rounded-xl p-3.5 text-white sm:col-span-5 h-full flex flex-col justify-between min-h-[130px] shadow-md shadow-orange-500/10">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold opacity-90 block leading-tight">Customer<br />Ratings</span>
                  <div className="text-[9px] tracking-widest text-amber-300">★★★★★</div>
                </div>

                {/* Miniature Embedded Bar Graph Element */}
                <div className="bg-white text-slate-800 rounded-lg p-2 space-y-1.5 shadow-sm scale-95 origin-bottom-left">
                  <div className="flex justify-between items-center text-[6.5px] font-extrabold text-slate-400 uppercase tracking-tight">
                    <span>12m review</span>
                    <span className="opacity-60">Day</span>
                  </div>
                  <div className="flex items-end gap-1 pt-1 h-7 justify-between px-0.5">
                    {[35, 65, 40, 85, 25, 55, 90, 45, 70, 30, 60].map((height, index) => (
                      <div
                        key={index}
                        style={{ height: `${height}%` }}
                        className={`w-[2.5px] rounded-full ${index === 3 || index === 6 ? 'bg-[#FF6B4A]' : 'bg-slate-200'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Call-to-Action Info block */}
              <div className="sm:col-span-7 pl-1 space-y-2.5">
                <h4 className="text-sm font-black text-[#1A1F36] leading-snug">
                  Why Our Products <br />Make You Happy
                </h4>
                <p className="text-slate-400 text-[10.5px] leading-relaxed font-medium">
                  Lorem ipsum dolor sit amet consect some adipiscing
                </p>
                <button className="bg-[#FFF0EC] text-[#FF6B4A] text-[9.5px] font-bold px-3.5 py-1.5 rounded-lg hover:bg-orange-100 transition duration-200">
                  Explore Now
                </button>
              </div>

            </div>
          </div>

          {/* Right Workspace Sidebar Column Grid Segment */}
          <div className="sm:col-span-1 space-y-4 w-full">

            {/* User Activity / Customer Count Module */}
            <div className="bg-white rounded-xl p-3.5 text-center shadow-sm flex flex-col items-center justify-center min-h-[110px]">
              <div className="w-6 h-6 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center text-[10px] shadow-sm mb-1 text-slate-400">
                👤
              </div>
              <span className="text-sm font-black text-[#1A1F36] tracking-tight">31950</span>
              <span className="text-[9.5px] text-slate-400 font-bold tracking-tight">Customers</span>

              {/* Micro Avatar Overlap Strip */}
              <div className="flex items-center -space-x-1 mt-1.5 scale-95">
                {['🧑‍💻', '👩‍💼', '👨‍🎨', '🏃'].map((avatar, i) => (
                  <div key={i} className="w-4.5 h-4.5 rounded-full border border-white bg-slate-100 flex items-center justify-center text-[8px] shadow-sm">
                    {avatar}
                  </div>
                ))}
                <div className="w-4.5 h-4.5 rounded-full border border-white bg-slate-200 flex items-center justify-center text-[7px] font-black text-slate-500 shadow-sm">
                  +
                </div>
              </div>
            </div>

            {/* Embedded Financial Premium Digital Card Asset */}
            <div className="bg-[#41A5EE] rounded-xl p-3.5 text-white shadow-lg shadow-blue-400/15 flex flex-col justify-between min-h-[100px] relative overflow-hidden group">
              <div className="flex justify-between items-start">
                <div className="flex -space-x-1 opacity-80">
                  <div className="w-3 h-3 rounded-full bg-white/40"></div>
                  <div className="w-3 h-3 rounded-full bg-white/20"></div>
                </div>
                <span className="text-[9px] italic font-black tracking-wider opacity-60">VISA</span>
              </div>

              <div className="space-y-0.5 z-10">
                <span className="text-xs font-black tracking-tight block">$40,000</span>
                <span className="text-[8px] font-medium tracking-widest opacity-75 block">•••• •••• •••• 2344</span>
              </div>

              <div className="absolute -bottom-6 -right-6 w-14 h-14 bg-white/10 rounded-full blur-md"></div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default StoreDashboard;