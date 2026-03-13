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
  const loadedImagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const lastRenderedFrameRef = useRef<number>(-1);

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
    if (!variant.frames.length) return;

    // Clear previous images
    loadedImagesRef.current.clear();
    lastRenderedFrameRef.current = -1;

    variant.frames.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedImagesRef.current.set(index, img);
        // Force initial render once first frame is ready
        if (index === 0) render(smoothProgress.get());
      };
    });
  }, [variant]);

  const render = (progress: number) => {
    if (!canvasRef.current || !mounted) return;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    const frameCount = variant.frames.length;
    if (frameCount === 0) return;

    // Calculate exact frame based on scroll
    const frameIndex = Math.min(
      frameCount - 1,
      Math.floor(progress * frameCount)
    );

    // Only redraw if frame changed to save performance
    if (frameIndex === lastRenderedFrameRef.current) return;

    const img = loadedImagesRef.current.get(frameIndex);

    // If the specific frame isn't loaded, try to find the closest loaded frame to prevent flickering
    let targetImg = img;
    if (!targetImg) {
      for (let i = frameIndex; i >= 0; i--) {
        const fallback = loadedImagesRef.current.get(i);
        if (fallback) {
          targetImg = fallback;
          break;
        }
      }
    }

    if (targetImg) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const imgRatio = targetImg.width / targetImg.height;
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

      context.drawImage(targetImg, dx, dy, dWidth, dHeight);
      lastRenderedFrameRef.current = frameIndex;
    }
  };

  useEffect(() => {
    if (!mounted) return;
    const unsubscribe = smoothProgress.on("change", (latest) => {
      render(latest);
    });
    // Initial paint
    render(smoothProgress.get());
    return () => unsubscribe();
  }, [mounted, smoothProgress, variant]);

  // Vibrant White Typography Visibility
  const textOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [1, 1, 1, 1]);
  const textY = useTransform(smoothProgress, [0, 1], [0, -40]);

  if (!mounted) return <div className="h-screen w-full bg-black" />;

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Canvas Scrubber Layer */}
        <div className="absolute inset-0 z-0">
          <canvas 
            ref={canvasRef} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 z-[1] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 z-[1] pointer-events-none" />
        </div>

        {/* Vibrant Content Layer */}
        <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between">
          <motion.div 
            style={{ opacity: textOpacity, y: textY }}
            className="max-w-xl md:max-w-4xl"
          >
            <motion.h1 
              className="font-headline text-8xl md:text-[14rem] font-black uppercase tracking-tighter leading-[0.8] mb-8 text-white drop-shadow-[0_10px_30px_rgba(255,255,255,0.3)]"
            >
              {variant.name}
            </motion.h1>
            <motion.h2 
              className="font-body text-4xl md:text-7xl font-light italic text-white mb-12 drop-shadow-lg"
            >
              {variant.subtitle}
            </motion.h2>
            <motion.p 
              className="font-body text-2xl md:text-3xl text-white leading-relaxed mb-16 max-w-2xl drop-shadow-md font-bold"
            >
              {variant.description}
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-10">
              <Button className="rounded-full bg-white text-black font-body uppercase tracking-[0.5em] px-20 py-10 text-sm font-black hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.4)]">
                Shop Now
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-white text-white font-body uppercase tracking-[0.5em] px-20 py-10 text-sm font-black hover:bg-white/10 transition-all border-4 shadow-xl">
                The Story
              </Button>
            </div>
          </motion.div>

          {/* Navigation Controls */}
          <div className="absolute right-12 md:right-24 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-20">
            <div className="font-headline text-9xl md:text-[15rem] font-black opacity-10 text-white select-none pointer-events-none">
              {variant.id}
            </div>
            
            <div className="flex flex-col gap-10">
              <button 
                onClick={onPrev}
                disabled={isLoadingVariant}
                className="group p-6 rounded-full border-4 border-white hover:bg-white hover:text-black transition-all disabled:opacity-30 shadow-2xl"
              >
                <ChevronUp className="w-10 h-10 text-white group-hover:text-black transition-colors" />
              </button>
              
              <div className="w-[3px] h-24 bg-white/40 mx-auto rounded-full" />
              
              <button 
                onClick={onNext}
                disabled={isLoadingVariant}
                className="group p-6 rounded-full border-4 border-white hover:bg-white hover:text-black transition-all disabled:opacity-30 shadow-2xl"
              >
                <ChevronDown className="w-10 h-10 text-white group-hover:text-black transition-colors" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Call-to-Action */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-10 z-20">
          <div className="w-[2px] h-32 bg-gradient-to-b from-white to-transparent animate-pulse" />
          <span className="text-xs uppercase tracking-[1.5em] text-white font-black drop-shadow-2xl">Scroll To Animate</span>
        </div>
      </div>
    </div>
  );
}
