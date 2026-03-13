"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { ParallaxHero } from '@/components/ParallaxHero';
import { Loader } from '@/components/Loader';
import { ProductAbout, Merchandise, Reviews, FAQ, Footer } from '@/components/Sections';
import { VARIANTS } from '@/lib/variants';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [variantIndex, setVariantIndex] = useState(0);
  const [isLoadingVariant, setIsLoadingVariant] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentVariant = VARIANTS[variantIndex];

  const handlePrev = () => {
    setIsLoadingVariant(true);
    setTimeout(() => {
      setVariantIndex((prev) => (prev === 0 ? VARIANTS.length - 1 : prev - 1));
      setIsLoadingVariant(false);
    }, 400);
  };

  const handleNext = () => {
    setIsLoadingVariant(true);
    setTimeout(() => {
      setVariantIndex((prev) => (prev === VARIANTS.length - 1 ? 0 : prev + 1));
      setIsLoadingVariant(false);
    }, 400);
  };

  if (!mounted) return null;

  if (isInitialLoading) {
    return <Loader onFinish={() => setIsInitialLoading(false)} />;
  }

  return (
    <main className="min-h-screen relative bg-black selection:bg-white selection:text-black">
      <Navbar />
      
      <ParallaxHero 
        variant={currentVariant} 
        onPrev={handlePrev} 
        onNext={handleNext}
        isLoadingVariant={isLoadingVariant}
      />
      
      <div className="relative z-30">
        <ProductAbout />
        <Merchandise />
        <Reviews />
        <FAQ />
        
        {/* Final CTA Section - High Contrast */}
        <section className="py-48 px-12 md:px-24 text-center bg-black border-t border-white/10">
          <h2 className="font-headline text-7xl md:text-9xl font-black uppercase tracking-tighter mb-12 text-white">
            Join Genesis.
          </h2>
          <p className="font-body text-2xl text-white max-w-3xl mx-auto mb-16 leading-relaxed font-black">
            The future of premium vessels is here. Be the first to experience the culmination of strength, style, and engineering.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <Button className="rounded-full px-20 py-10 text-sm font-black uppercase tracking-widest bg-white text-black hover:scale-105 transition-transform">
              Pre-Order Now
            </Button>
            <Button variant="outline" className="rounded-full px-20 py-10 text-sm font-black uppercase tracking-widest border-2 border-white text-white hover:bg-white/10">
              Contact Sales
            </Button>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}