"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ParallaxHeroProps {
  variant: CupVariant;
  onPrev: () => void;
  onNext: () => void;
  isLoadingVariant: boolean;
}

export function ParallaxHero({ variant, onPrev, onNext, isLoadingVariant }: ParallaxHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const imagesCache = useRef<Map<number, HTMLImageElement>>(new Map());

  // Prevent hydration errors by ensuring animations only run on client
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001
  });

  // Dramatic background animations for static images
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.5]);
  const bgY = useTransform(smoothProgress, [0, 1], ["0%", "25%"]);
  const bgBrightness = useTransform(smoothProgress, [0, 0.8], ["brightness(1)", "brightness(0.3)"]);
  
  const textOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const textY = useTransform(smoothProgress, [0, 0.2], [0, -100]);

  // Frame calculation for sequence variants (locked to 24 frames)
  const [currentFrame, setCurrentFrame] = useState(1);
  useEffect(() => {
    if (!isMounted || !variant.sequencePattern) return;
    
    const unsubscribe = smoothProgress.on("change", (v) => {
      const frameCount = variant.frameCount || 24;
      const frame = Math.max(1, Math.min(Math.floor(v * frameCount) + 1, frameCount));
      if (frame !== currentFrame) {
        setCurrentFrame(frame);
      }
    });
    return () => unsubscribe();
  }, [smoothProgress, variant.sequencePattern, variant.frameCount, currentFrame, isMounted]);

  // Canvas drawing logic for sequences
  useEffect(() => {
    if (!isMounted || !variant.sequencePattern) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = (frame: number) => {
      let img = imagesCache.current.get(frame);
      if (!img || !img.complete) {
        img = new window.Image();
        img.src = `${variant.sequencePattern}${frame}/1920/1080`;
        img.onload = () => {
          if (canvas) drawImageOnCanvas(ctx, img!, canvas);
        };
        imagesCache.current.set(frame, img);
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

    drawFrame(currentFrame);
  }, [variant, currentFrame, isMounted]);

  // If not mounted, render a placeholder to avoid hydration mismatch
  if (!isMounted) return <div className="parallax-container relative bg-black" />;

  return (
    <div ref={containerRef} className="parallax-container relative">
      <div className="parallax-hero flex items-center px-8 md:px-24">
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
          {variant.sequencePattern ? (
            <motion.div 
              className="w-full h-full"
              style={{ filter: bgBrightness }}
            >
              <canvas 
                ref={canvasRef} 
                width={1920} 
                height={1080}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div 
                key={variant.backgroundImage}
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                style={{ 
                  scale: bgScale, 
                  y: bgY,
                  filter: bgBrightness
                }}
              >
                {variant.backgroundImage && (
                  <Image 
                    src={variant.backgroundImage} 
                    alt={variant.name}
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent z-[1] pointer-events-none" />
        </div>

        <motion.div 
          className="relative z-10 max-w-xl"
          style={{ opacity: textOpacity, y: textY }}
        >
          <motion.div
            key={variant.id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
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
              <Button className="rounded-full bg-primary text-primary-foreground font-body uppercase tracking-widest px-10 py-7 text-xs hover:scale-105 transition-transform">
                Shop Now
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-primary/20 text-primary font-body uppercase tracking-widest px-10 py-7 text-xs hover:bg-primary/5 transition-all">
                Learn More
              </Button>
            </div>
          </motion.div>
        </motion.div>

        <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="font-headline text-5xl md:text-7xl font-black mb-8 opacity-10 text-white select-none">
            {variant.id}
          </div>
          
          <div className="flex flex-col items-center gap-6">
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
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{ opacity: textOpacity }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.6em] font-body text-white/50">Scroll To Explore</span>
        </motion.div>
      </div>
    </div>
  );
}
