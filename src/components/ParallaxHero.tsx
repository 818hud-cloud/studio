"use client";

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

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
  const imagesCache = useRef<Map<number, HTMLImageElement>>(new Map());

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const totalScrollDistance = windowHeight * 3; // The parallax container is 400vh
      const progress = Math.min(Math.max(scrollY / totalScrollDistance, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentFrameIndex = useMemo(() => {
    if (!variant.frameCount) return 0;
    return Math.floor(scrollProgress * (variant.frameCount - 1)) + 1;
  }, [scrollProgress, variant.frameCount]);

  // Preload frames for sequence-based variants
  useEffect(() => {
    if (!variant.sequencePattern || !variant.frameCount) return;
    const preloadBuffer = 15;
    for (let i = -preloadBuffer; i <= preloadBuffer; i++) {
      const idx = currentFrameIndex + i;
      if (idx > 0 && idx <= variant.frameCount && !imagesCache.current.has(idx)) {
        const img = new (window as any).Image();
        img.src = `${variant.sequencePattern}${idx}/1920/1080`;
        imagesCache.current.set(idx, img);
      }
    }
  }, [currentFrameIndex, variant]);

  // Canvas drawing for sequence-based variants
  useEffect(() => {
    if (!variant.sequencePattern) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = (frame: number) => {
      let img = imagesCache.current.get(frame);
      if (!img || !img.complete) {
        img = new (window as any).Image();
        img.src = `${variant.sequencePattern}${frame}/1920/1080`;
        img.onload = () => drawImageOnCanvas(ctx, img!, canvas);
      } else {
        drawImageOnCanvas(ctx, img, canvas);
      }
    };

    const drawImageOnCanvas = (context: CanvasRenderingContext2D, image: HTMLImageElement, targetCanvas: HTMLCanvasElement) => {
      context.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
      const scale = Math.max(targetCanvas.width / image.width, targetCanvas.height / image.height);
      const x = (targetCanvas.width / 2) - (image.width / 2) * scale;
      const y = (targetCanvas.height / 2) - (image.height / 2) * scale;
      context.drawImage(image, x, y, image.width * scale, image.height * scale);
    };

    drawFrame(currentFrameIndex);
  }, [variant, currentFrameIndex]);

  return (
    <div ref={containerRef} className="parallax-container relative">
      <div className="parallax-hero flex items-center px-8 md:px-24">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
          {variant.sequencePattern ? (
            <canvas 
              ref={canvasRef} 
              width={1920} 
              height={1080}
              className="w-full h-full transition-opacity duration-700"
              style={{
                transform: `scale(${1 + scrollProgress * 0.1})`,
                filter: `brightness(${1 - scrollProgress * 0.4})`
              }}
            />
          ) : (
            <motion.div 
              className="absolute inset-0 w-full h-full"
              style={{
                scale: 1 + (scrollProgress * 0.15), // Smooth zoom
                y: scrollProgress * 100, // Parallax vertical shift
                opacity: 1 - (scrollProgress * 0.3), // Subtler fade
              }}
            >
              <Image 
                src={variant.backgroundImage!} 
                alt={variant.name}
                fill
                className="object-cover transition-opacity duration-1000"
                priority
                unoptimized
                sizes="100vw"
              />
            </motion.div>
          )}
          {/* Ambient overlay - ensuring it doesn't wash out the image entirely */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent z-[1] pointer-events-none" />
        </div>

        {/* Text Overlay */}
        <div className="relative z-10 max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={variant.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1 - scrollProgress, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="font-headline text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-2 text-white">
                {variant.name}
              </h1>
              <h2 className="font-body text-2xl md:text-4xl font-light italic text-accent mb-6">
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

        {/* Right Navigation Controls */}
        <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="font-headline text-5xl md:text-7xl font-black mb-8 opacity-10 text-white">
            {variant.id}
          </div>
          
          <div className="flex flex-col items-center gap-6 group">
            <button 
              onClick={onPrev}
              disabled={isLoadingVariant}
              className="flex flex-col items-center gap-1 transition-all hover:scale-110 disabled:opacity-50"
            >
              <span className="text-[9px] font-body uppercase tracking-[0.3em] text-muted-foreground">Prev</span>
              <ChevronUp className="w-5 h-5 text-primary" />
            </button>
            
            <div className="w-px h-20 bg-gradient-to-b from-transparent via-border to-transparent my-2" />
            
            <button 
              onClick={onNext}
              disabled={isLoadingVariant}
              className="flex flex-col items-center gap-1 transition-all hover:scale-110 disabled:opacity-50"
            >
              <ChevronDown className="w-5 h-5 text-primary" />
              <span className="text-[9px] font-body uppercase tracking-[0.3em] text-muted-foreground">Next</span>
            </button>
          </div>
          
          {isLoadingVariant && (
            <div className="mt-8 animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent" />
          )}
        </div>

        {/* Vertical Progress Bar */}
        <div className="absolute left-8 bottom-1/4 h-32 w-px bg-white/10 hidden md:block">
          <motion.div 
            className="w-full bg-primary origin-top"
            style={{ scaleY: scrollProgress }}
          />
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40">
          <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.6em] font-body">Scroll To Explore</span>
        </div>
      </div>
    </div>
  );
}
