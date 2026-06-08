import React from 'react'

const Footer = () => {
  const productLinks = ['New', 'Upcoming', 'Man collection', 'On sale', 'Live Demo']
  const resourceLinks = ['Instagram post', 'Blog', 'Live demo']
  const contactLinks = ['Live Chat', 'Mail us']

  return (
    <footer className="bg-[#111111] text-gray-400 py-16 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">

        {/* Col 1: Brand */}
        <div className="flex flex-col gap-5">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#222] border border-gray-600 flex items-center justify-center">
              <span className="text-white text-xs font-extrabold">b</span>
            </div>
            <span className="text-white font-extrabold text-xl tracking-tight">
              Besnik<span className="text-red-500">.</span>
            </span>
          </div>

          {/* Tagline */}
          <p className="text-gray-500 text-sm leading-relaxed">
            We help customer to find best produt near them, not time spent searchig for best one.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a href="#" className="w-8 h-8 rounded-full bg-[#1e1e1e] border border-gray-700 hover:border-gray-500 flex items-center justify-center transition-colors duration-200">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-[#1e1e1e] border border-gray-700 hover:border-gray-500 flex items-center justify-center transition-colors duration-200">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-[#1e1e1e] border border-gray-700 hover:border-gray-500 flex items-center justify-center transition-colors duration-200">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Col 2: Product */}
        <div className="flex flex-col gap-3">
          <h4 className="text-gray-400 text-sm font-medium mb-2">Product</h4>
          {productLinks.map((link) => (
            <a key={link} href="#" className="text-gray-500 text-sm hover:text-white transition-colors duration-200">
              {link}
            </a>
          ))}
        </div>

        {/* Col 3: Resources */}
        <div className="flex flex-col gap-3">
          <h4 className="text-gray-400 text-sm font-medium mb-2">Resources</h4>
          {resourceLinks.map((link) => (
            <a key={link} href="#" className="text-gray-500 text-sm hover:text-white transition-colors duration-200">
              {link}
            </a>
          ))}
        </div>

        {/* Col 4: Contact Us */}
        <div className="flex flex-col gap-3">
          <h4 className="text-gray-400 text-sm font-medium mb-2">Contact Us</h4>
          {contactLinks.map((link) => (
            <a key={link} href="#" className="text-gray-500 text-sm hover:text-white transition-colors duration-200">
              {link}
            </a>
          ))}
        </div>

      </div>
    </footer>
  )
}

export default Footer