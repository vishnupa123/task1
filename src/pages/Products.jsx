import React, { useState } from 'react'

const products = [
  {
    id: 1,
    name: 'Ultramodern watch',
    price: '$400.00',
    oldPrice: '$580.00',
    badge: 'NEW',
    badgeColor: 'text-red-500',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Air Pods',
    price: '$100.00',
    oldPrice: '$680.00',
    badge: 'SALE',
    badgeColor: 'text-red-500',
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Cardiac Finger Pulse Rate Meter',
    price: '$400.00',
    oldPrice: '$580.00',
    badge: 'NEW',
    badgeColor: 'text-red-500',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Ultramodern watch',
    price: '$400.00',
    oldPrice: '$580.00',
    badge: 'SALE',
    badgeColor: 'text-red-500',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
  },
  {
    id: 5,
    name: 'Shoe',
    price: '$400.00',
    oldPrice: '$580.00',
    badge: 'NEW',
    badgeColor: 'text-red-500',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
  },
  {
    id: 6,
    name: 'Backpack',
    price: '$400.00',
    oldPrice: '$580.00',
    badge: 'NEW',
    badgeColor: 'text-red-500',
    image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=400&h=300&fit=crop',
  },
]

const Products = () => {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section className="relative bg-white py-16 px-4 sm:px-8 overflow-hidden">

      {/* Decorative background C shapes */}
      <div className="absolute top-10 left-4 text-[180px] font-extrabold text-blue-50 select-none leading-none pointer-events-none">C</div>
      <div className="absolute top-10 right-4 text-[180px] font-extrabold text-blue-50 select-none leading-none pointer-events-none">C</div>

      {/* Header */}
      <div className="text-center mb-10 relative z-10">
        <p className="text-[10px] tracking-[0.25em] uppercase text-orange-400 mb-2">
          Featured Products
        </p>
        <h2 className="text-3xl font-semibold text-gray-900">Choose as you want</h2>
      </div>

      {/* Grid */}
      <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            onMouseEnter={() => setHoveredId(product.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Image */}
            <div className="relative bg-gray-100 h-52">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {/* Badge */}
              <span className={`absolute top-3 left-3 ${product.badgeColor} text-xs font-bold`}>
                {product.badge}
              </span>
            </div>

            {/* Name + Price — below image */}
            <div className="px-4 pt-4 pb-2 text-center">
              <p className="text-gray-900 text-sm font-semibold leading-snug mb-2">
                {product.name}
              </p>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-gray-800 text-sm font-semibold">{product.price}</span>
                <span className="text-gray-400 text-sm line-through">{product.oldPrice}</span>
              </div>
            </div>

            {/* ADD TO CART — reduced width */}
            <div className="px-8 pb-4">
              <button className="w-full border border-gray-300 hover:border-gray-500 hover:bg-gray-50 text-gray-700 hover:text-gray-900 text-sm font-medium py-3 rounded-lg transition-all duration-200 text-center tracking-wide">
                ADD TO CART
              </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}

export default Products