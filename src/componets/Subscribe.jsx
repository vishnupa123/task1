import React, { useState } from 'react'

const Subscribe = () => {
  const [email, setEmail] = useState('')

  return (
    <section className="w-full ">
      <div className="relative flex flex-col md:flex-row items-center gap-8 bg-[#f5e94e] px-6 py-8 sm:px-16 sm:py-12 w-full max-w-[90%] md:max-w-[70%] mx-auto overflow-hidden rounded-2xl">

        {/* Decorative dots */}
        <div className="absolute bottom-[-20px] left-8 w-16 h-16 rounded-full bg-yellow-600 opacity-15" />
        <div className="absolute top-5 left-44 w-9 h-9 rounded-full bg-yellow-600 opacity-15" />

        {/* LEFT: Text + Input */}
        <div className="flex-1 z-10 w-full flex flex-col items-center md:items-start text-center md:text-left mb-6 md:mb-0">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-yellow-700 mb-3">
            Newsletter
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-7">
            Subscribe our<br />newsletter
          </h2>
          <div className="flex items-center bg-white rounded-xl px-4 py-1.5 max-w-xs shadow-md gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter You Mail ..."
              className="flex-1 text-sm text-gray-700 placeholder-gray-300 outline-none bg-transparent"
            />
            <button className="bg-[#f5e94e] hover:bg-yellow-300 rounded-lg w-9 h-9 flex items-center justify-center flex-shrink-0 transition-colors duration-200">
              <svg className="w-4 h-4 text-gray-800" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>

        {/* RIGHT: Chat Mockup */}
        <div className="flex-shrink-0 w-56 bg-white rounded-2xl shadow-xl p-4 z-10">
          <div className="flex flex-col gap-2.5 mb-3">
            <div className="self-end bg-[#f5e94e] text-gray-900 text-[11px] leading-relaxed px-3 py-2 rounded-2xl rounded-br-sm max-w-[75%]">
              Hey there 👋
            </div>
            <div className="self-start bg-gray-900 text-white text-[11px] leading-relaxed px-3 py-2 rounded-2xl rounded-bl-sm max-w-[85%]">
              Hey, Thanks for dropping. If you have any question, I'm here to help 😊
            </div>
          </div>
          <div className="flex justify-end mb-2 text-base">😊</div>
          <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 gap-2">
            <span className="flex-1 text-[11px] text-gray-300">Write message ...</span>
            <svg className="w-3.5 h-3.5 text-gray-300" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Subscribe