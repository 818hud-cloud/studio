"use client";

import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from '@/components/Logo';

const NAV_LINKS = [
  { label: 'Genesis', href: '#man-kups' },
  { label: 'Shop', href: '#merch' },
  { label: 'Field Reports', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top <= 150) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-700 py-8 px-12 md:px-24 flex items-center justify-between",
      isScrolled ? "bg-black/90 backdrop-blur-2xl py-6 border-b border-white/10" : "bg-transparent"
    )}>
      <div className="flex items-center gap-4">
        <Logo className="h-10 md:h-12 w-auto" />
      </div>

      <div className="hidden md:flex items-center gap-12">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={cn(
              "text-[12px] font-body uppercase tracking-[0.4em] transition-all hover:text-white hover:scale-110",
              activeSection === link.href.substring(1) ? "text-white font-black text-glow" : "text-white/60 font-bold"
            )}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-8">
        <Button variant="outline" className="hidden sm:flex rounded-full border-2 border-white text-white font-black uppercase tracking-[0.3em] px-8 text-[10px] hover:bg-white hover:text-black">
          Login
        </Button>
        <Button variant="outline" className="md:hidden rounded-full px-6 py-6 text-[10px] tracking-widest uppercase border-white/20 text-white font-black">
          Menu
        </Button>
      </div>
    </nav>
  );
}