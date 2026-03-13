"use client";

import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from 'next/image';

const NAV_LINKS = [
  { label: 'Man Kups', href: '#man-kups' },
  { label: 'She Kups', href: '#she-kups' },
  { label: 'Merch', href: '#merch' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Basic active section detection
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top <= 100) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    document.documentElement.classList.toggle('light', newTheme === 'light');
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-8 md:px-12 flex items-center justify-between",
      isScrolled ? "bg-background/80 backdrop-blur-md py-4 border-b border-border/50" : "bg-transparent"
    )}>
      <div className="flex items-center gap-2">
        <Image 
          src="https://i.ibb.co/996kPH9N/Whisk-imz5umnhdjykz2m10ymmjwotgtmwqtl2izyx0co.png" 
          alt="Man Kup Logo" 
          width={140} 
          height={40} 
          className="h-8 w-auto object-contain brightness-0 invert" 
          priority
        />
      </div>

      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={cn(
              "text-xs font-body uppercase tracking-[0.2em] transition-colors hover:text-primary",
              activeSection === link.href.substring(1) ? "text-primary font-bold" : "text-muted-foreground"
            )}
          >
            {link.label}
          </a>
        ))}
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleTheme}
          className="rounded-full hover:bg-accent/20"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
      </div>

      <Button variant="outline" className="md:hidden rounded-full px-4 text-xs tracking-widest uppercase">
        Menu
      </Button>
    </nav>
  );
}
