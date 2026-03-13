"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ParallaxHeroProps {
  variant: CupVariant;
  onPrev: () => void;
  onNext: () => void;
  isLoadingVariant: boolean;
}

export function ParallaxHero({ variant, onPrev, onNext, isLoadingVariant }: ParallaxHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // In a real app, you would preload 240 images and draw them.
  // Since we don't have the assets, we'll simulate the look with a single image
  // and some scroll-based CSS transformations on the canvas element.
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = containerRef.current?.offsetHeight || 1;
      const progress = Math.min(Math.max(scrollY / (height * 3), 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = variant.sequenceUrl;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Center the image
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };
  }, [variant]);

  return (
    <div ref={containerRef} className="parallax-container relative">
      <div className="parallax-hero flex items-center px-12 md:px-24">
        {/* Background Canvas */}
        <div className="absolute inset-0 z-0">
          <canvas 
            ref={canvasRef} 
            width={1920} 
            height={1080}
            className="w-full h-full grayscale opacity-40 md:opacity-100"
            style={{
              transform: `scale(${1 + scrollProgress * 0.2}) rotate(${scrollProgress * 5}deg)`,
              filter: `brightness(${1 - scrollProgress * 0.5})`
            }}
          />
        </div>

        {/* Text Overlay */}
        <div className="relative z-10 max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={variant.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="font-headline text-8xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-2">
                {variant.name}
              </h1>
              <h2 className="font-body text-3xl md:text-4xl font-light italic text-accent mb-6">
                {variant.subtitle}
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed mb-10 max-w-md">
                {variant.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="rounded-full bg-primary text-primary-foreground font-body uppercase tracking-widest px-10 py-7 text-xs hover:scale-105 transition-transform"
                >
                  Shop Now
                </Button>
                <Button 
                  variant="outline"
                  className="rounded-full bg-transparent border-primary/20 text-primary font-body uppercase tracking-widest px-10 py-7 text-xs hover:bg-primary/5 transition-all"
                >
                  Learn More
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Nav */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="font-headline text-6xl font-black mb-8 opacity-20">
            {variant.id}
          </div>
          
          <div className="flex flex-col items-center gap-4 group">
            <button 
              onClick={onPrev}
              disabled={isLoadingVariant}
              className="flex flex-col items-center gap-1 transition-all hover:scale-110 disabled:opacity-50"
            >
              <span className="text-[10px] font-body uppercase tracking-[0.3em] text-muted-foreground">Prev</span>
              <ChevronUp className="w-5 h-5 text-primary" />
            </button>
            
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-border to-transparent my-2" />
            
            <button 
              onClick={onNext}
              disabled={isLoadingVariant}
              className="flex flex-col items-center gap-1 transition-all hover:scale-110 disabled:opacity-50"
            >
              <ChevronDown className="w-5 h-5 text-primary" />
              <span className="text-[10px] font-body uppercase tracking-[0.3em] text-muted-foreground">Next</span>
            </button>
          </div>
          
          {isLoadingVariant && (
            <div className="mt-8 animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent" />
          )}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <div className="w-px h-12 bg-primary animate-pulse" />
          <span className="text-[8px] uppercase tracking-[0.5em]">Scroll</span>
        </div>
      </div>
    </div>
  );
}
