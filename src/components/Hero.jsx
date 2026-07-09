import React, { useState, useEffect } from 'react';
import { heroData } from '../data';

function Hero() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopIndex, setLoopIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  
  const words = ['Faster', 'Smarter', 'Better', 'Scalable'];
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseTime = 1500;

  // Typewriter effect
  useEffect(() => {
    const currentWord = words[loopIndex % words.length];
    
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setLoopIndex(loopIndex + 1);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopIndex, words]);

  // Fade in animation on load
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        {/* Floating dots */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-purple-500 rounded-full animate-bounce delay-100"></div>
        <div className="absolute bottom-40 left-20 w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
        <div className="absolute bottom-20 right-10 w-3 h-3 bg-blue-500 rounded-full animate-bounce delay-300"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            
            {/* Badge with shine effect */}
            <div className="relative inline-block mb-6">
              <span className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg animate-pulse">
                {heroData.badge}
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shine"></span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {heroData.title}{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                {heroData.highlight}
              </span>
            </h1>
            
            {/* Animated Typewriter Subheadline */}
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 dark:text-gray-300 mb-6">
              Build{' '}
              <span className="text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 pr-2 animate-blink">
                {text}
              </span>
            </div>
            
            {/* Description */}
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              {heroData.description}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#pricing"
                className="group relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl overflow-hidden"
              >
                <span className="relative z-10">{heroData.ctaPrimary}</span>
                <span className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
              
              <a
                href="#features"
                className="group bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-8 py-4 rounded-lg font-semibold border-2 border-gray-300 dark:border-gray-600 transition-all duration-300 transform hover:scale-105 hover:border-blue-600 dark:hover:border-blue-400 shadow-lg hover:shadow-2xl flex items-center gap-2"
              >
                <span>{heroData.ctaSecondary}</span>
                <span className="group-hover:translate-x-1 transition-transform">▶</span>
              </a>
            </div>

            {/* Stats with animated counters */}
            <div className="flex flex-wrap gap-8">
              {heroData.stats.map((stat, index) => (
                <div key={index} className={`transition-all duration-700 delay-${index * 200} transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <div className="text-4xl font-bold text-gray-900 dark:text-white">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - BIGGER & BETTER Product Preview */}
          <div className={`relative transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            
            {/* Main Card with 3D hover effect - BIGGER SIZE */}
            <div className="group perspective-1000">
              <div className="bg-gray-900 dark:bg-black rounded-2xl shadow-2xl p-8 transform transition-all duration-700 group-hover:rotate-y-12 group-hover:scale-105 border border-gray-700/50">
                
                {/* Card Header - Dark Theme */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-gray-300">Live Dashboard</span>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-400 transition"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-400 transition"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-400 transition"></div>
                  </div>
                </div>

                {/* Gradient Chart Area - Dark with Neon Glow */}
                <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-xl p-8 border border-gray-700/50 shadow-inner">
                  
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-white font-bold text-lg">Analytics Dashboard</h3>
                      <p className="text-gray-400 text-sm">Real-time metrics</p>
                    </div>
                    <div className="flex space-x-2">
                      <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/30">Live</span>
                    </div>
                  </div>

                  {/* Animated Chart Bars - Bigger */}
                  <div className="space-y-5 mb-8">
                    <div className="flex items-center space-x-4">
                      <span className="text-xs text-gray-400 w-20">Revenue</span>
                      <div className="flex-1 h-10 bg-gray-700/50 rounded-lg overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg animate-glow" style={{ width: '75%', animationDelay: '0s' }}></div>
                      </div>
                      <span className="text-sm font-bold text-white">$12.4K</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <span className="text-xs text-gray-400 w-20">Users</span>
                      <div className="flex-1 h-10 bg-gray-700/50 rounded-lg overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg animate-glow" style={{ width: '60%', animationDelay: '0.3s' }}></div>
                      </div>
                      <span className="text-sm font-bold text-white">8,432</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <span className="text-xs text-gray-400 w-20">Growth</span>
                      <div className="flex-1 h-10 bg-gray-700/50 rounded-lg overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg animate-glow" style={{ width: '90%', animationDelay: '0.6s' }}></div>
                      </div>
                      <span className="text-sm font-bold text-white">+24%</span>
                    </div>
                  </div>

                  {/* Stats Grid - Glass Effect */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center hover:bg-white/10 transition-all duration-300 transform hover:scale-105 border border-white/10">
                      <div className="text-2xl font-bold text-white">99.9%</div>
                      <div className="text-xs text-gray-400">Uptime</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center hover:bg-white/10 transition-all duration-300 transform hover:scale-105 border border-white/10">
                      <div className="text-2xl font-bold text-white">2.4s</div>
                      <div className="text-xs text-gray-400">Load Time</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center hover:bg-white/10 transition-all duration-300 transform hover:scale-105 border border-white/10">
                      <div className="text-2xl font-bold text-white">4.9★</div>
                      <div className="text-xs text-gray-400">Rating</div>
                    </div>
                  </div>

                  {/* Bottom Indicator */}
                  <div className="mt-6 flex items-center justify-between border-t border-gray-700/50 pt-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-xs text-gray-500">System Online</span>
                    </div>
                    <span className="text-xs text-gray-600">v3.2.1</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badges - Enhanced */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full text-sm font-semibold animate-bounce shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 border border-white/20">
             Live Demo
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full text-sm font-semibold animate-pulse shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 border border-white/20">
              14-Day Free Trial
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;