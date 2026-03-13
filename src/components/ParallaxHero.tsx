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

  // Use a safer scroll tracking approach to avoid "Target ref defined but not hydrated" error
  const { scrollYProgress } = useScroll({
    target: isMounted ? containerRef : undefined,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  // Dramatic Cinematic Transforms
  const bgScale = useTransform(smoothProgress, [0, 0.5], [1, 1.3]);
  const bgY = useTransform(smoothProgress, [0, 0.5], ["0%", "15%"]);
  const bgBrightness = useTransform(smoothProgress, [0, 0.4], ["brightness(1)", "brightness(0.2)"]);
  
  const textOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const textY = useTransform(smoothProgress, [0, 0.15], [0, -60]);

  return (
    <div ref={containerRef} className="parallax-container relative">
      <div className="parallax-hero flex items-center px-8 md:px-24">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
          <AnimatePresence mode="wait">
            <motion.div 
              key={variant.id}
              className="absolute inset-0 w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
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
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent z-[1] pointer-events-none" />
        </div>

        {/* Content Layer */}
        <motion.div 
          className="relative z-10 max-w-xl"
          style={{ 
            opacity: isMounted ? textOpacity : 1, 
            y: isMounted ? textY : 0 
          }}
        >
          <motion.div
            key={variant.id}
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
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

        {/* UI Controls */}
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

        {/* Scroll Indicator */}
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
