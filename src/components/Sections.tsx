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
    <section id="man-kups" className="py-32 px-12 md:px-24 bg-black">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="font-headline text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.9] text-white">
            Built Different. <br /><span className="text-white opacity-90">Born to Last.</span>
          </h2>
          <p className="font-body text-xl text-white leading-relaxed mb-8 font-medium">
            The Man Kup isn't just a container; it's a testament to engineering. Designed for the high-performance individual, our cups utilize triple-layered aerospace insulation to keep your brew at the perfect temperature for up to 36 hours.
          </p>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h4 className="font-headline text-4xl font-black mb-2 text-white">36H</h4>
              <p className="text-[10px] text-white/70 font-body uppercase tracking-[0.3em] font-bold">Cold Retention</p>
            </div>
            <div>
              <h4 className="font-headline text-4xl font-black mb-2 text-white">12H</h4>
              <p className="text-[10px] text-white/70 font-body uppercase tracking-[0.3em] font-bold">Heat Retention</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-white/5 border border-white/10 shadow-2xl">
          <Image 
            src="https://picsum.photos/seed/about1/800/800" 
            alt="Man Kup engineering" 
            fill 
            className="object-cover opacity-90 transition-all duration-1000 hover:scale-110"
            data-ai-hint="luxury metal cup"
          />
        </div>
      </div>
    </section>
  );
}

export function Merchandise() {
  return (
    <section id="merch" className="py-32 px-12 md:px-24 bg-[#0a0a0a] border-y border-white/10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <div>
          <h2 className="font-headline text-7xl font-black uppercase tracking-tighter mb-4 text-white">The Collection</h2>
          <p className="text-white font-body tracking-[0.4em] uppercase text-[10px] font-bold">More than just a cup</p>
        </div>
        <Button variant="link" className="text-white font-body uppercase tracking-[0.3em] text-[10px] hover:opacity-100 font-bold border-b border-white">View All Merch</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="group cursor-pointer">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-black mb-6 border border-white/10 shadow-xl transition-all duration-500 group-hover:border-white/30">
              <Image 
                src={`https://picsum.photos/seed/merch${i}/600/750`} 
                alt="Merchandise" 
                fill 
                className="object-cover group-hover:scale-105 transition-all duration-700"
                data-ai-hint="branded apparel"
              />
            </div>
            <h4 className="font-headline text-2xl font-black uppercase tracking-tight text-white mb-2">Kup Carrier {i}</h4>
            <p className="text-white font-body text-sm font-bold opacity-80">$45.00</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-32 px-12 md:px-24 bg-black">
      <h2 className="font-headline text-7xl font-black uppercase tracking-tighter text-center mb-32 text-white">Field Reports</h2>
      <div className="grid md:grid-cols-3 gap-16">
        {[
          { name: "Marcus V.", text: "The Genesis cup literally survived a three-story drop at the job site. Not a single leak. This is the real deal.", rating: 5 },
          { name: "Elena R.", text: "Finally, a cup that looks sophisticated but can handle my weekend hiking trips. The Dodgers edition is gorgeous.", rating: 5 },
          { name: "John S.", text: "Keeps my coffee scorching hot even during 4 AM winter drives. Best investment I've made this year.", rating: 5 }
        ].map((review, idx) => (
          <Card key={idx} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 backdrop-blur-sm transition-all hover:bg-white/10">
            <CardContent className="pt-8">
              <div className="flex gap-2 mb-8">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-white text-white" />
                ))}
              </div>
              <p className="font-body text-xl italic text-white leading-relaxed mb-10 font-medium">"{review.text}"</p>
              <h5 className="font-headline text-sm font-black uppercase tracking-[0.3em] text-white">{review.name}</h5>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-40 px-12 md:px-24 bg-black border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-headline text-7xl font-black uppercase tracking-tighter mb-24 text-center text-white">Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {[
            { q: "How long does it stay cold?", a: "The Man Kup utilizes our proprietary triple-wall vacuum technology, keeping ice frozen for up to 36 hours and liquids cold for even longer depending on environmental conditions." },
            { q: "Is it dishwasher safe?", a: "While our engineering allows for dishwasher use, we recommend hand-washing to preserve the premium matte finish and structural integrity of the seals over many years." },
            { q: "What is the warranty?", a: "Every Man Kup comes with a lifetime performance guarantee. If the insulation ever fails, we'll replace your cup, no questions asked." }
          ].map((item, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="border-white/20">
              <AccordionTrigger className="font-headline text-3xl py-12 hover:no-underline uppercase tracking-tight text-white transition-all hover:pl-4">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-white/80 leading-relaxed pb-12 text-xl font-medium">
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
    <footer className="bg-[#050505] py-32 px-12 md:px-24 border-t border-white/20">
      <div className="grid md:grid-cols-4 gap-20 mb-32">
        <div className="md:col-span-1">
          <Logo className="h-10 md:h-12 w-auto mb-10" />
          <p className="font-body text-base text-white/90 leading-relaxed max-w-xs font-medium">
            Premium vessels for the modern individual. Designed in California. Engineered for the world.
          </p>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-headline text-[10px] font-black uppercase tracking-[0.4em] text-white mb-8 opacity-50">Explore</h5>
          <ul className="space-y-4">
            {['About Us', 'Contact', 'Privacy Policy', 'Terms of Service'].map(item => (
              <li key={item}><a href="#" className="font-body text-sm text-white font-bold hover:text-white/60 transition-colors uppercase tracking-[0.1em]">{item}</a></li>
            ))}
          </ul>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-headline text-[10px] font-black uppercase tracking-[0.4em] text-white mb-8 opacity-50">Support</h5>
          <ul className="space-y-4">
            {['Shipping', 'Returns', 'Warranty', 'FAQ'].map(item => (
              <li key={item}><a href="#" className="font-body text-sm text-white font-bold hover:text-white/60 transition-colors uppercase tracking-[0.1em]">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="space-y-10">
          <div>
            <h5 className="font-headline text-[10px] font-black uppercase tracking-[0.4em] text-white mb-10 opacity-50">Join the Tribe</h5>
            <div className="flex gap-6">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all group">
                  <Icon className="w-5 h-5 text-white group-hover:text-black" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="font-body text-[10px] uppercase tracking-[0.3em] text-white/50 font-bold">© 2024 Man Kup Immerse. All rights reserved.</p>
        <div className="flex gap-12 text-[10px] uppercase tracking-[0.3em] text-white/50 font-bold">
          <a href="#" className="hover:text-white transition-colors">Security</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
