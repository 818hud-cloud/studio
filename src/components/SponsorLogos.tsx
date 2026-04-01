"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function SponsorLogos() {
  const { scrollYProgress } = useScroll({
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const sponsors = [
    {
      name: "NBA",
      svg: (
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="60" fill="#C8102E"/>
          <path d="M25 15 L25 45 L30 45 L30 35 L40 35 L40 30 L30 30 L30 20 L45 20 L45 15 Z" fill="white"/>
          <path d="M55 20 L55 45 L60 45 L60 20 L70 20 L70 45 L75 45 L75 15 L55 15 Z" fill="white"/>
          <path d="M80 25 L80 45 L85 45 L85 25 L90 25 L90 20 L75 20 L75 25 Z" fill="white"/>
        </svg>
      )
    },
    {
      name: "WNBA",
      svg: (
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="60" fill="#FF6B6B"/>
          <path d="M20 15 L20 45 L25 45 L25 25 L35 25 L35 45 L40 45 L40 15 Z" fill="white"/>
          <path d="M50 20 L50 45 L55 45 L55 30 L65 45 L70 45 L70 20 L65 20 L65 35 L55 20 Z" fill="white"/>
          <path d="M80 15 L80 45 L85 45 L85 15 Z" fill="white"/>
        </svg>
      )
    },
    {
      name: "NHL",
      svg: (
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="60" fill="#002654"/>
          <path d="M25 20 L25 40 L35 40 L40 35 L40 25 L35 20 Z M30 25 L35 25 L35 35 L30 35 Z" fill="white"/>
          <path d="M50 15 L50 45 L55 45 L55 30 L65 45 L70 45 L70 15 L65 15 L65 30 L55 15 Z" fill="white"/>
          <path d="M80 20 L80 40 L90 40 L90 35 L85 35 L85 25 L90 25 L90 20 Z" fill="white"/>
        </svg>
      )
    },
    {
      name: "Disney",
      svg: (
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="60" fill="#0033A0"/>
          <path d="M30 25 C30 20 35 15 40 15 C45 15 50 20 50 25 C50 30 45 35 40 35 C35 35 30 30 30 25 Z" fill="white"/>
          <path d="M55 20 L55 40 L60 40 L60 25 L70 40 L75 40 L75 20 L70 20 L70 35 L60 20 Z" fill="white"/>
          <path d="M25 45 C25 45 30 40 35 45 C40 50 45 45 45 45" stroke="white" strokeWidth="2" fill="none"/>
        </svg>
      )
    },
    {
      name: "US Army",
      svg: (
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="60" fill="#4B5320"/>
          <path d="M50 15 L60 25 L60 35 L50 45 L40 35 L40 25 Z" fill="white"/>
          <path d="M50 20 L55 25 L55 35 L50 40 L45 35 L45 25 Z" fill="#4B5320"/>
          <path d="M25 25 L25 35 L30 35 L30 25 Z" fill="white"/>
          <path d="M70 25 L70 35 L75 35 L75 25 Z" fill="white"/>
        </svg>
      )
    },
    {
      name: "MLB",
      svg: (
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="60" fill="#041E42"/>
          <path d="M30 20 L30 40 L35 40 L35 30 L45 30 L45 40 L50 40 L50 20 L45 20 L45 25 L35 25 L35 20 Z" fill="white"/>
          <path d="M60 15 L60 45 L65 45 L65 30 L75 45 L80 45 L80 15 L75 15 L75 30 L65 15 Z" fill="white"/>
        </svg>
      )
    },
    {
      name: "NASCAR",
      svg: (
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="60" fill="#FFD700"/>
          <path d="M20 25 L20 35 L80 35 L80 25 Z" fill="#FF0000"/>
          <path d="M25 30 L75 30" stroke="white" strokeWidth="2"/>
          <path d="M30 20 L30 40 L35 40 L35 20 Z" fill="#FF0000"/>
          <path d="M65 20 L65 40 L70 40 L70 20 Z" fill="#FF0000"/>
        </svg>
      )
    },
    {
      name: "NCAA",
      svg: (
        <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="60" fill="#00471B"/>
          <path d="M25 15 L25 45 L30 45 L30 25 L40 25 L40 45 L45 45 L45 15 Z" fill="white"/>
          <path d="M55 20 L55 45 L60 45 L60 30 L70 45 L75 45 L75 20 L70 20 L70 35 L60 20 Z" fill="white"/>
          <circle cx="85" cy="30" r="8" fill="white"/>
          <circle cx="85" cy="30" r="5" fill="#00471B"/>
        </svg>
      )
    }
  ];

  return (
    <motion.section 
      style={{ y, opacity }}
      className="py-20 px-8 md:px-24 bg-black border-y border-white/10 relative overflow-hidden"
    >
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-headline text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-4">
            Trusted Partners
          </h2>
          <p className="font-body text-lg text-white/70 max-w-2xl mx-auto">
            Officially licensed by the world's most prestigious sports and entertainment organizations
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
          {sponsors.map((sponsor, index) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.1,
                rotateY: 10,
                transition: { duration: 0.3 }
              }}
              className="flex items-center justify-center h-20 group"
            >
              <div className="relative">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-white/10 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Logo container */}
                <div className="relative bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 group-hover:border-white/30 transition-all duration-300">
                  <div className="w-24 h-16 flex items-center justify-center">
                    {sponsor.svg}
                  </div>
                </div>
                
                {/* Brand name */}
                <p className="text-center mt-2 text-white/60 text-sm font-medium group-hover:text-white transition-colors duration-300">
                  {sponsor.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative elements */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent w-full"
        />
      </div>
    </motion.section>
  );
}
