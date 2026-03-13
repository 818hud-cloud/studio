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
  const [isPreloading, setIsPreloading] = useState(true);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  // High-performance scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const contentOpacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [1, 1, 1, 0]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, -50]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Preloading logic for Canvas-based variants
  useEffect(() => {
    if (variant.id === '01') {
      setIsPreloading(false);
      return;
    }

    setIsPreloading(true);
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const preload = async () => {
      const framePromises = variant.frames.map((src, index) => {
        return new Promise<HTMLImageElement>((resolve) => {
          const img = new window.Image();
          img.src = src;
          img.onload = () => {
            loadedCount++;
            resolve(img);
          };
          img.onerror = () => {
            // Skip broken frames
            resolve(null as any);
          };
          loadedImages[index] = img;
        });
      });

      await Promise.all(framePromises);
      setImages(loadedImages.filter(Boolean));
      setIsPreloading(false);
    };

    preload();
  }, [variant]);

  // Canvas drawing logic for scroll scrubber
  useEffect(() => {
    if (variant.id === '01' || isPreloading || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const frameIndex = Math.min(
        images.length - 1,
        Math.floor(smoothProgress.get() * images.length)
      );

      const img = images[frameIndex];
      if (img && img.complete) {
        // Draw image keeping aspect ratio (cover)
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imgWidth = img.width;
        const imgHeight = img.height;
        const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
        const newWidth = imgWidth * ratio;
        const newHeight = imgHeight * ratio;
        const x = (canvasWidth - newWidth) / 2;
        const y = (canvasHeight - newHeight) / 2;

        ctx.drawImage(img, x, y, newWidth, newHeight);
      }
      requestAnimationFrame(render);
    };

    const animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [variant, isPreloading, images, smoothProgress]);

  // Handle Resize for Canvas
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

  if (!mounted) return null;

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Background Layer - Looping for Variant 1, Canvas for others */}
        {variant.id === '01' ? (
          <div className="absolute inset-0 z-0">
            <Image 
              src={variant.frames[0]}
              alt={variant.name}
              fill
              className="object-cover"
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

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/40 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/50 z-[1]" />

        {/* Loading Overlay */}
        {(isPreloading || isLoadingVariant) && (
          <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center transition-opacity duration-700">
            <Loader2 className="w-16 h-16 text-white animate-spin mb-6" />
            <span className="text-[11px] uppercase tracking-[0.6em] text-white font-black animate-pulse">Initializing Interface</span>
          </div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between h-full pointer-events-none">
          <motion.div 
            style={{ opacity: contentOpacity, y: contentY }}
            className="max-w-2xl pointer-events-auto mt-20"
          >
            <motion.h1 
              className="font-headline text-8xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.75] mb-8 text-white text-glow"
            >
              {variant.name}
            </motion.h1>
            <motion.h2 
              className="font-body text-4xl md:text-5xl font-light italic text-white mb-10 tracking-tight"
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
                Order Now
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-white border-2 text-white font-body uppercase tracking-[0.4em] px-16 py-10 text-[11px] font-black hover:bg-white/10 transition-all">
                Technical Specs
              </Button>
            </div>
          </motion.div>

          {/* Navigation Strip - Moved UP as requested (top-[35%]) */}
          <div className="absolute right-8 md:right-16 top-[35%] -translate-y-1/2 z-20 flex flex-col items-center gap-12 pointer-events-auto">
            <div className="font-headline text-[10rem] md:text-[12rem] font-black opacity-10 text-white select-none pointer-events-none mb-4">
              {variant.id}
            </div>
            
            <div className="flex flex-col gap-6">
              <button 
                onClick={onPrev}
                disabled={isLoadingVariant || isPreloading}
                className="group p-5 rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                <ChevronUp className="w-8 h-8" />
              </button>
              
              <div className="w-[2px] h-12 bg-white/40 mx-auto" />
              
              <button 
                onClick={onNext}
                disabled={isLoadingVariant || isPreloading}
                className="group p-5 rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                <ChevronDown className="w-8 h-8" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 z-20 pointer-events-none">
          <div className="w-[2px] h-16 bg-gradient-to-b from-white to-transparent" />
          <span className="text-[10px] uppercase tracking-[1.2em] text-white font-black text-glow">Scroll Down</span>
        </div>
      </div>
    </div>
  );
}
