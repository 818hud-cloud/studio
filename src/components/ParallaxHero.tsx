"use client";

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface ParallaxHeroProps {
  variant: CupVariant;
  onPrev: () => void;
  onNext: () => void;
  isLoadingVariant: boolean;
}

export function ParallaxHero({ variant, onPrev, onNext, isLoadingVariant }: ParallaxHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload images for the current variant
  useEffect(() => {
    if (variant.frames.length > 0) {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      variant.frames.forEach((src, index) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          loadedImages[index] = img;
          loadedCount++;
          if (loadedCount === variant.frames.length) {
            setImages(loadedImages);
          }
        };
      });
    }
  }, [variant]);

  // Handle Canvas Rendering
  useEffect(() => {
    if (!mounted || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const render = (progress: number) => {
      const frameIndex = Math.min(
        images.length - 1,
        Math.floor(progress * images.length)
      );
      const img = images[frameIndex];

      if (img && img.complete) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Draw image cover-style
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        let dWidth, dHeight, dx, dy;

        if (imgRatio > canvasRatio) {
          dHeight = canvas.height;
          dWidth = dHeight * imgRatio;
          dx = (canvas.width - dWidth) / 2;
          dy = 0;
        } else {
          dWidth = canvas.width;
          dHeight = dWidth / imgRatio;
          dx = 0;
          dy = (canvas.height - dHeight) / 2;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, dx, dy, dWidth, dHeight);
      }
    };

    const unsubscribe = smoothProgress.on("change", (latest) => {
      render(latest);
    });

    // Initial render
    render(smoothProgress.get());

    return () => unsubscribe();
  }, [mounted, images, smoothProgress]);

  // Vibrant White Text Transitions
  const textOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [1, 1, 1, 1]); // Keep visible
  const textY = useTransform(smoothProgress, [0, 1], [0, -20]);

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Canvas Scrubber Layer */}
        <div className="absolute inset-0 z-0">
          <canvas 
            ref={canvasRef} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/20 z-[1] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-[1] pointer-events-none" />
        </div>

        {/* Vibrant Content Layer */}
        <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between">
          <motion.div 
            style={{ opacity: textOpacity, y: mounted ? textY : 0 }}
            className="max-w-xl md:max-w-3xl"
          >
            <motion.h1 
              className="font-headline text-8xl md:text-[13rem] font-black uppercase tracking-tighter leading-[0.85] mb-6 text-white drop-shadow-2xl"
            >
              {variant.name}
            </motion.h1>
            <motion.h2 
              className="font-body text-3xl md:text-6xl font-light italic text-white mb-10 drop-shadow-md"
            >
              {variant.subtitle}
            </motion.h2>
            <motion.p 
              className="font-body text-xl md:text-2xl text-white leading-relaxed mb-14 max-w-xl drop-shadow-lg font-bold"
            >
              {variant.description}
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-8">
              <Button className="rounded-full bg-white text-black font-body uppercase tracking-[0.5em] px-16 py-9 text-xs font-black hover:scale-105 transition-all shadow-white/20 shadow-2xl">
                Shop Now
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-white text-white font-body uppercase tracking-[0.5em] px-16 py-9 text-xs font-black hover:bg-white/10 transition-all border-2">
                The Story
              </Button>
            </div>
          </motion.div>

          {/* Navigation Controls */}
          <div className="absolute right-12 md:right-24 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-16">
            <div className="font-headline text-8xl md:text-[12rem] font-black opacity-20 text-white select-none pointer-events-none">
              {variant.id}
            </div>
            
            <div className="flex flex-col gap-8">
              <button 
                onClick={onPrev}
                disabled={isLoadingVariant}
                className="group p-5 rounded-full border-2 border-white hover:bg-white hover:text-black transition-all disabled:opacity-30"
              >
                <ChevronUp className="w-8 h-8 text-white group-hover:text-black transition-colors" />
              </button>
              
              <div className="w-[2px] h-20 bg-white mx-auto" />
              
              <button 
                onClick={onNext}
                disabled={isLoadingVariant}
                className="group p-5 rounded-full border-2 border-white hover:bg-white hover:text-black transition-all disabled:opacity-30"
              >
                <ChevronDown className="w-8 h-8 text-white group-hover:text-black transition-colors" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Call-to-Action */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-8 z-20">
          <div className="w-[1px] h-24 bg-white animate-pulse" />
          <span className="text-[10px] uppercase tracking-[1.2em] text-white font-black drop-shadow-lg">Scroll To Animate</span>
        </div>
      </div>
    </div>
  );
}
