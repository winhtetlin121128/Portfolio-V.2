
"use client"

import Navbar from '@/components/navbar';
import Herosection from '@/components/hero';
import Servicesection from '@/components/service';
import Aboutsection from '@/components/about';
import Worksection from '@/components/work';

import { motion, AnimatePresence } from 'motion/react';
import type { RefObject } from "react";

import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal"
import { useState, useEffect, useRef } from 'react';

export default function App() {

  const [showTerminal, setShowTerminal] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTerminal(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  // Scroll to section
  const ScrollToSection = (ref: RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const HomeRef = useRef(null);
  const AboutRef = useRef(null);


  return (
    <div className="w-full h-full bg-[#07080a]">
      <AnimatePresence mode="wait">

        {showTerminal ? (
          <motion.div
            key="terminal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="w-full h-screen flex justify-center items-center"
          >
            <Terminal>
              <TypingAnimation>&gt; pnpm dlx winhtetlin@latest</TypingAnimation>
              <AnimatedSpan>&gt; Loading projects &amp; case studies...</AnimatedSpan>
              <AnimatedSpan>&gt; Initializing React, TypeScript &amp; Tailwind UI.</AnimatedSpan>
              <AnimatedSpan>&gt; Ready for work &amp; client inquiries.</AnimatedSpan>
              <TypingAnimation>Success! Welcome to my portfolio.</TypingAnimation>
            </Terminal>
          </motion.div>
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut"
            }}
            className="w-full h-full"
          >
            <Navbar 
            ScrollToSection = { ScrollToSection }
            HomeRef = { HomeRef }
            AboutRef = {AboutRef}
            />
            <Herosection 
            HomeRef = { HomeRef }
            />
            <Aboutsection 
            AboutRef = {AboutRef}
            />
            <Servicesection />
            <Worksection />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}
