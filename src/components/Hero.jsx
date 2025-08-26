import React from 'react';

export default function Hero() {
  return (
    <section className="relative min-h-screen">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80" 
          alt="Team collaborating around laptop" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10"></div>
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-lg shadow-xl border border-white/20">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                Unlock Your Business Potential with Fusion Craft Multimedia
              </h1>
              
              <h2 className="text-xl lg:text-2xl font-semibold text-gray-700 mb-6">
                Expert Digital Marketing Services to Elevate Your Online Presence
              </h2>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                At Fusion Craft Multimedia, our team of digital marketing experts is dedicated to boosting your online presence, increasing traffic, and converting visitors into loyal customers. We provide comprehensive solutions tailored to your unique business needs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 shadow-lg">
                  Get Started Today
                </button>
                <button className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 bg-white/80 backdrop-blur-sm">
                  Learn More
                </button>
              </div>
            </div>
          </div>
          
          {/* Right Side - Stats Card */}
          
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-purple-200 rounded-full opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-200 rounded-full opacity-20"></div>
    </section>
  );
} 

