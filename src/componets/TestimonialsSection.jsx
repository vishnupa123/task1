import React from 'react'

const TestimonialsSection = () => {
  const testimonials = [
    { id: 1, name: 'Carla Smith', text: 'Lorem ipsum dolor sit amet, consectetur ncinim quis nostrud.', position: 'top' },
    { id: 2, name: 'Carla Smith', text: 'Lorem ipsum dolor sit amet, consectetur ncinim quis nostrud.', position: 'bottom' },
  ]

  return (
    <section className="flex items-center justify-center py-16 px-8 bg-white">
      <div className="flex flex-col-reverse md:flex-row items-center gap-16 md:gap-32 max-w-5xl w-full">

        {/* LEFT: Testimonial Cards */}
        <div className="relative flex-1 w-full h-72">

          {/* Blue wavy background shape */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 400 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M20 40 Q60 0 120 20 L380 20 Q400 20 400 40 L400 240 Q400 260 380 260 L40 260 Q0 260 10 220 Q-10 140 20 40Z"
              fill="#DBEAFE"
              opacity="0.6"
            />
            <path
              d="M300 0 Q380 0 400 60 L400 20 Q380 0 340 0Z"
              fill="#BFDBFE"
              opacity="0.8"
            />
            <path
              d="M0 200 Q10 260 60 270 L20 280 Q-10 270 0 230Z"
              fill="#BFDBFE"
              opacity="0.8"
            />
          </svg>

          {/* Top Card */}
          <div className="absolute top-6 left-[10%] z-10 w-[88%] bg-white rounded-xl shadow-md p-3 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center overflow-hidden">
              <svg width="28" height="28" viewBox="0 0 34 34" fill="none">
                <circle cx="17" cy="13" r="7" fill="white" fillOpacity="0.7" />
                <ellipse cx="17" cy="29" rx="12" ry="7" fill="white" fillOpacity="0.5" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-900 text-sm mb-1">{testimonials[0].name}</p>
              <p className="text-gray-400 text-xs leading-relaxed">{testimonials[0].text}</p>
            </div>
            <span className="text-blue-200 text-2xl font-serif leading-none absolute top-3 right-4">"</span>
          </div>

          {/* Bottom Card */}
          <div className="absolute top-[140px] left-[4%] z-10 w-[88%] bg-white rounded-xl shadow-sm py-3 px-4 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
            <div className="flex-1">
              <p className="font-bold text-gray-900 text-sm mb-1">{testimonials[1].name}</p>
              <p className="text-gray-400 text-xs leading-relaxed">{testimonials[1].text}</p>
            </div>
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-orange-200 to-orange-400 flex items-center justify-center overflow-hidden">
              <svg width="28" height="28" viewBox="0 0 34 34" fill="none">
                <circle cx="17" cy="13" r="7" fill="white" fillOpacity="0.7" />
                <ellipse cx="17" cy="29" rx="12" ry="7" fill="white" fillOpacity="0.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* RIGHT: Content */}
        <div className="flex-1 min-w-[200px] text-center md:text-left flex flex-col items-center md:items-start">
          <p className="text-xs font-semibold tracking-widest text-blue-300 uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-3xl font-bold text-gray-900 leading-tight mb-5">
            We are loyal with<br />our customer
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-xs">
            Lorem ipsum dolor sit amet, consectetur some adipiscing elit, sed do eiusmod
            temp incinim veniam quis nostrud.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-7 py-2 rounded-md shadow-lg shadow-blue-200 hover:-translate-y-0.5 transition-all duration-200">
            Explore Now
          </button>
        </div>

      </div>
    </section>
  )
}

export default TestimonialsSection