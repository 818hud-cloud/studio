"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';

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
  
  // Use a map to cache images for the scrubber variants
  const imagePool = useRef<Map<string, HTMLImageElement>>(new Map());
  const lastDrawnFrameRef = useRef<number>(-1);

  // Determine if this variant is a "Scrubber" (multi-frame) or "Looper" (single animated frame)
  const isScrubber = variant.frames.length > 1;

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

  // Preloading Logic
  useEffect(() => {
    if (!mounted) return;
    if (!isScrubber) {
      setPreloading(false);
      return;
    }

    setPreloading(true);
    let loadedCount = 0;
    const totalFrames = variant.frames.length;

    imagePool.current.clear();
    lastDrawnFrameRef.current = -1;

    variant.frames.forEach((src) => {
      const img = new window.Image();
      img.src = src;
      img.onload = () => {
        imagePool.current.set(src, img);
        loadedCount++;
        if (loadedCount === totalFrames) {
          setPreloading(false);
          renderFrame(smoothProgress.get());
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalFrames) setPreloading(false);
      };
    });
  }, [variant, mounted, isScrubber]);

  const renderFrame = (progress: number) => {
    if (!isScrubber || !canvasRef.current || !mounted) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const frameCount = variant.frames.length;
    const frameIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(progress * frameCount)));
    
    if (frameIndex === lastDrawnFrameRef.current) return;

    const imgUrl = variant.frames[frameIndex];
    const img = imagePool.current.get(imgUrl);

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

      // No clearRect to prevent flickering
      ctx.drawImage(img, dx, dy, dWidth, dHeight);
      lastDrawnFrameRef.current = frameIndex;
    }
  };

  useEffect(() => {
    if (!mounted || !isScrubber) return;
    const unsubscribe = smoothProgress.on("change", (v) => renderFrame(v));
    return () => unsubscribe();
  }, [mounted, smoothProgress, variant, isScrubber]);

  const contentOpacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [1, 1, 1, 0]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, -50]);

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Background Layer */}
        <div className="absolute inset-0 z-0 bg-black">
          {isScrubber ? (
            <canvas 
              ref={canvasRef} 
              className="w-full h-full block object-cover will-change-transform"
            />
          ) : (
            <div className="relative w-full h-full">
              <Image 
                src={variant.frames[0]}
                alt={variant.name}
                fill
                className="object-cover transition-transform duration-700"
                priority
                unoptimized // Critical for animated WebPs
              />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/40 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/50 z-[1]" />
        </div>

        {/* Loading Overlay */}
        {(preloading || isLoadingVariant) && (
          <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center transition-opacity duration-700">
            <Loader2 className="w-16 h-16 text-white animate-spin mb-6" />
            <span className="text-[11px] uppercase tracking-[0.6em] text-white font-black animate-pulse">Synchronizing Immersion</span>
          </div>
        )}

        {/* Hero Content */}
        {mounted && (
          <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between pointer-events-none">
            <motion.div 
              style={{ opacity: contentOpacity, y: contentY }}
              className="max-w-2xl pointer-events-auto"
            >
              <motion.h1 
                className="font-headline text-8xl md:text-[12rem] font-black uppercase tracking-tighter leading-[0.75] mb-8 text-white text-glow"
              >
                {variant.name}
              </motion.h1>
              <motion.h2 
                className="font-body text-4xl md:text-6xl font-light italic text-white mb-10 tracking-tight"
              >
                {variant.subtitle}
              </motion.h2>
              <motion.p 
                className="font-body text-xl md:text-2xl text-white leading-relaxed mb-16 max-w-xl font-black"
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

            {/* Navigation Strip */}
            <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-16 pointer-events-auto">
              <div className="font-headline text-[10rem] md:text-[16rem] font-black opacity-10 text-white select-none pointer-events-none">
                {variant.id}
              </div>
              
              <div className="flex flex-col gap-8">
                <button 
                  onClick={onPrev}
                  disabled={isLoadingVariant || preloading}
                  className="group p-5 rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                  <ChevronUp className="w-10 h-10" />
                </button>
                
                <div className="w-[2px] h-16 bg-white/40 mx-auto" />
                
                <button 
                  onClick={onNext}
                  disabled={isLoadingVariant || preloading}
                  className="group p-5 rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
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
            <span className="text-[11px] uppercase tracking-[1.2em] text-white font-black text-glow">Scroll To Explore</span>
          </div>
        )}
      </div>
    </div>
  );
}
