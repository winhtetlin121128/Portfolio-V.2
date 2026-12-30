
import Mi from '@/public/image5.png';

// const Frontend = ["HTML5", "CSS3", "JavaScript", "Bootstrap", "TailwindCss", "React", "Next.js"];

const Frontend = [
    {
        "name" : "HTML5",
        "progress" : 70
    },

    {
        "name" : "CSS3",
        "progress" : 80
    },

    {
        "name" : "Bootstrap",
        "progress" : 70
    },

    {
        "name" : "TailwindCss",
        "progress" : 80
    },

    {
        "name" : "React",
        "progress" : 50
    },

    {
        "name" : "Next.js",
        "progress" : 50
    },

    {
        "name" : "Shacn/Ui",
        "progress" : 65
    }
]
const Backend = [
    {
        "name" : "Node.js",
        "progress" : 5
    },

    {
        "name" : "Express",
        "progress" : 5
    },

    {
        "name" : "Nest.js",
        "progress" : 3
    },

    {
        "name" : "Prisma",
        "progress" : 10
    },

    {
        "name" : "PostgreSQL",
        "progress" : 30
    },

    {
        "name" : "Mongo",
        "progress" : "20"
    }
];

const Language = [
    {
        "name" : "JavaScript",
        "progress" : 60
    },

    {
        "name" : "TypeScript",
        "progress" : 40
    }
]

const Tools = ["Git & GitHub", "Figma", "VS Code", "Postman", "Vercel", "Railway", "Neon"]
import { motion } from 'motion/react';
const IconText = ["GitHub", "Linkedin", "Telegram", "Whatsapp"]

//animate
const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const items = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

import { GitHub, Linkedin, Telegram, Whatsapp } from '@/assets/connector';
const Icon = [GitHub, Linkedin, Telegram, Whatsapp ];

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

