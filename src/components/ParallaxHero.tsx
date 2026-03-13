"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ParallaxHeroProps {
  variant: CupVariant;
  onPrev: () => void;
  onNext: () => void;
  isLoadingVariant: boolean;
}

export function ParallaxHero({ variant, onPrev, onNext, isLoadingVariant }: ParallaxHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  
  // Image cache to prevent flickering
  const imagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const lastFrameIndexRef = useRef<number>(-1);
  const currentVariantIdRef = useRef<string>(variant.id);

  // Framer Motion Scroll Progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Smooth the scroll progress for cinematic feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Preload frames for the current variant
  useEffect(() => {
    if (!mounted) return;
    
    currentVariantIdRef.current = variant.id;
    lastFrameIndexRef.current = -1;

    variant.frames.forEach((src) => {
      if (!imagesRef.current.has(src)) {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          imagesRef.current.set(src, img);
          // Initial render once the first frame of a new variant loads
          if (src === variant.frames[0]) render(smoothProgress.get());
        };
      }
    });
  }, [variant, mounted, smoothProgress]);

  const render = (progress: number) => {
    if (!canvasRef.current || !mounted) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const frameCount = variant.frames.length;
    if (frameCount === 0) return;

    // Calculate frame index based on progress
    const frameIndex = Math.min(
      frameCount - 1,
      Math.floor(progress * frameCount)
    );

    // Only redraw if frame changed or it's a new variant
    if (frameIndex === lastFrameIndexRef.current && currentVariantIdRef.current === variant.id) return;

    const imgUrl = variant.frames[frameIndex];
    const img = imagesRef.current.get(imgUrl);

    if (img) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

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

      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, dx, dy, dWidth, dHeight);
      
      lastFrameIndexRef.current = frameIndex;
    }
  };

  useEffect(() => {
    if (!mounted) return;
    const unsubscribe = smoothProgress.on("change", (v) => render(v));
    return () => unsubscribe();
  }, [mounted, smoothProgress, variant]);

  // Vibrant White Typography Visibility
  const textOpacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [1, 1, 1, 0]);
  const textY = useTransform(smoothProgress, [0, 1], [0, -50]);

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-black">
      {/* Container must be attached to ref immediately to avoid hydration errors */}
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Canvas Scrubber Layer */}
        <div className="absolute inset-0 z-0 bg-black">
          <canvas 
            ref={canvasRef} 
            className="w-full h-full block"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30 z-[1] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/40 z-[1] pointer-events-none" />
        </div>

        {/* Vibrant Content Layer */}
        {mounted && (
          <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between">
            <motion.div 
              style={{ opacity: textOpacity, y: textY }}
              className="max-w-xl md:max-w-3xl"
            >
              <motion.h1 
                className="font-headline text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] mb-6 text-white drop-shadow-2xl"
              >
                {variant.name}
              </motion.h1>
              <motion.h2 
                className="font-body text-3xl md:text-5xl font-light italic text-white mb-8 drop-shadow-lg"
              >
                {variant.subtitle}
              </motion.h2>
              <motion.p 
                className="font-body text-lg md:text-xl text-white leading-relaxed mb-12 max-w-xl font-bold drop-shadow-md"
              >
                {variant.description}
              </motion.p>

              <div className="flex flex-col sm:flex-row gap-6">
                <Button className="rounded-full bg-white text-black font-body uppercase tracking-[0.3em] px-12 py-8 text-xs font-black hover:scale-105 transition-all">
                  Shop Now
                </Button>
                <Button variant="outline" className="rounded-full bg-transparent border-white text-white font-body uppercase tracking-[0.3em] px-12 py-8 text-xs font-black hover:bg-white/10 transition-all border-2">
                  The Story
                </Button>
              </div>
            </motion.div>

            {/* Navigation Strip */}
            <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-12">
              <div className="font-headline text-8xl md:text-[12rem] font-black opacity-10 text-white select-none pointer-events-none">
                {variant.id}
              </div>
              
              <div className="flex flex-col gap-6">
                <button 
                  onClick={onPrev}
                  disabled={isLoadingVariant}
                  className="group p-4 rounded-full border-2 border-white/50 hover:border-white hover:bg-white/10 transition-all disabled:opacity-20 shadow-2xl"
                >
                  <ChevronUp className="w-8 h-8 text-white" />
                </button>
                
                <div className="w-[1px] h-12 bg-white/20 mx-auto" />
                
                <button 
                  onClick={onNext}
                  disabled={isLoadingVariant}
                  className="group p-4 rounded-full border-2 border-white/50 hover:border-white hover:bg-white/10 transition-all disabled:opacity-20 shadow-2xl"
                >
                  <ChevronDown className="w-8 h-8 text-white" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Scroll Call-to-Action */}
        {mounted && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 z-20 pointer-events-none">
            <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent animate-pulse" />
            <span className="text-[10px] uppercase tracking-[1em] text-white/70 font-black">Scroll To Animate</span>
          </div>
        )}
      </div>
    </div>
  );
}