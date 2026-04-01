"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { ParallaxHero } from '@/components/ParallaxHero';
import { Loader } from '@/components/Loader';
import { ProductAbout, Merchandise, Reviews, FAQ, Footer } from '@/components/Sections';
import { SponsorLogos } from '@/components/SponsorLogos';
import { ManKupLogo } from '@/components/ManKupLogo';
import { VARIANTS } from '@/lib/variants';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [variantIndex, setVariantIndex] = useState(1); // Start with Lakers variant (index 1)
  const [isLoadingVariant, setIsLoadingVariant] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentVariant = VARIANTS[variantIndex];

  const handlePrev = () => {
    setIsLoadingVariant(true);
    // Short timeout to allow loader to appear before heavy image work starts
    setTimeout(() => {
      setVariantIndex((prev) => (prev === 0 ? VARIANTS.length - 1 : prev - 1));
      setIsLoadingVariant(false);
    }, 100);
  };

  const handleNext = () => {
    setIsLoadingVariant(true);
    setTimeout(() => {
      setVariantIndex((prev) => (prev === VARIANTS.length - 1 ? 0 : prev + 1));
      setIsLoadingVariant(false);
    }, 100);
  };

  // Prevent hydration mismatch by returning null until mounted
  if (!mounted) return <div className="bg-black min-h-screen" />;

  if (isInitialLoading) {
    return <Loader onFinish={() => setIsInitialLoading(false)} />;
  }

  return (
    <main className="min-h-screen relative bg-black selection:bg-white selection:text-black">
      {/* Fixed Background Hero */}
      <ParallaxHero 
        variant={currentVariant} 
        onPrev={handlePrev} 
        onNext={handleNext}
        isLoadingVariant={isLoadingVariant}
      />
      
      {/* Navigation - Fixed z-index above background */}
      <div className="relative z-40">
        <Navbar />
      </div>
      
      {/* Main Content - Scrolls over background */}
      <div className="relative z-20">
        {/* Spacer to account for fixed hero height */}
        <div className="h-screen" />
        
        {/* Sponsor Logos Section */}
        <SponsorLogos />
        
        <ProductAbout />
        <Merchandise />
        <Reviews />
        <FAQ />
        
        {/* High-Impact CTA */}
        <section className="py-60 px-12 md:px-24 text-center bg-transparent border-t border-white/20">
          <h2 className="font-headline text-8xl md:text-[12rem] font-black uppercase tracking-tighter mb-16 text-white text-glow">
            Own the Future.
          </h2>
          <p className="font-body text-2xl md:text-3xl text-white max-w-4xl mx-auto mb-24 leading-relaxed font-black opacity-90">
            Genesis is just the beginning. The culmination of aerospace engineering and minimalist design is now within reach.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-10">
            <Button className="rounded-full px-24 py-12 text-sm font-black uppercase tracking-[0.5em] bg-white text-black hover:scale-105 transition-transform shadow-[0_0_50px_rgba(255,255,255,0.3)]">
              Pre-Order Genesis
            </Button>
            <Button variant="outline" className="rounded-full px-24 py-12 text-sm font-black uppercase tracking-[0.5em] border-2 border-white text-white hover:bg-white/10">
              Join Newsletter
            </Button>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}