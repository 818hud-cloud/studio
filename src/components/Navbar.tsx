"use client";

import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ManKupLogo } from '@/components/ManKupLogo';

const NAV_LINKS = [
  { label: 'Genesis', href: '#man-kups' },
  { label: 'Shop', href: '#merch' },
  { label: 'Field Reports', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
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
    <nav className="fixed top-0 left-0 right-0 z-[60] py-8 px-12 md:px-24 flex items-center justify-between bg-transparent border-none">
      <div className="flex items-center gap-4">
        <ManKupLogo size="sm" className="transform hover:scale-105 transition-transform duration-300" />
      </div>

      <div className="hidden md:flex items-center gap-12">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={cn(
              "text-[12px] font-body uppercase tracking-[0.4em] transition-all hover:text-white hover:scale-110",
              activeSection === link.href.substring(1) ? "text-white font-black text-glow" : "text-white/80 font-bold"
            )}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-8">
        <Button variant="outline" className="hidden sm:flex rounded-full border-2 border-white text-white font-black uppercase tracking-[0.3em] px-8 text-[10px] hover:bg-white hover:text-black bg-transparent">
          Account
        </Button>
        <Button variant="outline" className="md:hidden rounded-full px-6 py-6 text-[10px] tracking-widest uppercase border-white text-white font-black bg-transparent">
          Menu
        </Button>
      </div>
    </nav>
  );
}
