"use client";

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Star, Instagram, Twitter, Facebook } from "lucide-react";
import Image from 'next/image';
import { Logo } from '@/components/Logo';

export function ProductAbout() {
  return (
    <section id="man-kups" className="py-48 px-12 md:px-24 bg-black">
      <div className="grid md:grid-cols-2 gap-32 items-center">
        <div>
          <h2 className="font-headline text-7xl md:text-9xl font-black uppercase tracking-tighter mb-12 leading-[0.85] text-white">
            Uncompromising <br /><span className="text-white text-glow">Excellence.</span>
          </h2>
          <p className="font-body text-2xl text-white leading-relaxed mb-12 font-black">
            Engineered with triple-wall aerospace insulation. The Man Kup maintains thermal integrity for up to 36 hours in extreme environments.
          </p>
          <div className="grid grid-cols-2 gap-16">
            <div className="border-l-2 border-white pl-8">
              <h4 className="font-headline text-5xl font-black mb-2 text-white">36H</h4>
              <p className="text-[11px] text-white font-body uppercase tracking-[0.4em] font-black opacity-100">Cryo-Locked Cold</p>
            </div>
            <div className="border-l-2 border-white pl-8">
              <h4 className="font-headline text-5xl font-black mb-2 text-white">12H</h4>
              <p className="text-[11px] text-white font-body uppercase tracking-[0.4em] font-black opacity-100">Heat Retention</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-square rounded-[4rem] overflow-hidden bg-white/5 border border-white/20 shadow-[0_0_100px_rgba(255,255,255,0.1)]">
          <Image 
            src="https://picsum.photos/seed/about1/800/800" 
            alt="Man Kup engineering" 
            fill 
            className="object-cover hover:scale-105 transition-all duration-1000"
            data-ai-hint="luxury metal engineering"
          />
        </div>
      </div>
    </section>
  );
}

export function Merchandise() {
  return (
    <section id="merch" className="py-48 px-12 md:px-24 bg-black border-y border-white/10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
        <div>
          <h2 className="font-headline text-8xl font-black uppercase tracking-tighter mb-6 text-white text-glow">The Armory</h2>
          <p className="text-white font-body tracking-[0.5em] uppercase text-[12px] font-black opacity-100">Accessories & Apparel</p>
        </div>
        <Button variant="link" className="text-white font-body uppercase tracking-[0.4em] text-[11px] hover:opacity-80 font-black border-b-2 border-white pb-2">Full Catalog</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="group cursor-pointer">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] bg-black mb-8 border border-white/10 transition-all duration-700 group-hover:border-white shadow-2xl">
              <Image 
                src={`https://picsum.photos/seed/merch${i}/600/750`} 
                alt="Merchandise" 
                fill 
                className="object-cover group-hover:scale-110 transition-all duration-1000 grayscale group-hover:grayscale-0"
                data-ai-hint="branded premium apparel"
              />
            </div>
            <h4 className="font-headline text-3xl font-black uppercase tracking-tight text-white mb-3">Tactical Carrier {i}</h4>
            <p className="text-white font-body text-lg font-black opacity-100">$49.00</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-48 px-12 md:px-24 bg-black">
      <h2 className="font-headline text-8xl font-black uppercase tracking-tighter text-center mb-40 text-white text-glow">Verified Reports</h2>
      <div className="grid md:grid-cols-3 gap-20">
        {[
          { name: "Marcus V.", text: "The Genesis cup is built like a tank. It survived a drop on solid concrete without a dent. Best in class.", rating: 5 },
          { name: "Elena R.", text: "Elegance meets absolute durability. The Lakers edition is a masterpiece of design and function.", rating: 5 },
          { name: "John S.", text: "I've tried every premium cup on the market. Nothing matches the thermal retention of the Man Kup.", rating: 5 }
        ].map((review, idx) => (
          <Card key={idx} className="bg-white/5 border border-white/20 rounded-[3rem] p-10 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white shadow-xl">
            <CardContent className="pt-8">
              <div className="flex gap-2 mb-10">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-white text-white" />
                ))}
              </div>
              <p className="font-body text-2xl italic text-white leading-relaxed mb-12 font-black">"{review.text}"</p>
              <h5 className="font-headline text-lg font-black uppercase tracking-[0.4em] text-white opacity-100">{review.name}</h5>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-60 px-12 md:px-24 bg-black border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-headline text-8xl font-black uppercase tracking-tighter mb-32 text-center text-white text-glow">Protocol</h2>
        <Accordion type="single" collapsible className="w-full">
          {[
            { q: "Thermal Specs", a: "Proprietary triple-wall vacuum technology. Ice retention for 36+ hours. Heat retention for 12+ hours." },
            { q: "Material Integrity", a: "18/8 professional-grade stainless steel with a high-durability matte powder coating." },
            { q: "Global Warranty", a: "Every Man Kup is backed by a lifetime performance guarantee. If it fails, we replace it." }
          ].map((item, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="border-white/20">
              <AccordionTrigger className="font-headline text-4xl py-16 hover:no-underline uppercase tracking-tight text-white transition-all hover:pl-6">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-white leading-relaxed pb-16 text-2xl font-black opacity-100">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-black py-48 px-12 md:px-24 border-t border-white/10">
      <div className="grid md:grid-cols-4 gap-24 mb-40">
        <div className="md:col-span-1">
          <Logo className="h-16 w-auto mb-12" />
          <p className="font-body text-lg text-white leading-relaxed max-w-xs font-black opacity-100">
            Premium vessels for the elite. Engineered in California. Deployed worldwide.
          </p>
        </div>
        
        <div className="space-y-8">
          <h5 className="font-headline text-[12px] font-black uppercase tracking-[0.5em] text-white mb-10 opacity-60">Navigation</h5>
          <ul className="space-y-6">
            {['Genesis Collection', 'Lakers Edition', 'She Kup', 'Merch Store'].map(item => (
              <li key={item}><a href="#" className="font-body text-base text-white font-black hover:opacity-60 transition-colors uppercase tracking-[0.2em]">{item}</a></li>
            ))}
          </ul>
        </div>
        
        <div className="space-y-8">
          <h5 className="font-headline text-[12px] font-black uppercase tracking-[0.5em] text-white mb-10 opacity-60">Directives</h5>
          <ul className="space-y-6">
            {['Shipping', 'Warranty', 'FAQ', 'Contact'].map(item => (
              <li key={item}><a href="#" className="font-body text-base text-white font-black hover:opacity-60 transition-colors uppercase tracking-[0.2em]">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="space-y-12">
          <div>
            <h5 className="font-headline text-[12px] font-black uppercase tracking-[0.5em] text-white mb-12 opacity-60">Signal</h5>
            <div className="flex gap-8">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-16 h-16 rounded-full border-2 border-white/40 flex items-center justify-center hover:bg-white hover:text-black transition-all group">
                  <Icon className="w-6 h-6 text-white group-hover:text-black" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="pt-20 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-12">
        <p className="font-body text-[11px] uppercase tracking-[0.4em] text-white font-black opacity-100">© 2024 MAN KUP IMMERSE. ABSOLUTE PERFORMANCE.</p>
        <div className="flex gap-16 text-[11px] uppercase tracking-[0.4em] text-white font-black opacity-100">
          <a href="#" className="hover:opacity-100 transition-all">Protocol</a>
          <a href="#" className="hover:opacity-100 transition-all">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
