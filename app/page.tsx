import React from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ProductBottleScroll } from "../components/ProductBottleScroll";
import { ProductTextOverlays } from "../components/ProductTextOverlays";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] selection:bg-[#ff2a2a] selection:text-white pb-0">
      <Navbar />

      {/* Cinematic Hero Sequence */}
      <section className="relative w-full">
        {/* The scrolling 3D/canvas background wrapper is 600vh */}
        <ProductBottleScroll />
        
        {/* The text overlays span their own 600vh physically if they are block elements, 
            so we pull them up to overlay exactly on top of the canvas container. */}
        <div className="absolute top-0 left-0 w-full z-10">
          <ProductTextOverlays />
        </div>
      </section>

      {/* Product Details Section */}
      <section className="relative w-full py-32 px-6 flex flex-col items-center justify-center text-center z-20 bg-gradient-to-b from-[#0a0a0a] to-[#7a0000]">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight drop-shadow-lg">
            MAXIMUM IMPACT
          </h2>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
            Re-engineered from the core. TNT Apple Energy doesn’t just wake you up—it
            ignites a chain reaction. Natural fruit essence fused with explosive power.
          </p>
          <div className="pt-8">
            <button className="bg-transparent border-2 border-[#ff2a2a] text-[#ff2a2a] hover:bg-[#ff2a2a] hover:text-white font-bold py-3 px-10 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(255,42,42,0.3)] hover:shadow-[0_0_30px_rgba(255,42,42,0.8)] uppercase tracking-wider">
              Explore Formula
            </button>
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section className="relative w-full py-32 px-6 z-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Card 1 */}
          <div className="flex flex-col items-center text-center space-y-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-10 hover:border-[#ff2a2a]/50 transition-colors duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ff2a2a] to-[#7a0000] flex items-center justify-center shadow-[0_0_20px_rgba(255,42,42,0.4)] mb-4">
              <span className="text-2xl font-black">200</span>
            </div>
            <h3 className="text-2xl font-bold">Caffeine Matrix</h3>
            <p className="text-white/70">
              A precise 200mg blend designed for immediate uptake and sustained focus without the crash.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="flex flex-col items-center text-center space-y-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-10 hover:border-[#ff2a2a]/50 transition-colors duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ff2a2a] to-[#7a0000] flex items-center justify-center shadow-[0_0_20px_rgba(255,42,42,0.4)] mb-4">
              <span className="text-2xl font-black">H2O</span>
            </div>
            <h3 className="text-2xl font-bold">Electrolyte Rush</h3>
            <p className="text-white/70">
              Engineered cellular hydration to keep your muscles firing optimally under heavy load.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center text-center space-y-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-10 hover:border-[#ff2a2a]/50 transition-colors duration-500">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ff2a2a] to-[#7a0000] flex items-center justify-center shadow-[0_0_20px_rgba(255,42,42,0.4)] mb-4">
              <span className="text-2xl font-black">Zero</span>
            </div>
            <h3 className="text-2xl font-bold">No Sugar Added</h3>
            <p className="text-white/70">
              Clean burning energy. Zero sugar means no insulin spikes, just raw uninterrupted power.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative w-full py-32 px-6 flex flex-col items-center z-20 bg-gradient-to-t from-[#0a0a0a] to-[#050505]">
        <div className="max-w-4xl mx-auto w-full backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-[#ff2a2a]/0 via-[#ff2a2a]/5 to-[#ff2a2a]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          
          <div className="flex flex-col space-y-4 text-center md:text-left z-10">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-2">
              Get the Apple Drop
            </h2>
            <p className="text-white/70 text-lg max-w-sm">
              Available in limited quantities. Subscribe and secure your monthly explosive energy.
            </p>
          </div>
          
          <div className="flex flex-col items-center space-y-6 mt-10 md:mt-0 z-10 w-full md:w-auto">
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 drop-shadow-md">
              $2.49 <span className="text-xl text-white/50 font-medium tracking-normal">/ can</span>
            </div>
            <button className="w-full bg-[#ff2a2a] hover:bg-[#ff4d4d] text-white font-bold py-4 px-12 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(255,42,42,0.6)] hover:shadow-[0_0_50px_rgba(255,42,42,0.9)] uppercase tracking-widest text-lg">
              Unlock Now
            </button>
            <p className="text-xs text-white/40 uppercase tracking-widest">Free shipping on cases</p>
          </div>
        </div>
      </section>

      {/* Massive CTA Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center z-20 bg-[#ff2a2a] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/0 via-black/40 to-black/80 pointer-events-none"></div>
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] transform -rotate-2 mix-blend-overlay">
            DRINK TNT
          </h1>
          <p className="mt-8 text-2xl md:text-4xl text-black font-bold uppercase tracking-widest leading-none drop-shadow-sm">
            Ignite your power.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
