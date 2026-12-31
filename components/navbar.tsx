
"use client"

import Logo from '@/public/WHL.png';
import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import Link from 'next/link'

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { section } from 'motion/react-client';

const menutags = ["Home", "About", "Work", "Contact"] as const; 


export default function Hero({ HomeRef, AboutRef, WorkRef, ContactRef, ScrollToSection } : any) {

  const [isActived, setIsActived] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);

    const handleMenu = (tag : string) => {
        setIsActived(tag)

        tag === "Home" ? ScrollToSection(HomeRef) : ""
        tag === "About" ? ScrollToSection(AboutRef) : ""
        tag === "Work" ? ScrollToSection(WorkRef) : ""
        tag === "Contact" ? ScrollToSection(ContactRef) : ""
    }

    useEffect(() => {
        const handleScroll = () => {
        setIsScrolled(window.scrollY > 80);
        }

        handleScroll()
        window.addEventListener("scroll", handleScroll)

        return () => {
        window.removeEventListener("scroll", handleScroll)
        }

    })

    useEffect(() => {

        const sections = [
            { name: "Home", ref: HomeRef },
            { name: "About", ref: AboutRef },
            { name: "Work", ref: WorkRef },
            { name: "Contact", ref: ContactRef}
        ];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                       const section = entry.target.getAttribute("data-section");

                        if (section) {
                            setIsActived(section);
                        }
                    }
                });
            },
            {
                root: null,
                threshold: 0,
                rootMargin: "-25% 0px -65% 0px"
            }
        );

        sections.forEach(({ name, ref }) => {
            if (ref.current) {
                ref.current.dataset.section = name;
                observer.observe(ref.current);
            }
        });
    })

    return (
        <div className={`w-full h-18 flex justify-center items-center sticky z-50 top-0 transition-all duration-200 ${isScrolled ? 'border-b border-[#ffffff]/20 backdrop-blur-3xl bg-[#000000]/20' : "border-b border-transparent"}`}>
            <nav className="w-full lg:w-320 h-full pl-10 pr-10 flex justify-between lg:justify-center items-center">
                <div className='h-full flex justify-start items-center w-[20%] gap-3'>
                    <img src={Logo.src} className='w-14'/>
                    <h3 className='text-[18px] --font-inter font-bold text-[#ffffff] hidden lg:flex'>Win Htet Lin</h3>
                </div>

                <div className='hidden lg:flex justify-center items-centers w-[60%] '>
                    <ul className='flex gap-1 justify-center border border-[#ffffff]/20 pl-1.5 pr-1.5 pt-1.5 pb-1.5 rounded-4xl bg-[#ffffff]/10'>
                        {
                            menutags.map((tag, index) => {
                                return (
                                    <li onClick={() => handleMenu(tag)} key={index} className={`font-[Inter] text-[12px] pl-3.5 pr-3.5 pt-1.5 pb-1.5 rounded-3xl cursor-pointer transition-all duration-200 ${ isActived === tag ? 'bg-[#c8f75c] text-[#000000]' : "text-[#ffffff]/70"}`}>
                                        {tag}
                                    </li>
                                )
                            })
                        }
                        <NavigationMenu>
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                <NavigationMenuTrigger className='cursor-not-allowed' disabled>More</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink render={<Link href='/resource' />}>Resource</NavigationMenuLink>
                                    <NavigationMenuLink>Blog</NavigationMenuLink>
                                    <NavigationMenuLink>Challenge</NavigationMenuLink>
                                    <NavigationMenuLink>Collbrate</NavigationMenuLink>
                                </NavigationMenuContent>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </ul>
                </div>

                <div className='w-ful lg:w-[20%] flex justify-end'>
                    <a href='/resume.pdf' target='_blank' rel='noopener noreferrer' className='pl-3.5 pr-3.5 pt-2 pb-2 text-[#ffffff]/70 bg-[#ffffff]/20 rounded-3xl text-[13px] border border-[#ffffff]/20 --font-inter cursor-pointer'>Resume</a>
                </div>
            </nav>
        </div>
    )
}
