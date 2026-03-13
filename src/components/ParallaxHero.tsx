"use client";

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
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
  const [preloading, setPreloading] = useState(true);
  
  // High-performance image pool
  const imagePool = useRef<Map<string, HTMLImageElement>>(new Map());
  const lastDrawnFrameRef = useRef<number>(-1);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize Scroll tracking only when mounted to avoid hydration errors
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload logic - modeled after the "Perfect" Variant 3
  useEffect(() => {
    if (!mounted) return;

    setPreloading(true);
    let loadedCount = 0;
    const totalFrames = variant.frames.length;

    variant.frames.forEach((src) => {
      if (imagePool.current.has(src)) {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setPreloading(false);
          renderFrame(smoothProgress.get());
        }
        return;
      }

      const img = new Image();
      img.src = src;
      img.onload = () => {
        imagePool.current.set(src, img);
        loadedCount++;
        if (loadedCount === totalFrames) {
          setPreloading(false);
          renderFrame(smoothProgress.get());
        }
      };
    });
  }, [variant, mounted]);

  const renderFrame = (progress: number) => {
    if (!canvasRef.current || !mounted) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const frameCount = variant.frames.length;
    if (frameCount === 0) return;

    const frameIndex = Math.min(frameCount - 1, Math.floor(progress * frameCount));
    if (frameIndex === lastDrawnFrameRef.current) return;

    const imgUrl = variant.frames[frameIndex];
    const img = imagePool.current.get(imgUrl);

    if (img) {
      // Handle Responsive Sizing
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

      // Buffer Logic: Never clear if we have a frame to draw
      ctx.drawImage(img, dx, dy, dWidth, dHeight);
      lastDrawnFrameRef.current = frameIndex;
    }
  };

  useEffect(() => {
    if (!mounted) return;
    const unsubscribe = smoothProgress.on("change", (v) => renderFrame(v));
    return () => unsubscribe();
  }, [mounted, smoothProgress, variant]);

  const textOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [1, 1, 1, 0]);
  const textY = useTransform(smoothProgress, [0, 1], [0, -100]);

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Scrubber Canvas Layer */}
        <div className="absolute inset-0 z-0 bg-black">
          <canvas 
            ref={canvasRef} 
            className="w-full h-full block object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/50 z-[1]" />
        </div>

        {/* Loading Overlay for switches */}
        {(preloading || isLoadingVariant) && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center transition-opacity duration-500">
            <Loader2 className="w-12 h-12 text-white animate-spin mb-4" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-white font-black">Syncing Cinematic Sequence</span>
          </div>
        )}

        {/* High-Contrast Vibrant Content Layer */}
        {mounted && (
          <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between">
            <motion.div 
              style={{ opacity: textOpacity, y: textY }}
              className="max-w-2xl"
            >
              <motion.h1 
                className="font-headline text-8xl md:text-[12rem] font-black uppercase tracking-tighter leading-[0.75] mb-8 text-white text-glow"
              >
                {variant.name}
              </motion.h1>
              <motion.h2 
                className="font-body text-4xl md:text-6xl font-light italic text-white/90 mb-10 tracking-tight"
              >
                {variant.subtitle}
              </motion.h2>
              <motion.p 
                className="font-body text-xl md:text-2xl text-white leading-relaxed mb-16 max-w-xl font-bold"
              >
                {variant.description}
              </motion.p>

              <div className="flex flex-col sm:flex-row gap-8">
                <Button className="rounded-full bg-white text-black font-body uppercase tracking-[0.4em] px-16 py-10 text-[11px] font-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                  Buy Now
                </Button>
                <Button variant="outline" className="rounded-full bg-transparent border-white border-2 text-white font-body uppercase tracking-[0.4em] px-16 py-10 text-[11px] font-black hover:bg-white/10 transition-all">
                  Full Specs
                </Button>
              </div>
            </motion.div>

            {/* Cinematic Vertical Nav Strip */}
            <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-16">
              <div className="font-headline text-[10rem] md:text-[16rem] font-black opacity-10 text-white select-none pointer-events-none">
                {variant.id}
              </div>
              
              <div className="flex flex-col gap-8">
                <button 
                  onClick={onPrev}
                  disabled={isLoadingVariant || preloading}
                  className="group p-5 rounded-full border-2 border-white hover:bg-white hover:text-black transition-all disabled:opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                >
                  <ChevronUp className="w-10 h-10" />
                </button>
                
                <div className="w-[2px] h-16 bg-white/20 mx-auto" />
                
                <button 
                  onClick={onNext}
                  disabled={isLoadingVariant || preloading}
                  className="group p-5 rounded-full border-2 border-white hover:bg-white hover:text-black transition-all disabled:opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                >
                  <ChevronDown className="w-10 h-10" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Scroll Indicator */}
        {mounted && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-8 z-20 pointer-events-none">
            <div className="w-[2px] h-24 bg-gradient-to-b from-white to-transparent animate-pulse" />
            <span className="text-[11px] uppercase tracking-[1.2em] text-white font-black text-glow">Scroll For Immersion</span>
          </div>
        )}
      </div>
    </div>
  );
}