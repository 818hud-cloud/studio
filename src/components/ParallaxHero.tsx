"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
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
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isPreloading, setIsPreloading] = useState(true);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const lastDrawnIndex = useRef<number>(-1);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  // High-performance scroll tracking initialized ONLY after hydration to avoid target ref errors
  const { scrollYProgress } = useScroll({
    target: hasHydrated ? containerRef : undefined,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const contentOpacity = useTransform(smoothProgress, [0, 0.15, 0.85, 1], [1, 1, 1, 0]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, -30]);

  // Preloading logic with sanitization to skip broken frames
  useEffect(() => {
    if (variant.id === '01') {
      setIsPreloading(false);
      return;
    }

    setIsPreloading(true);
    const loadedImages: HTMLImageElement[] = [];

    const preload = async () => {
      const framePromises = variant.frames.map((src, index) => {
        return new Promise<HTMLImageElement | null>((resolve) => {
          const img = new window.Image();
          img.src = src;
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null); // Safely handle broken frames
        });
      });

      const results = await Promise.all(framePromises);
      const validImages = results.filter((img): img is HTMLImageElement => img !== null);
      
      setImages(validImages);
      setIsPreloading(false);
      lastDrawnIndex.current = -1; // Reset for new variant
    };

    preload();
  }, [variant]);

  // Canvas drawing logic with Frame Buffering to prevent flickers
  useEffect(() => {
    if (variant.id === '01' || isPreloading || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const render = () => {
      const progress = smoothProgress.get();
      const frameIndex = Math.min(
        images.length - 1,
        Math.floor(progress * images.length)
      );

      // Only draw if index changed to save GPU cycles
      if (frameIndex !== lastDrawnIndex.current) {
        const img = images[frameIndex];
        if (img && img.complete) {
          const canvasWidth = canvas.width;
          const canvasHeight = canvas.height;
          const imgWidth = img.width;
          const imgHeight = img.height;
          const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
          const newWidth = imgWidth * ratio;
          const newHeight = imgHeight * ratio;
          const x = (canvasWidth - newWidth) / 2;
          const y = (canvasHeight - newHeight) / 2;

          // No clearRect used here to prevent "black/blue flicker" - we overwrite instead
          ctx.drawImage(img, x, y, newWidth, newHeight);
          lastDrawnIndex.current = frameIndex;
        }
      }
      requestAnimationFrame(render);
    };

    const animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [variant, isPreloading, images, smoothProgress]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!hasHydrated) return null;

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Immersive Background Layer */}
        {variant.id === '01' ? (
          <div className="absolute inset-0 z-0">
            <Image 
              src={variant.frames[0]}
              alt={variant.name}
              fill
              className="object-cover opacity-80"
              priority
              unoptimized
            />
          </div>
        ) : (
          <canvas 
            ref={canvasRef}
            className="absolute inset-0 z-0 w-full h-full object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 z-[1]" />

        {/* Loading Overlay with cinematic fade */}
        <AnimatePresence>
          {(isPreloading || isLoadingVariant) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center"
            >
              <Loader2 className="w-12 h-12 text-white animate-spin mb-4" />
              <span className="text-[10px] uppercase tracking-[0.6em] text-white font-black">Initializing Visuals</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Content - Carefully positioned to avoid logo overlap */}
        <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between h-full pointer-events-none">
          <motion.div 
            style={{ opacity: contentOpacity, y: contentY }}
            className="max-w-2xl pointer-events-auto pt-40"
          >
            <motion.h1 
              className="font-headline text-7xl md:text-[8rem] font-black uppercase tracking-tighter leading-[0.8] mb-6 text-white text-glow"
            >
              {variant.name}
            </motion.h1>
            <motion.h2 
              className="font-body text-3xl md:text-4xl font-light italic text-white/90 mb-8 tracking-tight"
            >
              {variant.subtitle}
            </motion.h2>
            <motion.p 
              className="font-body text-lg md:text-xl text-white/80 leading-relaxed mb-12 max-w-lg font-bold"
            >
              {variant.description}
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Button className="rounded-full bg-white text-black font-body uppercase tracking-[0.4em] px-12 py-8 text-[10px] font-black hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                Order Now
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-white/40 border-2 text-white font-body uppercase tracking-[0.4em] px-12 py-8 text-[10px] font-black hover:bg-white/10 transition-all">
                Specs
              </Button>
            </div>
          </motion.div>

          {/* Variant Navigation - Scooted up for better UX (35%) */}
          <div className="absolute right-8 md:right-16 top-[35%] -translate-y-1/2 z-20 flex flex-col items-center gap-8 pointer-events-auto">
            <div className="font-headline text-8xl md:text-[10rem] font-black opacity-10 text-white select-none pointer-events-none mb-2">
              {variant.id}
            </div>
            
            <div className="flex flex-col gap-4">
              <button 
                onClick={onPrev}
                disabled={isLoadingVariant || isPreloading}
                className="group p-4 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 hover:border-white shadow-xl bg-black/20 backdrop-blur-sm"
              >
                <ChevronUp className="w-6 h-6" />
              </button>
              
              <div className="w-[1px] h-10 bg-white/20 mx-auto" />
              
              <button 
                onClick={onNext}
                disabled={isLoadingVariant || isPreloading}
                className="group p-4 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 hover:border-white shadow-xl bg-black/20 backdrop-blur-sm"
              >
                <ChevronDown className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 pointer-events-none opacity-60">
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
          <span className="text-[9px] uppercase tracking-[1em] text-white font-black">Scroll</span>
        </div>
      </div>
    </div>
  );
}