export default function About({ AboutRef } : any) {
    return (
        <div ref={AboutRef} className="w-full h-full pb-30 flex items-center justify-center pt-10 border-b border-[#ffffff]/20">
            <div className="w-full lg:w-320 h-full pl-15 pt-20 pb-20 pr-15">
                <header className="w-full flex flex-col items-start">
                    <span className="text-[#c8f75c] font-[Inter] flex justify-center items-center gap-5 font-medium text-[13px]">01 <div className="w-5 h-0.5 bg-[#c8f75c]"></div>  ABOUT</span>

                    <div className="mt-3 w-full lg:w-150">
                        <h3 className="text-[#ffffff] font-[Inter] font-bold text-[40px] leading-10">A frontend developer - build with care.</h3>
                        <p className="font-[Inter] text-[15px] text-[#ffffff]/70"></p>
                    </div>
                </header>

                <div className="flex flex-col lg:flex-row w-full mt-10 gap-10 lg:gap-0">
                    <div className="w-full lg:w-[40%] h-full hidden lg:flex md:flex justify-center">
                        <div className="flex w-100 lg:w-100 h-90.5 bg-[#ffffff]/5 rounded-2xl flex-col items-center gap-3 border border-[#ffffff]/20 pt-2.5 shadow-[0_0_40px_rgba(190,242,100,0.15)]">
                            <div style={{ backgroundImage: `url(${Mi.src})`}} className="w-95 h-65 bg-cover bg-bottom rounded-xl"></div>

                            <div className='w-95 h-17 p-2.5 bg-[#1d1f24] rounded-xl flex justify-between ring ring-[#ffffff]/20'>
                                <div className='flex flex-col'>
                                    <h3 className='text-[#ffffff] font-[LilitaOne] font-bold text-[17px]'>Win Htet Lin</h3>
                                    <span className='text-[#ffffff]/70 text-[13px] font-light font-[Inter]'>Frontend Developer</span>
                                </div>

                                <div className='h-full flex items-start'>
                                    <span className='text-[#ffffff] font-[Inter] text-[12px] pl-4 pr-4 pt-1 pb-1 bg-[#ffffff]/10 rounded-3xl flex items-center justify-center gap-3 ring-1 ring-[#ffffff]/20'><div className='w-1.5 h-1.5 bg-yellow-400 rounded-[50px]'></div>Frontend Avaliable</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Second Box */}
                    <div className="w-full lg:w-[60%] h-full text-[#ffffff]/70 md:pr-15 lg:pr-15 flex flex-col gap-5">
                        <h3 className='font-[Inter] text-[#ffffff] text-[17px]'>Experienced in frontend development with React, Next.js and etc..., backend knowledge with Node.js, Express, Nest.js and Prisma, database knowledge in PostgreSQL and Mongo.</h3>
                        <p className='font-[Inter] text-[15px] leading-6'>I'm a frontend developer who cares deeply about clean code, smooth interactions, and building interfaces that feel fast and intuitive.</p>
                        <p className='font-[Inter] text-[15px] leading-6'>I turn designs and ideas into responsive, production-ready web apps - specializing in React, Next.js, and modern UI systems—plus full-stack tools and mobile apps when a project calls for it.</p>
                        <p className='font-[Inter] text-[15px] leading-6'>Currently open to freelance projects, landing pages, and custom web apps. My goal is to ship reliable software that solves real problems and looks sharp on every screen.</p>

                        <div className='flex gap-5'>
                            <a href='/resume.pdf' target='_blank' rel='noopener noreferrer' className='bg-[#ffffff] text-[#000000] font-[Inter] pl-5 pr-5 pt-1.5 pb-1.5 rounded-3xl text-[13px] font-medium'>Get Resume</a>

                            <ul className='flex gap-2'>
                                {
                                    Icon.map((data, index) => {
                                        return(
                                            <li onClick={() => handlecontact(IconText[index])} key={index} className='w-9 h-9 rounded-[50px] border border-[#ffffff]/20 flex justify-center items-center bg-[#ffffff]/10 cursor-pointer'>
                                                <img src={data.src} className='w-4'/>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        </div>
                    </div>
                </div>

                {/* TimeLine */}
                <div className='w-full gap-10 lg:gap-0 md:gap-0 grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 items-center mt-14 lg:h-10 rounded-xl'>
                    <div className='col-span-2 h-full flex justify-start pl-8 items-center font-[Inter]'>
                        <div>
                            <span className='text-[#ffffff]/70 text-[12px] font-light border-l lg:border-none border-[#ffffff]/20'>LOCATION</span>
                            <p className='text-[#ffffff] text-[13px] font-medium'>Yangon, Myanmar</p>
                        </div>
                    </div>

                    <div className='col-span-2 h-full border-l border-[#ffffff]/20 flex justify-start pl-8 items-center font-[Inter]'>
                        <div>
                            <span className='text-[#ffffff]/70 text-[12px] font-light'>NATIONALITY</span>
                            <p className='text-[#ffffff] text-[13px] font-medium'>Myanmar</p>
                        </div>
                    </div>

                    <div className='col-span-2 h-full border-l border-[#ffffff]/20 flex justify-start pl-8 items-center font-[Inter]'>
                        <div>
                            <span className='text-[#ffffff]/70 text-[12px] font-light'>EDUCATION</span>
                            <p className='text-[#ffffff] text-[13px] font-medium'>Strategy First College</p>
                        </div>
                    </div>

                    <div className='col-span-2 h-full border-l border-[#ffffff]/20 flex justify-start pl-8 items-center font-[Inter]'>
                        <div>
                            <span className='text-[#ffffff]/70 text-[12px] font-light'>FREELANCE</span>
                            <p className='text-[#c8f75c] text-[13px] font-medium'>Available</p>
                        </div>
                    </div>

                    <div className='col-span-2 h-full border-l border-[#ffffff]/20 flex justify-start pl-8 items-center font-[Inter]'>
                        <div>
                            <span className='text-[#ffffff]/70 text-[12px] font-light'>DREGREE</span>
                            <p className='text-[#ffffff] text-[13px] font-medium'>GED</p>
                        </div>
                    </div>

                    <div className='col-span-2 border-l border-[#ffffff]/20 h-full flex justify-start pl-8 items-center font-[Inter]'>
                        <div>
                            <span className='text-[#ffffff]/70 text-[12px] font-light'>Shipped</span>
                            <p className='text-[#ffffff] text-[13px] font-medium'>3+ Products</p>
                        </div>
                    </div>

                    
                </div>

                {/* Skills & Tools  */}
                <div className='w-full mt-20 items-center'>
                    <header className='w-full'>
                        <h3 className="font-[Inter] text-[#ffffff] text-[25px] font-bold ">Skill & Tools</h3>
                    </header>

                    <div className='w-full items-start gap-3 grid grid-cols-1 lg:grid-cols-12 mt-10'>
                        <div className='col-span-4 rounded-2xl p-5 h-ful bg-[#ffffff]/10 ring-1 ring-[#ffffff]/20'>
                            <h3 className='text-[#ffffff] font-[Inter]'>Frontend</h3>

                            <ul className='flex flex-col mt-5'>
                                {
                                    Frontend.map((data, index) => {
                                        return (
                                            <li key={index} className='flex flex-col justify-center gap-1 pt-1.5 pb-1.5 w-full'>
                                                <div className='flex justify-between'>
                                                    <span className='w-[30%] text-[#ffffff]/70 text-[13px] font-[Inter]'>{data.name}</span>
                                                    <span className=' text-[#ffffff]/70 text-[12px] font-[Inter]'>{data.progress}%</span>
                                                </div>
                                                <div className='w-full flex items-center justify-start mt-3'>
                                                    <motion.div
                                                    initial = {{ width: 0 }}
                                                    whileInView={{ width: `${data.progress}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1 }}
                                                    className={`bg-[#c8f75c] h-1.5 rounded-3xl`}></motion.div>
                                                </div>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        </div>

                        {/* Backend */}
                        <div className='col-span-4 rounded-2xl p-5  bg-[#ffffff]/10 ring-1 ring-[#ffffff]/20'>
                            <h3 className='text-[#ffffff] font-[Inter]'>Backend</h3>

                            <ul className='flex flex-col mt-5'>
                                {
                                    Backend.map((data, index) => {
                                        return (
                                            <li key={index} className='flex flex-col justify-center gap-1 pt-1.5 pb-1.5 w-full'>
                                                <div className='flex justify-between'>
                                                    <span className='w-[30%] text-[#ffffff]/70 text-[13px] font-[Inter]'>{data.name}</span>
                                                    <span className=' text-[#ffffff]/70 text-[13px] font-[Inter]'>{data.progress}%</span>
                                                </div>
                                                <div className='w-full flex items-center justify-start mt-3'>
                                                    <motion.div
                                                    initial = {{ width: 0 }}
                                                    whileInView={{ width: `${data.progress}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1 }}
                                                    className={`bg-[#c8f75c] h-1.5 rounded-3xl`}></motion.div>
                                                </div>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                        </div>

                        <div className='flex flex-col col-span-4 gap-3'>
                            {/* Language */}
                            <div className='w-full rounded-2xl p-5 bg-[#ffffff]/10 ring-1 ring-[#ffffff]/20'>
                                <h3 className='text-[#ffffff] font-[Inter]'>Languages</h3>

                                <ul className='flex flex-col mt-5'>
                                    {
                                        Language.map((data, index) => {
                                            return (
                                                <li key={index} className='flex flex-col justify-center gap-1 pt-1.5 pb-1.5 w-full'>
                                                    <div className='flex justify-between'>
                                                        <span className='w-[30%] text-[#ffffff]/70 text-[13px] font-[Inter]'>{data.name}</span>
                                                        <span className=' text-[#ffffff]/70 text-[13px] font-[Inter]'>{data.progress}%</span>
                                                    </div>
                                                    <div className='w-full flex items-center justify-start mt-3'>
                                                        <motion.div
                                                        initial = {{ width: 0 }}
                                                        whileInView={{ width: `${data.progress}%` }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1 }}
                                                        className={`bg-[#c8f75c] h-1.5 rounded-3xl`}></motion.div>
                                                    </div>
                                                </li>
                                            )
                                        })
                                    }
                                </ul>
                            </div>

                            {/* Tools */}
                            <div className='w-full rounded-2xl p-5  bg-[#ffffff]/10 ring-1 ring-[#ffffff]/20'>
                                <h3 className='text-[#ffffff] font-[Inter]'>Tools</h3>

                                <motion.ul
                                variants={container}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.15 }}
                                className='flex mt-5 w-full flex-wrap gap-2'>
                                    {
                                        Tools.map((tool, index) => {
                                            return (
                                                <motion.li variants={items} key={index} className='text-[#ffffff]/70 flex pl-3 pr-3 pt-1 pb-1 bg-[#ffffff]/10 rounded-3xl text-[13px] ring-1 ring-[#ffffff]/20 shadow-md shadow-[#ffffff]/5'>{tool}</motion.li>
                                            )
                                        })
                                    }
                                </motion.ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
