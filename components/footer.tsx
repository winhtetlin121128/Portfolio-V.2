
import Logo from '@/public/WHL.png';
const menutags = ["Home", "About", "Work", "Challenge", "Resource"]

export default function Footer() {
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

                    <div className='flex'>
                        {
                            menutags.map((element, index) => {
                                return (
                                    <li key={index} className='pl-4 pr-4 pt-1 pb-1 text-[13px] text-[#ffffff]/60 list-none'>
                                        {element}
                                    </li>
                                )
                            })
                        }
                    </div>
                </div>
                <div className="flex justify-between w-full mt-3 pl-3 pr-3">
                    <span className="text-[#ffffff]/60 font-[Inter] text-[13px]">&copy; 2026 Win Htet Lin, All right reserved.</span>
                    <span className="text-[#ffffff]/60 font-[Inter] text-[13px]">Built with Next.js</span>
                </div>
            </footer>
        </div>
    )
}