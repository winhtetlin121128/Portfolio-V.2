
"use client";

import Logo from '@/public/WHL.png';
import { useEffect, useState } from 'react';
const menutags = ["Home", "About", "Work", "Challenge", "Resource"]

export default function Footer({ ScrollToSection, HomeRef, AboutRef, WorkRef } : any) {

    const handleScroll = (element : string) => {
        element === "Home" ? ScrollToSection(HomeRef) : ""
        element === "About" ? ScrollToSection(AboutRef) : ""
        element === "Work" ? ScrollToSection(WorkRef) : ""
    }
    
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <div className="w-full h-40 border-t border-[#ffffff]/20 flex justify-center">
            <footer className="w-full lg:w-320 h-full flex flex-col jusity-center pl-15 pr-15 items-center">
                <div className="w-full flex items-center justify-between border-b border-[#ffffff]/20 h-[70%] ">
                    <div className="flex gap-1 text-[#ffffff]/60 font-[Inter]">
                        <div className=''>
                            <img src={Logo.src} className='w-12'/>
                        </div>
                        <div>
                            <h3 className="text-[#ffffff] font-bold text-[18px] flex items-center">Win Htet Lin</h3>
                            <span className="text-[13px] ">Frontend Developer</span>
                        </div>
                    </div>

                    <div className='hidden md:flex lg:flex'>
                        {
                            menutags.map((element, index) => {
                                return (
                                    <li onClick={() => handleScroll(element)} key={index} className={`pl-4 pr-4 pt-1 pb-1 text-[13px] text-[#ffffff]/60 list-none cursor-pointer transition-all duration-200 hover:text-[#ffffff] `}>
                                        {element}
                                    </li>
                                )
                            })
                        }
                    </div>
                </div>
                <div className="flex justify-between w-full mt-3 pl-3 pr-3">
                    <span className="text-[#ffffff]/60 font-[Inter] text-[13px] flex items-center justify-center gap-3">&copy; {year ?? 2027} <span className='hidden md:flex lg:flex'>Win Htet Lin, All right reserved.</span></span>
                    <span className="text-[#ffffff]/60 font-[Inter] text-[13px]">Built with Next.js</span>
                </div>
            </footer>
        </div>
    )
}