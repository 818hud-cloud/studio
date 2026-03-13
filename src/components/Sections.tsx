"use client";

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Star, Instagram, Twitter, Facebook } from "lucide-react";
import Image from 'next/image';

export function ProductAbout() {
  return (
    <section id="man-kups" className="py-32 px-12 md:px-24 bg-background">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="font-headline text-6xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
            Built Different. <br /><span className="text-accent">Born to Last.</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground leading-relaxed mb-8">
            The Man Kup isn't just a container; it's a testament to engineering. Designed for the high-performance individual, our cups utilize triple-layered aerospace insulation to keep your brew at the perfect temperature for up to 36 hours.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-headline text-2xl font-bold mb-2">36H</h4>
              <p className="text-sm text-muted-foreground font-body uppercase tracking-widest">Cold Retention</p>
            </div>
            <div>
              <h4 className="font-headline text-2xl font-bold mb-2">12H</h4>
              <p className="text-sm text-muted-foreground font-body uppercase tracking-widest">Heat Retention</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-card border border-border/50">
          <Image 
            src="https://picsum.photos/seed/about1/800/800" 
            alt="Man Kup engineering" 
            fill 
            className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
            data-ai-hint="luxury metal cup"
          />
        </div>
      </div>
    </section>
  );
}

export function Merchandise() {
  return (
    <section id="merch" className="py-32 px-12 md:px-24 bg-card">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="font-headline text-6xl font-black uppercase tracking-tighter mb-4">The Collection</h2>
          <p className="text-accent font-body tracking-[0.2em] uppercase text-sm">More than just a cup</p>
        </div>
        <Button variant="link" className="text-primary font-body uppercase tracking-widest">View All Merch</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="group cursor-pointer">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-background mb-4">
              <Image 
                src={`https://picsum.photos/seed/merch${i}/600/750`} 
                alt="Merchandise" 
                fill 
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                data-ai-hint="branded apparel"
              />
            </div>
            <h4 className="font-headline text-xl font-bold uppercase tracking-tight">Kup Carrier {i}</h4>
            <p className="text-muted-foreground font-body text-sm">$45.00</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-32 px-12 md:px-24 bg-background">
      <h2 className="font-headline text-6xl font-black uppercase tracking-tighter text-center mb-24">Field Reports</h2>
      <div className="grid md:grid-cols-3 gap-12">
        {[
          { name: "Marcus V.", text: "The Genesis cup literally survived a three-story drop at the job site. Not a single leak. This is the real deal.", rating: 5 },
          { name: "Elena R.", text: "Finally, a cup that looks sophisticated but can handle my weekend hiking trips. The Dodgers edition is gorgeous.", rating: 5 },
          { name: "John S.", text: "Keeps my coffee scorching hot even during 4 AM winter drives. Best investment I've made this year.", rating: 5 }
        ].map((review, idx) => (
          <Card key={idx} className="bg-card/50 border-none rounded-2xl p-4">
            <CardContent className="pt-8">
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-body text-lg italic text-muted-foreground mb-8">"{review.text}"</p>
              <h5 className="font-headline text-sm font-bold uppercase tracking-widest">{review.name}</h5>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-32 px-12 md:px-24 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-headline text-6xl font-black uppercase tracking-tighter mb-16 text-center">Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1" className="border-border">
            <AccordionTrigger className="font-headline text-2xl py-8 hover:no-underline uppercase tracking-tight">How long does it stay cold?</AccordionTrigger>
            <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-8">
              The Man Kup utilizes our proprietary triple-wall vacuum technology, keeping ice frozen for up to 36 hours and liquids cold for even longer depending on environmental conditions.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border-border">
            <AccordionTrigger className="font-headline text-2xl py-8 hover:no-underline uppercase tracking-tight">Is it dishwasher safe?</AccordionTrigger>
            <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-8">
              While our engineering allows for dishwasher use, we recommend hand-washing to preserve the premium matte finish and structural integrity of the seals over many years.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border-border">
            <AccordionTrigger className="font-headline text-2xl py-8 hover:no-underline uppercase tracking-tight">What is the warranty?</AccordionTrigger>
            <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-8">
              Every Man Kup comes with a lifetime performance guarantee. If the insulation ever fails, we'll replace your cup, no questions asked.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-card py-24 px-12 md:px-24">
      <div className="grid md:grid-cols-4 gap-16 mb-24">
        <div className="md:col-span-1">
          <Image 
            src="https://i.ibb.co/996kPH9N/Whisk-imz5umnhdjykz2m10ymmjwotgtmwqtl2izyx0co.png" 
            alt="Man Kup Logo" 
            width={160} 
            height={50} 
            className="h-10 w-auto object-contain mb-8 brightness-0 invert" 
          />
          <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs">
            Premium vessels for the modern individual. Designed in California. Engineered for the world.
          </p>
        </div>
        
        <div className="space-y-4">
          <h5 className="font-headline text-xs font-bold uppercase tracking-widest text-accent mb-6">Explore</h5>
          <ul className="space-y-2">
            {['About Us', 'Contact', 'Privacy Policy', 'Terms of Service'].map(item => (
              <li key={item}><a href="#" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
        
        <div className="space-y-4">
          <h5 className="font-headline text-xs font-bold uppercase tracking-widest text-accent mb-6">Support</h5>
          <ul className="space-y-2">
            {['Shipping', 'Returns', 'Warranty', 'FAQ'].map(item => (
              <li key={item}><a href="#" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <div>
            <h5 className="font-headline text-xs font-bold uppercase tracking-widest text-accent mb-6">Join the Tribe</h5>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body text-[10px] uppercase tracking-widest text-muted-foreground">© 2024 Man Kup Immerse. All rights reserved.</p>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest text-muted-foreground">
          <a href="#">Security</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
