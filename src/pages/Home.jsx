import React from 'react'
import Navbar from '../componets/Navbar'
import Hero from '../componets/Hero'
import Urlife from '../componets/Urlife'
import Options from '../componets/Options'
import StoreDashboard from '../componets/StoreDashboard'
import ProductHeroShowcase from '../componets/ProductHeroShowcase'
import TestimonialsSection from '../componets/TestimonialsSection'
import Subscribe from '../componets/Subscribe'

const Home = () => {
  return (
    <div>
    
      <Hero/>
      <Urlife/>
      <Options/>

      <StoreDashboard/>
      <ProductHeroShowcase/>
      <TestimonialsSection/>
      <Subscribe/>
      
      <br />

    </div>
  )
}

export default Home
