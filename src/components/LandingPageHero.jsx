import React from 'react'
import { Link } from 'react-router-dom';

const LandingPageHero = () => {
  return (
    <>
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20">
      {/* Main Heading Container */}
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight">
          <span className="block text-white"><span className='text-[#320bbd]'>Build</span> Bold.</span>
          <span className="block text-[#fffdfd]">Grow Fearlessly.</span>
        </h1>
      </div>

      {/* Subtext */}
      <p className="max-w-2xl mx-auto text-gray-900 text-lg md:text-xl leading-relaxed mb-12">
        We turn ambitious ideas into extraordinary digital experiences — 
        combining cutting-edge technology with thoughtful strategy so your 
        business doesn't just keep up, it leads.
      </p>

      {/* CTA Buttons */}
      <div className="sm:flex-row items-center justify-center gap-4 mb-24 w-full">        
        <Link to='/Forms'>
          <button className="w-full sm:w-auto border border-slate-700 hover:bg-slate-800 text-white font-semibold py-4 px-8 rounded-lg transition-all">
            Get Started
          </button>
        </Link>
      </div>

      {/* Divider */}
      <div className="w-full max-w-5xl border-t border-slate-800/60 mb-12"></div>
        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8 w-full max-w-4xl">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-[#1f2b6c] mb-1">10K+</span>
            <span className="text-slate-500 text-sm font-medium tracking-wide">Happy Clients</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-[#1f2b6c] mb-1">98%</span>
            <span className="text-slate-500 text-sm font-medium tracking-wide">Satisfaction Rate</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-[#1f2b6c] mb-1">50+</span>
            <span className="text-slate-500 text-sm font-medium tracking-wide">Countries Reached</span>
          </div>
      </div>
    </section>
    </>
  )
}

export default LandingPageHero;