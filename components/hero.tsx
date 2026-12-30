"use client"

import { GridPattern  } from '@/components/ui/grid-pattern';
import { cn } from "@/lib/utils";

import { GitHub, Linkedin, Telegram, Whatsapp } from '@/assets/connector';
const Icon = [GitHub, Linkedin, Telegram, Whatsapp];
const IconText = ["GitHub", "Linkedin", "Telegram", "Whatsapp"]
import Me from '@/public/image5.png';
import Location from '@/public/map.png';
import Code from '@/public/code.png';

import { motion } from 'motion/react';


export default function Hero({ HomeRef, WorkRef, ScrollToSection }: any) {

    const links = {
        GitHub: process.env.NEXT_PUBLIC_GITHUB_URL,
        Linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL,
        Whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL,
        Telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL,
    };

    const handlecontact = (data: string) => {
        const url = links[data as keyof typeof links];

        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        }
    }

    return (
        <div ref={ HomeRef } className="w-full h-full relative flex justify-center items-center pb-20 border-b border-[#ffffff]/20">
            <div className="w-full lg:w-320 h-full">
                <GridPattern
                    width={60}
                    height={60}
                    x={-1}
                    y={-1}
                    className={cn(
                    "[mask-image:radial-gradient(400px_circle_at_top,#1a1c1d,transparent)]",
                    "absolute inset-0 h-full w-full"
                    )}
                />

                <div className='relative w-full h-full flex flex-col lg:flex-row justify-center gap-20 lg:gap-1 pl-15 pr-10 pt-20'>
                    <div className='w-full lg:w-[50%] flex flex-col items-center lg:items-start lg:pr-10'>
                        <span className='text-[#ffffff] font-[Inter] text-[13px] pl-4 pr-4 pt-1 pb-1 border border-[#ffffff]/20 rounded-3xl bg-[#ffffff]/10 flex items-center justify-center gap-3'><div className='w-1.5 h-1.5 bg-green-400 rounded-[50px]'></div> AVAILABLE FOR FRONTEND</span>
                        <span className='text-[#ffffff]/60 font-[Inter] text-[15px] mt-10'>HI, I'M WIN HTET LIN</span>
                        <h3 className='text-[#ffffff] font-[Inter] text-[50px] font-bold leading-15 mt-5 text-center lg:text-start w-full'>Frontend Developer building <span className='text-[#c8f75c]'>clean</span>, responsive web experiences.</h3>
                        <p className='text-[#ffffff]/70 text-[15px] --font-inter lg:w-130 mt-3 text-center lg:text-start w-full'>Hi, I'm Win Htet Lin - a frontend developer with 1+ years of experience in React, Shadci, TailwindCss and Next.js, Knowledge in Node.js, Express and Prisma. I've built responsive, user-friendly apps and I'm passionate about clean, efficient UI that works seamlessly across devices.</p>

                        <div className='flex mt-10 gap-3'>
                            <button onClick={() => ScrollToSection(WorkRef)} className='pl-5 pr-5 pt-1.5 pb-1.5 rounded-[50px] boder border-transparent bg-[#c8f75c] text-[#000000] font-[LilitaOne] text-[15px] cursor-pointer'>View My Work</button>
                            <a href='/resume.pdf' target='_blank' rel='noopener noreferrer' className='pl-5 pr-5 pt-1.5 pb-1.5 rounded-[50px] bg-transparent border border-[#ffffff]/20 text-[#ffffff]/80 font-[LilitaOne] text-[15px] cursor-pointer'>Get Resume</a>
                        </div>

                        <div className='flex justify-center items-center mt-15 font-[Inter] gap-3 text-[#ffffff]/80'>
                            <ul className='flex gap-2'>
                                {
                                    Icon.map((data, index) => {
                                        return(
                                            <li onClick={() => handlecontact(IconText[index])} key={index} className='w-9 h-9 rounded-[50px] border border-[#ffffff]/20 flex justify-center items-center bg-[#ffffff]/10 cursor-pointer'>
                                                <img src={data.src} className='w-4' alt={IconText[index]}/>
                                            </li>
                                        )
                                    })
                                }
                            </ul>

                            <div className='h-[80%] w-0.5 bg-[#ffffff]/20 ml-5 mr-5'></div>

                            <span className='text-[12px] font-[Inter] font-medium text-center md:text-start lg:text-start'>1+ EXPERIENCE</span>
                        </div>
                    </div>

                    <motion.div
                    initial = {{ opacity: 0, y: 50 }}
                    animate = {{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.30, duration: 1 }}
                    className='w-full lg:-[50%] flex justify-center items-center relative scale-[0.63] md:scale-[1] lg:scale-[1]'>
                        <div className='w-100 h-100 border border-[#ffffff]/20 bg-[#ffffff]/5 rounded-4xl flex justify-center items-center lg:ml-10 shadow-[0_0_40px_rgba(190,242,100,0.15)]'>
                            <div style={{ backgroundImage: `url(${Me.src})`}} className='w-95 h-95 bg-cover bg-center rounded-2xl'></div>
                        </div>

                        <div className='absolute w-100 h-100 pt-10 pb-10'>
                            <div className='h-10 flex justify-end items-center pr-0 -mr-12'>
                                <span className='bg-[#1d1f24] text-[#ffffff]/80 pl-3 pr-3 pt-1.5 pb-1.5 rounded-3xl font-[Inter] text-[13px] ring-1 ring-[#ffffff]/20 flex items-center justify-center gap-2'><div className='w-1.5 h-1.5 rounded-[50px] bg-[#c8f75c]'></div>React · Next.js</span>
                            </div>

                            <div className='flex justify-between items-center mt-55 '>
                                <li className='bg-[#1d1f24] rounded-2xl pl-4 pr-4 pt-2 pb-2 ring-1 ring-[#ffffff]/20 flex items-center gap-3 -ml-8'>
                                    <div className='hidden md:flex lg:flex w-10 h-8 justify-center items-center bg-[#c8f75c] rounded-md font-[Inter] text-[13px]'><img src={Code.src} className='w-4 h-4'/></div>
                                    <div className='h-full w-30 lg:w-full md:w-full'>
                                        <span className=' text-[#ffffff] h-full rounded-3xl font-[Inter] text-[16px] flex items-center justify-start gap-2 font-bold'>1+ year</span>
                                        <span className=' text-[#ffffff]/60 h-full rounded-3xl font-[Inter] text-[11px] flex items-center justify-start gap-2'>Frontend experience</span>
                                    </div>
                                </li>

                                <li className='list-none pt-2 pb-2 pl-4 pr-4 bg-[#1d1f24] text-[#ffffff]/80 rounded-xl text-[13px] font-[Inter] -mt-25 -mr-19  ring-1 ring-[#ffffff]/20 flex justify-center items-center gap-2'><img src={Location.src} className='w-3 h-3'/>Yangon</li>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
