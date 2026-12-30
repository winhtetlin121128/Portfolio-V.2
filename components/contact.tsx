
import { GitHub, Linkedin, Telegram, Whatsapp } from '@/assets/connector';
import Location from '@/public/map.png';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const items = [
  { label: "E-commerce", value: "E-commerce" },
  { label: "Landing", value: "Landing" },
  { label: "Job Hiring", value: "Job Hiring" },
  { label: "Customize", value: "Customize" },
]


const Social = ["GitHub", "Linkedin", "Telegam", "Whatsapp"];
const Icon = [GitHub, Linkedin, Telegram, Whatsapp];


export default function Contact({ ContactRef } : any) {

    const links = {
        GitHub: process.env.NEXT_PUBLIC_GITHUB_URL,
        Linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL,
        Whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL,
        Telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL,
    };

    const handlecontact = (element: string) => {
        const url = links[element as keyof typeof links];

        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        }
    }

    return (
        <div ref={ContactRef} className="w-full h-full flex justify-center">
            <div className="w-full h-full lg:w-320 lg:pl-15 lg:pr-15 pt-20 pb-20">
                <header className="w-full flex flex-col items-start pl-15 pr-10">
                    <span className="text-[#c8f75c] font-[Inter] flex justify-center items-center gap-5 font-medium text-[13px]">03 <div className="w-5 h-0.5 bg-[#c8f75c]"></div>  Contact</span>

                    <div className="mt-3 w-full lg:w-150">
                        <h3 className="text-[#ffffff] font-[Inter] font-bold text-[40px] leading-10">Let's build something great together.</h3>
                        <p className="font-[Inter] text-[15px] text-[#ffffff]/70"></p>
                    </div>
                </header>

                <div className="w-full h-full flex justify-center mt-20">
                    <div className="w-[90%] lg:w-230 lg:h-130 rounded-3xl ring-1 ring-[#ffffff]/20 flex flex-col lg:flex-row justify-center pt-10 pb-10 lg:p-0">
                        <div className="w-full lg:w-[50%] h-full pl-10 flex flex-col justify-center">
                            <ul className="flex flex-col gap-5">
                                {
                                    Social.map((element, index) => {
                                        return (
                                            <li onClick={() => handlecontact(element)} key={index} className="w-[90%] lg:w-[75%] h-14 list-none ring-1 ring-[#ffffff]/20 bg-[#ffffff]/10 rounded-[12px] flex items-center justify-start gap-5 pl-2 cursor-pointer">
                                                <div className="w-9 h-9 ring-1 ring-[#ffffff]/20 rounded-sm flex items-center justify-center"><img src={Icon[index].src} className='w-4 h-4 rounded-[2px]'/></div>
                                                <span className="text-[#ffffff]/70 font-[Inter] text-[15px] font-medium">{element}</span>
                                            </li>
                                        )
                                    })
                                }
                            </ul>

                            <button className="bg-[#c8f75c] w-[90%] lg:w-60  pb-2 pt-2 rounded-3xl mt-10 font-[Inter] text-[15px] text-center ring-1 ring-[#ffffff]/20 shadow-lg shadow-[#ffffff]/20 font-medium">winhtetlin162026@gmail.com</button>
                            <div className='flex justiy-center items-center mt-8 gap-10'>
                                <span className='text-[#ffffff] flex items-center justify-center gap-3'><img src={Location.src} className='w-3 h-3'/>Yangon, Myanmar</span>
                                <span className='text-[#ffffff] flex items-center justify-center gap-3'><div className='w-1 h-1 rounded-[50px] bg-[#c8f75c]'></div>Open to new work</span>
                            </div>
                        </div>

                        <div className='w-full lg:w-[50%] flex items-start pt-10 justify-center'>
                            <form action="submit" className="w-[80%] rounded-3xl flex flex-col items-center lg:-mr-10">

                                <label className='text-[#ffffff]/70 w-full pl-8 text-[13px] mb-1'>Fullname</label>
                                <Input placeholder='username'/>

                                <label className='text-[#ffffff]/70 w-full pl-8 text-[13px] mb-1 mt-5'>Email</label>
                                <Input placeholder='enter your email'/>

                                <label className='text-[#ffffff]/70 w-full pl-8 text-[13px] mb-1 mt-5'>Number ( optional )</label>
                                <Input placeholder='+123456789'/>

                                <label className='text-[#ffffff]/70 w-full pl-8 text-[13px] mb-1 mt-5'>Select Type</label>
                                <Select items={items}>
                                    <SelectTrigger className="w-[80%] border-[#ffffff]/20  text-[#ffffff]/60">
                                        <SelectValue placeholder="select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                        {items.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                            </SelectItem>
                                        ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>

                                <button className='bg-[#ffffff] w-[80%] pb-1.5 pt-1.5 rounded-md text-[13px] font-[Inter] mt-5 cursor-pointer'>Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}