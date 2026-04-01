"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';

interface ParallaxHeroProps {
  variant: CupVariant;
  onPrev: () => void;
  onNext: () => void;
  isLoadingVariant: boolean;
}

export function ParallaxHero({ variant, onPrev, onNext, isLoadingVariant }: ParallaxHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPreloading, setIsPreloading] = useState(true);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const lastDrawnIndex = useRef<number>(-1);

  // Global scroll tracking for background animation
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Background opacity that fades as user scrolls down
  const backgroundOpacity = useTransform(smoothProgress, [0, 0.3, 0.7], [1, 0.8, 0.3]);
  // Content opacity that fades out faster - disappears by third frame (0.33)
  const contentOpacity = useTransform(smoothProgress, [0, 0.15, 0.33], [1, 0.5, 0]);
  const contentY = useTransform(smoothProgress, [0, 0.33], [0, -50]);
  // Variant navigation opacity - stays visible longer for accessibility
  const navOpacity = useTransform(smoothProgress, [0, 0.7, 0.9], [1, 0.8, 0]);

  // Remove debug logging to improve performance

  // Preloading logic with memory optimization
  useEffect(() => {
    console.log(`[${variant.name}] Starting to preload ${variant.frames.length} frames`);
    
    // Clear previous images immediately when variant changes
    setImages([]);
    lastDrawnIndex.current = -1;
    
    // Clear the canvas
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
    
    setIsPreloading(true);
    const loadedImages: HTMLImageElement[] = [];

    const preload = async () => {
      // Limit concurrent loads to reduce memory pressure
      const batchSize = 10;
      const frameBatches = [];
      
      for (let i = 0; i < variant.frames.length; i += batchSize) {
        frameBatches.push(variant.frames.slice(i, i + batchSize));
      }

      for (const batch of frameBatches) {
        const framePromises = batch.map((src, index) => {
          return new Promise<HTMLImageElement | null>((resolve) => {
            const img = new window.Image();
            img.src = src;
            img.onload = () => {
              console.log(`[${variant.name}] Frame loaded: ${src.substring(0, 50)}...`);
              resolve(img);
            };
            img.onerror = (e) => {
              console.error(`[${variant.name}] Frame failed to load: ${src}`, e);
              resolve(null);
            };
          });
        });

        const results = await Promise.all(framePromises);
        const validImages = results.filter((img): img is HTMLImageElement => img !== null);
        loadedImages.push(...validImages);
        
        // Small delay between batches to prevent overwhelming
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      
      console.log(`[${variant.name}] Preloading complete: ${loadedImages.length}/${variant.frames.length} frames loaded successfully`);
      setImages(loadedImages);
      setIsPreloading(false);
      lastDrawnIndex.current = -1; // Reset for new variant
    };

    preload();
  }, [variant]);

  // Canvas drawing logic with performance optimizations
  useEffect(() => {
    if (isPreloading || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { 
      alpha: false,
      desynchronized: true, // Reduce latency
      willReadFrequently: false 
    });
    if (!ctx) return;

    console.log(`[${variant.name}] Canvas animation initialized with ${images.length} frames`);
    
    // Clear canvas before starting new animation
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let isActive = true;
    let rafId: number;

    // Throttle rendering to reduce CPU usage
    let lastRenderTime = 0;
    const targetFPS = 30;
    const frameInterval = 1000 / targetFPS;

    const render = (currentTime: number) => {
      if (!isActive || images.length === 0) return;
      
      // Throttle to target FPS
      if (currentTime - lastRenderTime < frameInterval) {
        rafId = requestAnimationFrame(render);
        return;
      }
      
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

          // Clear and draw to prevent mixed frames
          ctx.clearRect(0, 0, canvasWidth, canvasHeight);
          ctx.drawImage(img, x, y, newWidth, newHeight);
          lastDrawnIndex.current = frameIndex;
        }
      }
      
      lastRenderTime = currentTime;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    
    return () => {
      isActive = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      // Clear canvas when unmounting
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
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

  return (
    <div ref={containerRef} className="fixed top-0 left-0 w-full h-screen bg-black z-0">
      {/* Immersive Background Layer with scroll-based opacity */}
      <motion.div 
        style={{ opacity: backgroundOpacity }}
        className="absolute inset-0 z-0"
      >
        <canvas 
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
      </motion.div>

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

      {/* Variant Navigation - Fixed position outside hero content */}
      <motion.div 
        style={{ opacity: navOpacity }}
        className="fixed right-8 md:right-16 top-[35%] -translate-y-1/2 z-50 flex flex-col items-center gap-8 pointer-events-auto"
      >
        <div className="font-headline text-8xl md:text-[10rem] font-black opacity-10 text-white select-none pointer-events-none mb-2">
          {variant.id}
        </div>
        
        <div className="flex flex-col gap-4">
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Prev button clicked for variant:', variant.id);
              onPrev();
            }}
            disabled={isLoadingVariant || isPreloading}
            className="group p-4 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 hover:border-white shadow-xl bg-black/20 backdrop-blur-sm pointer-events-auto cursor-pointer"
          >
            <ChevronUp className="w-6 h-6" />
          </button>
          
          <div className="w-[1px] h-10 bg-white/20 mx-auto" />
          
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Next button clicked for variant:', variant.id);
              onNext();
            }}
            disabled={isLoadingVariant || isPreloading}
            className="group p-4 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 hover:border-white shadow-xl bg-black/20 backdrop-blur-sm pointer-events-auto cursor-pointer"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>
      </motion.div>

      {/* Hero Content - Now overlay that fades with scroll */}
      <motion.div 
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between h-full pointer-events-none"
      >
        <div className="max-w-2xl pointer-events-auto pt-40">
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
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity: contentOpacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 pointer-events-none opacity-60"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        <span className="text-[9px] uppercase tracking-[1em] text-white font-black">Scroll</span>
      </motion.div>
    </div>
  );
}
