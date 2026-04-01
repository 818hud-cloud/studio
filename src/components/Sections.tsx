"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Star, Instagram, Twitter, Facebook } from "lucide-react";
import Image from 'next/image';
import { ManKupLogo } from '@/components/ManKupLogo';

export function ProductAbout() {
  const { scrollYProgress } = useScroll({
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.section 
      style={{ y, opacity }}
      id="man-kups" 
      className="py-48 px-12 md:px-24 bg-transparent relative overflow-hidden"
    >
      {/* Background parallax element */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [50, -50]) }}
        className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 pointer-events-none"
      />
      
      <div className="grid md:grid-cols-2 gap-32 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-headline text-7xl md:text-9xl font-black uppercase tracking-tighter mb-12 leading-[0.85] text-white">
            Absolute <br /><span className="text-white">Integrity.</span>
          </h2>
          <p className="font-body text-2xl text-white/90 leading-relaxed mb-12 font-medium">
            Engineered with triple-wall aerospace insulation. The Man Kup maintains thermal structural stability for up to 36 hours in the most extreme field conditions.
          </p>
          <div className="grid grid-cols-2 gap-16">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="border-l-2 border-white/30 pl-8"
            >
              <h4 className="font-headline text-5xl font-black mb-2 text-white">36H</h4>
              <p className="text-[11px] text-white/80 font-body uppercase tracking-[0.4em] font-medium">Cryo Retention</p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="border-l-2 border-white/30 pl-8"
            >
              <h4 className="font-headline text-5xl font-black mb-2 text-white">12H</h4>
              <p className="text-[11px] text-white/80 font-body uppercase tracking-[0.4em] font-medium">Thermal Lock</p>
            </motion.div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02, rotateY: 5 }}
          className="relative aspect-square rounded-[4rem] overflow-hidden bg-white/5 border border-white/20 shadow-[0_0_100px_rgba(255,255,255,0.1)]"
        >
          <Image 
            src="https://picsum.photos/seed/about1/800/800" 
            alt="Man Kup engineering" 
            fill 
            className="object-cover hover:scale-105 transition-all duration-1000"
            data-ai-hint="luxury metal"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}

export function Merchandise() {
  return (
    <section id="merch" className="py-48 px-12 md:px-24 bg-transparent border-y border-white/10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
        <div>
          <h2 className="font-headline text-8xl font-black uppercase tracking-tighter mb-6 text-white text-glow">The Armory</h2>
          <p className="text-white font-body tracking-[0.5em] uppercase text-[12px] font-black">Premium Gear & Tactical Wear</p>
        </div>
        <Button variant="link" className="text-white font-body uppercase tracking-[0.4em] text-[11px] hover:opacity-80 font-black border-b-2 border-white pb-2 px-0">Full Catalog</Button>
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
                data-ai-hint="premium apparel"
              />
            </div>
            <h4 className="font-headline text-3xl font-black uppercase tracking-tight text-white mb-3">Tactical Gear 0{i}</h4>
            <p className="text-white font-body text-lg font-black">$49.00</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-48 px-12 md:px-24 bg-transparent">
      <h2 className="font-headline text-8xl font-black uppercase tracking-tighter text-center mb-40 text-white text-glow">Field Reports</h2>
      <div className="grid md:grid-cols-3 gap-20">
        {[
          { name: "Marcus V.", text: "The Genesis cup is built like a main battle tank. Survived a high-impact drop on concrete without a single blemish. Absolute excellence.", rating: 5 },
          { name: "Elena R.", text: "A masterpiece of industrial design. The thermal locking mechanism is unmatched by any consumer product.", rating: 5 },
          { name: "John S.", text: "The definitive vessel for anyone who demands high performance and zero compromise. Engineering at its finest.", rating: 5 }
        ].map((review, idx) => (
          <Card key={idx} className="bg-white/5 border border-white/20 rounded-[3rem] p-10 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white shadow-xl">
            <CardContent className="pt-8">
              <div className="flex gap-2 mb-10">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-white text-white" />
                ))}
              </div>
              <p className="font-body text-2xl italic text-white leading-relaxed mb-12 font-black">"{review.text}"</p>
              <h5 className="font-headline text-lg font-black uppercase tracking-[0.4em] text-white">{review.name}</h5>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-60 px-12 md:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-headline text-8xl font-black uppercase tracking-tighter mb-32 text-center text-white text-glow">Directives</h2>
        <Accordion type="single" collapsible className="w-full">
          {[
            { q: "Thermal Specs", a: "Proprietary triple-wall vacuum technology. Ice retention for 36+ hours. Heat retention for 12+ hours." },
            { q: "Structural Integrity", a: "18/8 aerospace-grade stainless steel with a high-durability tactical matte powder coating." },
            { q: "Lifetime Warranty", a: "Every Man Kup is backed by an unconditional performance guarantee. Precision-engineered for a lifetime." }
          ].map((item, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="border-white/20">
              <AccordionTrigger className="font-headline text-4xl py-16 hover:no-underline uppercase tracking-tight text-white transition-all hover:pl-6 text-left">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-white leading-relaxed pb-16 text-2xl font-black">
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
    <footer className="bg-transparent py-48 px-12 md:px-24 border-t border-white/10">
      <div className="grid md:grid-cols-4 gap-24 mb-40">
        <div className="md:col-span-1">
          <ManKupLogo size="default" className="mb-12" />
          <p className="font-body text-lg text-white/80 leading-relaxed max-w-xs font-medium">
            The definitive premium vessel for the elite. Engineered in California. Deployed worldwide.
          </p>
        </div>
        
        <div className="space-y-8">
          <h5 className="font-headline text-[12px] font-black uppercase tracking-[0.5em] text-white mb-10">Navigation</h5>
          <ul className="space-y-6">
            {['Genesis Series', 'Lakers Special', 'She Kup Collection', 'Apparel Shop'].map(item => (
              <li key={item}><a href="#" className="font-body text-base text-white/80 font-medium hover:text-white transition-colors uppercase tracking-[0.2em]">{item}</a></li>
            ))}
          </ul>
        </div>
        
        <div className="space-y-8">
          <h5 className="font-headline text-[12px] font-black uppercase tracking-[0.5em] text-white mb-10">Protocols</h5>
          <ul className="space-y-6">
            {['Logistics', 'Warranty', 'FAQ', 'Signal'].map(item => (
              <li key={item}><a href="#" className="font-body text-base text-white/80 font-medium hover:text-white transition-colors uppercase tracking-[0.2em]">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="space-y-12">
          <div>
            <h5 className="font-headline text-[12px] font-black uppercase tracking-[0.5em] text-white mb-12">Social Connect</h5>
            <div className="flex gap-8">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center hover:bg-white hover:text-black transition-all group">
                  <Icon className="w-6 h-6 text-white group-hover:text-black" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="pt-20 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-12">
        <p className="font-body text-[11px] uppercase tracking-[0.4em] text-white font-black">© 2024 MAN KUP IMMERSE. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-16 text-[11px] uppercase tracking-[0.4em] text-white font-black">
          <a href="#" className="hover:opacity-100 transition-all">Privacy Policy</a>
          <a href="#" className="hover:opacity-100 transition-all">Terms of Deployment</a>
        </div>
      </div>
    </footer>
  );
}
