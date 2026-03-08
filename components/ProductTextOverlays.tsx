"use client";

import React from "react";
import { motion } from "framer-motion";

const sections = [
  {
    title: "Start natural.",
    text: "A single apple appears.\nPure energy waiting to ignite.",
  },
  {
    title: "Pressure builds.",
    text: "Momentum rises.\nPower compresses inside the fruit.",
  },
  {
    title: "Break the surface.",
    text: "Energy erupts as the apple transforms into liquid power.",
  },
  {
    title: "TNT.",
    text: "Explosive apple energy engineered for performance.",
  },
  {
    title: "Built for impact.",
    text: "Electrolytes, caffeine and hydration for unstoppable energy.",
  },
  {
    title: "Ignite your power.",
    text: "Unleash the explosion.\nDrink TNT.",
  },
];

export function ProductTextOverlays() {
  return (
    <div className="relative z-10 w-full pointer-events-none">
      {sections.map((section, index) => (
        <div
          key={index}
          className="min-h-screen flex items-center justify-center w-full px-6"
        >
          <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Headline */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-lg break-words leading-tight">
                {section.title}
              </h2>
            </motion.div>

            {/* Right Paragraph */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 md:p-10 shadow-2xl pointer-events-auto overflow-hidden break-words"
            >
              <p className="text-lg md:text-xl text-white/80 whitespace-pre-wrap leading-relaxed">
                {section.text}
              </p>
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  );
}
