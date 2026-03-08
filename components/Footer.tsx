import React from "react";

export function Footer() {
  return (
    <footer className="relative bg-[#050505] text-white/70 py-20 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ff2a2a]/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="text-3xl font-black italic tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-[#ff2a2a] to-[#ff4d4d]">
            TNT
          </div>
          <p className="text-sm max-w-xs">
            Unleash the explosion. Premium energy engineered for maximum impact.
          </p>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-sm">Shop</h4>
          <ul className="space-y-2 text-sm flex flex-col">
            <a href="#" className="hover:text-[#ff2a2a] transition-colors">All Products</a>
            <a href="#" className="hover:text-[#ff2a2a] transition-colors">Subscriptions</a>
            <a href="#" className="hover:text-[#ff2a2a] transition-colors">Merch</a>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-sm">Support</h4>
          <ul className="space-y-2 text-sm flex flex-col">
            <a href="#" className="hover:text-[#ff2a2a] transition-colors">FAQ</a>
            <a href="#" className="hover:text-[#ff2a2a] transition-colors">Contact Us</a>
            <a href="#" className="hover:text-[#ff2a2a] transition-colors">Shipping Returns</a>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-sm">Newsletter</h4>
          <p className="text-sm">Stay updated on new drops and events.</p>
          <div className="flex bg-white/5 rounded-full overflow-hidden border border-white/10 group focus-within:border-[#ff2a2a] transition-colors">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-transparent border-none outline-none px-4 py-2 text-sm w-full text-white placeholder-white/30"
            />
            <button className="bg-[#ff2a2a] text-white font-bold px-4 py-2 text-sm hover:bg-[#ff4d4d] transition-colors">
              JOIN
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs">
        <p>&copy; {new Date().getFullYear()} TNT Energy. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
