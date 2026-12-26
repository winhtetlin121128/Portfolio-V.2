
"use client"

import Logo from '@/public/WHL.png';
import { useState } from 'react';
import type { RefObject } from 'react';

const menutags = ["Home", "About", "Services", "Work", "Contact", "More"] as const;


export default function Hero({ HomeRef, AboutRef, ScrollToSection } : any) {

    const [isActived, setIsActived] = useState("Home")

    const handleMenu = (tag : string) => {
        setIsActived(tag)

        tag === "Home" ? ScrollToSection(HomeRef) : ""
        tag === "About" ? ScrollToSection(AboutRef) : ""
    } 

    return (
        <div className="w-full h-18 flex justify-center items-center sticky z-50 top-0 backdrop-blur-lg border-b border-[#ffffff]/20">
            <nav className="w-full lg:w-320 h-full pl-10 pr-10 flex justify-between lg:justify-center items-center">
                <div className='h-full flex justify-start items-center w-[20%] gap-3'>
                    <img src={Logo.src} className='w-14'/>
                    <h3 className='text-[18px] --font-inter font-bold text-[#ffffff] hidden lg:flex'>Win Htet Lin</h3>
                </div>

                <div className='hidden lg:flex justify-center items-centers w-[60%] '>
                    <ul className='flex gap-1 justify-center border border-[#ffffff]/20 pl-1.5 pr-1.5 pt-1 pb-1 rounded-4xl bg-[#ffffff]/10'>
                        {
                            menutags.map((tag, index) => {
                                return (
                                    <li onClick={() => handleMenu(tag)} key={index} className={`--font-inter text-[13px] pl-3.5 pr-3.5 pt-1.5 pb-1.5 rounded-3xl cursor-pointer transition-all duration-200 ${ isActived === tag ? 'bg-[#c8f75c] text-[#000000]' : "text-[#ffffff]/70"}`}>
                                        {tag}
                                    </li>
                                )
                            })
                        }
                    </ul>
                </div>

                <div className='w-ful lg:w-[20%] flex justify-end'>
                    <button className='pl-3.5 pr-3.5 pt-2 pb-2 text-[#ffffff]/70 bg-[#ffffff]/20 rounded-3xl text-[13px] border border-[#ffffff]/20 --font-inter cursor-pointer'>Hire Me</button>
                </div>
            </nav>
        </div>
    )
}