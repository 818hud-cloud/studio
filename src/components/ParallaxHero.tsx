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

  // Track scroll progress within the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Smooth out the scroll input to prevent "glitchy" movement
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001
  });

  // Grow/Scale effect: The background expands as you scroll
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.4]);
  const y = useTransform(smoothProgress, [0, 1], ["0%", "15%"]);
  const brightness = useTransform(smoothProgress, [0, 0.6], ["100%", "30%"]);
  
  // Text transforms for cinematic disappearance
  const textY = useTransform(smoothProgress, [0, 0.25], [0, -120]);
  const textOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-black">
      {/* Sticky viewport for the actual animation */}
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Cinematic Background Layer */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div 
              key={variant.id}
              className="absolute inset-0 w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <motion.div 
                className="w-full h-full will-change-transform"
                style={{ 
                  scale: mounted ? scale : 1, 
                  y: mounted ? y : "0%",
                  filter: mounted ? `brightness(${brightness})` : "brightness(100%)"
                }}
              >
                <Image 
                  src={variant.backgroundImage} 
                  alt={variant.name}
                  fill
                  priority
                  unoptimized // Crucial for performance with animated WebPs during transforms
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          {/* Edge gradient for better contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/20 z-[1] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-[1] pointer-events-none" />
        </div>

        {/* Dynamic Content Layer */}
        <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between">
          <motion.div 
            style={{ y: mounted ? textY : 0, opacity: mounted ? textOpacity : 1 }}
            className="max-w-xl md:max-w-2xl pointer-events-none"
          >
            <div className="pointer-events-auto">
              <h1 className="font-headline text-8xl md:text-[11rem] font-black uppercase tracking-tighter leading-none mb-4 text-white">
                {variant.name}
              </h1>
              <h2 className="font-body text-2xl md:text-5xl font-light italic text-accent mb-8">
                {variant.subtitle}
              </h2>
              <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 max-w-md">
                {variant.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <Button className="rounded-full bg-primary text-primary-foreground font-body uppercase tracking-[0.4em] px-14 py-8 text-[10px] hover:scale-105 transition-transform">
                  Shop Now
                </Button>
                <Button variant="outline" className="rounded-full bg-transparent border-white/20 text-white font-body uppercase tracking-[0.4em] px-14 py-8 text-[10px] hover:bg-white/5 transition-all">
                  The Story
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Navigation Controls */}
          <div className="absolute right-12 md:right-24 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-12">
            <div className="font-headline text-7xl md:text-9xl font-black opacity-[0.03] text-white select-none pointer-events-none">
              {variant.id}
            </div>
            
            <div className="flex flex-col gap-6">
              <button 
                onClick={onPrev}
                disabled={isLoadingVariant}
                className="group p-4 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all disabled:opacity-30"
              >
                <ChevronUp className="w-6 h-6 text-white group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-white/20 to-white/0 mx-auto" />
              
              <button 
                onClick={onNext}
                disabled={isLoadingVariant}
                className="group p-4 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all disabled:opacity-30"
              >
                <ChevronDown className="w-6 h-6 text-white group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Animated Scroll Call-to-Action */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
          style={{ opacity: mounted ? textOpacity : 1 }}
        >
          <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent animate-pulse" />
          <span className="text-[10px] uppercase tracking-[1em] text-white/40 font-body">Scroll To Explore</span>
        </motion.div>
      </div>
    </div>
  );
}
