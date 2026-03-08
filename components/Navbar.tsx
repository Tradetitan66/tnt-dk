"use client";

import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const [isOverRed, setIsOverRed] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // The red CTA section is at the very bottom of the page
    // Trigger the color swap when scroll gets past 88%
    if (latest > 0.88) {
      if (!isOverRed) setIsOverRed(true);
    } else {
      if (isOverRed) setIsOverRed(false);
    }
  });

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-4 left-0 right-0 z-50 mx-auto w-[90%] max-w-7xl rounded-full backdrop-blur-md px-6 py-4 flex items-center justify-between shadow-xl transition-colors duration-500
        ${isOverRed 
          ? "bg-black/20 border-black/30 shadow-[0_4px_30px_rgba(0,0,0,0.3)]" 
          : "bg-white/5 border border-white/10"
        }
      `}
    >
      <div className={`text-2xl font-black italic tracking-tighter bg-clip-text text-transparent transition-colors duration-500
        ${isOverRed 
          ? "bg-gradient-to-r from-black to-black/80" 
          : "bg-gradient-to-r from-[#ff2a2a] to-[#ff4d4d]"
        }
      `}>
        TNT
      </div>
      <div>
        <button className={`font-bold py-2 px-6 rounded-full transition-all duration-300 uppercase text-sm tracking-wider
          ${isOverRed
            ? "bg-black text-white shadow-[0_0_20px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(0,0,0,0.8)] hover:bg-gray-900"
            : "bg-[#ff2a2a] hover:bg-[#ff4d4d] text-white shadow-[0_0_20px_rgba(255,42,42,0.6)] hover:shadow-[0_0_30px_rgba(255,42,42,0.8)]"
          }
        `}>
          Buy Now
        </button>
      </div>
    </motion.header>
  );
}
