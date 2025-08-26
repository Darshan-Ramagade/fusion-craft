import React, { useState } from 'react';
import Overlay from './Overlay.jsx';

export default function OverlayDemo() {
  const [showModal, setShowModal] = useState(false);
  const [showImageOverlay, setShowImageOverlay] = useState(false);

  return (
    <div className="space-y-8 p-8">
      <h2 className="text-3xl font-bold text-center mb-8">Transparent Overlay Examples</h2>
      
      {/* Basic Overlay */}
      <div className="relative h-64 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="text-white text-2xl font-bold z-20">Background Content</h3>
        </div>
        <Overlay opacity={0.3} />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="bg-white/90 p-6 rounded-lg shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Basic Overlay</h4>
            <p className="text-gray-700">Simple transparent overlay with 30% opacity</p>
          </div>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="relative h-64 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="text-white text-2xl font-bold z-20">Background Content</h3>
        </div>
        <Overlay variant="gradient" />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="bg-white/90 p-6 rounded-lg shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Gradient Overlay</h4>
            <p className="text-gray-700">Gradient overlay with varying opacity</p>
          </div>
        </div>
      </div>

      {/* Glass Overlay */}
      <div className="relative h-64 bg-gradient-to-r from-pink-400 to-red-500 rounded-lg overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="text-white text-2xl font-bold z-20">Background Content</h3>
        </div>
        <Overlay variant="glass" />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="bg-white/90 p-6 rounded-lg shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Glass Overlay</h4>
            <p className="text-gray-700">Glassmorphism effect with blur</p>
          </div>
        </div>
      </div>

      {/* Interactive Modal Overlay */}
      <div className="text-center">
        <button 
          onClick={() => setShowModal(true)}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
        >
          Open Modal Overlay
        </button>
      </div>

      {/* Image with Overlay */}
      <div className="relative h-64 rounded-lg overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80" 
          alt="Team collaboration" 
          className="w-full h-full object-cover"
        />
        <Overlay opacity={0.4} />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center text-white">
            <h4 className="text-2xl font-bold mb-2">Image Overlay</h4>
            <p className="text-lg">Overlay on background image</p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50">
          <Overlay 
            opacity={0.8} 
            onClick={() => setShowModal(false)}
            zIndex={50}
          />
          <div className="absolute inset-0 flex items-center justify-center z-60">
            <div className="bg-white p-8 rounded-lg shadow-2xl max-w-md mx-4">
              <h3 className="text-2xl font-bold mb-4">Modal Overlay</h3>
              <p className="text-gray-700 mb-6">
                This is a modal with a transparent overlay background. Click outside to close.
              </p>
              <button 
                onClick={() => setShowModal(false)}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors"
              >
                Close Modal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 