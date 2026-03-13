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
  const [mounted, setMounted] = useState(false);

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

  // Pure Cinematic Scale (Grow) effect - Hardware Accelerated
  // We stop the "loop" feel by tying the scale and position strictly to scroll
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.4]);
  const y = useTransform(smoothProgress, [0, 1], ["0%", "10%"]);
  const opacity = useTransform(smoothProgress, [0, 0.8], [1, 0.3]);
  const textY = useTransform(smoothProgress, [0, 1], [0, -50]);

  return (
    <div ref={containerRef} className="relative w-full h-[180vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Background Layer - High Performance Scale/Pan */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div 
              key={variant.id}
              className="absolute inset-0 w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div 
                className="w-full h-full will-change-transform"
                style={{ 
                  scale: mounted ? scale : 1, 
                  y: mounted ? y : "0%",
                  opacity: mounted ? opacity : 1
                }}
              >
                <Image 
                  src={variant.backgroundImage} 
                  alt={variant.name}
                  fill
                  priority
                  unoptimized // Crucial for WebP performance with transforms
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/20 z-[1] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-[1] pointer-events-none" />
        </div>

        {/* Dynamic Content Layer - Vibrant High-Contrast White */}
        <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between">
          <motion.div 
            style={{ y: mounted ? textY : 0 }}
            className="max-w-xl md:max-w-3xl"
          >
            <motion.h1 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-headline text-8xl md:text-[13rem] font-black uppercase tracking-tighter leading-[0.85] mb-6 text-white drop-shadow-2xl"
            >
              {variant.name}
            </motion.h1>
            <motion.h2 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-body text-3xl md:text-6xl font-light italic text-white mb-10 drop-shadow-md"
            >
              {variant.subtitle}
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="font-body text-xl md:text-2xl text-white leading-relaxed mb-14 max-w-xl drop-shadow-lg font-bold"
            >
              {variant.description}
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-8">
              <Button className="rounded-full bg-white text-black font-body uppercase tracking-[0.5em] px-16 py-9 text-xs font-black hover:scale-105 transition-all shadow-white/20 shadow-2xl">
                Shop Now
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-white text-white font-body uppercase tracking-[0.5em] px-16 py-9 text-xs font-black hover:bg-white/10 transition-all border-2">
                The Story
              </Button>
            </div>
          </motion.div>

          {/* Persistent Navigation Controls */}
          <div className="absolute right-12 md:right-24 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-16">
            <div className="font-headline text-8xl md:text-[12rem] font-black opacity-20 text-white select-none pointer-events-none">
              {variant.id}
            </div>
            
            <div className="flex flex-col gap-8">
              <button 
                onClick={onPrev}
                disabled={isLoadingVariant}
                className="group p-5 rounded-full border-2 border-white hover:bg-white hover:text-black transition-all disabled:opacity-30"
              >
                <ChevronUp className="w-8 h-8 text-white group-hover:text-black transition-colors" />
              </button>
              
              <div className="w-[2px] h-20 bg-white mx-auto" />
              
              <button 
                onClick={onNext}
                disabled={isLoadingVariant}
                className="group p-5 rounded-full border-2 border-white hover:bg-white hover:text-black transition-all disabled:opacity-30"
              >
                <ChevronDown className="w-8 h-8 text-white group-hover:text-black transition-colors" />
              </button>
            </div>
          </div>
        </div>

        {/* Persistent Scroll Call-to-Action */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-8 z-20">
          <div className="w-[1px] h-24 bg-white animate-pulse" />
          <span className="text-[10px] uppercase tracking-[1.2em] text-white font-black drop-shadow-lg">Scroll To Explore</span>
        </div>
      </div>
    </div>
  );
}