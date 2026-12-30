
"use client"

import Navbar from '@/components/navbar';
import Herosection from '@/components/hero';
import Aboutsection from '@/components/about';
import Worksection from '@/components/work';
import Contactsection from '@/components/contact';
import Footer from '@/components/footer';

import { motion, AnimatePresence } from 'motion/react';
import type { RefObject } from "react";
import Lenis from 'lenis';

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

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time : number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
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
  const WorkRef = useRef(null);
  const ContactRef = useRef(null);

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
              <TypingAnimation>&gt; Welcome to my portfolio.</TypingAnimation>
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
            className="w-full h-full -mt-18"
          >
            <Navbar
            ScrollToSection = { ScrollToSection }
            HomeRef = { HomeRef }
            AboutRef = {AboutRef}
            WorkRef = {WorkRef}
            ContactRef = {ContactRef}
            />
            <Herosection
            HomeRef = { HomeRef }
            WorkRef = {WorkRef}
            ScrollToSection = {ScrollToSection}
            />
            <Aboutsection
            AboutRef = {AboutRef}
            />
            <Worksection 
            WorkRef = {WorkRef}
            />
            <Contactsection
            ContactRef = {ContactRef}
            />
            <Footer 
            ScrollToSection = {ScrollToSection}
            HomeRef = {HomeRef}
            AboutRef = {AboutRef}
            WorkRef = {WorkRef}
            />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}
