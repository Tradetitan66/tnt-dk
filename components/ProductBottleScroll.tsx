"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { product } from "../data/product";

export function ProductBottleScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [imagesLoaded, setImagesLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, product.totalFrames]);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    
    const safeIndex = Math.max(1, Math.min(product.totalFrames, Math.round(index)));
    const img = imagesRef.current[safeIndex - 1];
    
    if (img && img.complete && img.naturalWidth > 0) {
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      canvas.width = cw;
      canvas.height = ch;
      
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      
      // Define the crop bounds natively to chop off the "veo" watermark in the corners
      // For instance, crop 15% off the width and 10% off the height of the original image data
      const cropXOffsets = iw * 0.15; 
      const cropYOffsets = ih * 0.10;
      
      const sourceX = cropXOffsets / 2;
      const sourceY = cropYOffsets / 2;
      const sourceWidth = iw - cropXOffsets;
      const sourceHeight = ih - cropYOffsets;
      
      // Reduce the cropped image size on screen to 85% of physical limits
      const shrinkFactor = 0.85;
      const scale = Math.min(cw / sourceWidth, ch / sourceHeight) * shrinkFactor;
      
      const renderWidth = sourceWidth * scale;
      const renderHeight = sourceHeight * scale;
      const x = (cw - renderWidth) / 2;
      const y = (ch - renderHeight) / 2;
      
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, cw, ch);
      
      // Draw with 9 parameters: img, sx, sy, sw, sh, dx, dy, dw, dh
      ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, x, y, renderWidth, renderHeight);
    }
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (imagesLoaded) {
      requestAnimationFrame(() => renderFrame(latest));
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current && window) {
        // Full screen size
        const w = window.innerWidth;
        const h = window.innerHeight;
        
        // Setup raw 1:1 canvas size to ensure sharp image rendering
        // Device pixel ratio breaks coordinates if not scaled correctly in draw calls
        canvasRef.current.width = w;
        canvasRef.current.height = h;
        
        if (imagesLoaded) {
          renderFrame(frameIndex.get());
        }
      }
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded, frameIndex]);

  useEffect(() => {
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = [];

    // Prioritize frame 1 to load instantly
    const loadFrame = (i: number) => {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `${product.folderPath}/frame-${paddedIndex}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (i === 1) {
             // Force draw the very first frame immediately so screen isn't black
             imagesRef.current[0] = img;
             setImagesLoaded(true);
             requestAnimationFrame(() => renderFrame(1));
        }
        
        if (loadedCount === product.totalFrames && !imagesLoaded) {
          setImagesLoaded(true);
          requestAnimationFrame(() => renderFrame(frameIndex.get()));
        }
      };
      return img;
    };
    
    for (let i = 1; i <= product.totalFrames; i++) {
        tempImages.push(loadFrame(i));
    }
    
    imagesRef.current = tempImages;
  }, []);

  return (
    <div ref={containerRef} className="h-[600vh] relative w-full pointer-events-none">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pointer-events-none">
        {/* Fill entire viewport exactly */}
        <canvas 
          ref={canvasRef} 
          className="absolute top-0 left-0 w-[100vw] h-[100vh]" 
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10" />
      </div>
    </div>
  );
}
