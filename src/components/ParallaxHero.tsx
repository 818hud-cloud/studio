"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';

interface ParallaxHeroProps {
  variant: CupVariant;
  onPrev: () => void;
  onNext: () => void;
  isLoadingVariant: boolean;
}

export function ParallaxHero({ variant, onPrev, onNext, isLoadingVariant }: ParallaxHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Use the container as the scroll target
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Apply a spring to the scroll progress to remove "choppiness" and glitchy jumps
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Cinematic Parallax "Grow" and Shift Transforms
  // We use the smoothed spring progress for these transforms
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.4]);
  const bgY = useTransform(smoothProgress, [0, 1], ["0%", "20%"]);
  const bgBrightness = useTransform(smoothProgress, [0, 0.5], ["brightness(1)", "brightness(0.3)"]);
  
  const textOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const textY = useTransform(smoothProgress, [0, 0.2], [0, -40]);

  return (
    <div ref={containerRef} className="parallax-container relative w-full">
      <div className="parallax-hero sticky top-0 h-screen w-full flex items-center px-8 md:px-24 overflow-hidden">
        
        {/* Cinematic Background Layer */}
        <div className="absolute inset-0 z-0 bg-black">
          <AnimatePresence mode="wait">
            <motion.div 
              key={variant.id}
              className="absolute inset-0 w-full h-full will-change-transform"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              style={{ 
                scale: isMounted ? bgScale : 1, 
                y: isMounted ? bgY : "0%",
                filter: isMounted ? bgBrightness : "brightness(1)"
              }}
            >
              <Image 
                src={variant.backgroundImage} 
                alt={variant.name}
                fill
                priority
                unoptimized
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          {/* Subtle gradient overlay for better text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent z-[1] pointer-events-none" />
        </div>

        {/* Dynamic Text Content Layer */}
        <motion.div 
          className="relative z-10 max-w-xl pointer-events-none"
          style={{ 
            opacity: isMounted ? textOpacity : 1, 
            y: isMounted ? textY : 0 
          }}
        >
          <motion.div
            key={variant.id}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="pointer-events-auto"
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

        {/* Side Controls UI */}
        <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="font-headline text-5xl md:text-7xl font-black mb-8 opacity-10 text-white select-none">
            {variant.id}
          </div>
          
          <div className="flex flex-col items-center gap-6">
            <button 
              onClick={onPrev}
              disabled={isLoadingVariant}
              className="group flex flex-col items-center gap-1 transition-all disabled:opacity-50"
            >
              <span className="text-[9px] font-body uppercase tracking-[0.3em] text-muted-foreground group-hover:text-primary transition-colors">Prev</span>
              <ChevronUp className="w-5 h-5 text-primary group-hover:translate-y-[-2px] transition-transform" />
            </button>
            
            <div className="w-px h-20 bg-gradient-to-b from-transparent via-border to-transparent my-2" />
            
            <button 
              onClick={onNext}
              disabled={isLoadingVariant}
              className="group flex flex-col items-center gap-1 transition-all disabled:opacity-50"
            >
              <ChevronDown className="w-5 h-5 text-primary group-hover:translate-y-[2px] transition-transform" />
              <span className="text-[9px] font-body uppercase tracking-[0.3em] text-muted-foreground group-hover:text-primary transition-colors">Next</span>
            </button>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{ opacity: isMounted ? textOpacity : 1 }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.6em] font-body text-white/50">Scroll To Explore</span>
        </motion.div>
      </div>
    </div>
  );
}