
import Workdata from '@/assets/work.json';
import { Lumen, SayinSeMan, MeeEain, TheSilentLegacy, TheCoffeeClub, Portfolio } from '@/assets/connector';
import { BlurFade } from "@/components/ui/blur-fade";
import Link from 'next/link'

const Workcover = [Lumen, SayinSeMan, MeeEain, TheSilentLegacy, TheCoffeeClub, Portfolio];

export default function Work({WorkRef} : any) {
    return (
        <div ref={WorkRef} className="w-full h-full flex justify-center items-center mt-10 pt-20 border-b border-[#ffffff]/20 pb-20">
            <div className="w-full lg:w-320 h-full lg:pl-15 lg:pr-15">
                <header className="w-full flex flex-col items-start pl-15 pr-15 lg:pl-0">
                    <span className="text-[#c8f75c] font-[Inter] flex justify-center items-center gap-5 font-medium text-[13px]">02 <div className="w-5 h-0.5 bg-[#c8f75c]"></div>  WORK</span>

                    <div className="mt-3 w-full lg:w-150">
                        <h3 className="text-[#ffffff] font-[Inter] font-bold text-[40px] leading-10">Selected project from showcase.</h3>
                        <p className="font-[Inter] text-[15px] text-[#ffffff]/70 mt-3">I build a lot study-case projects, hackathon projects, some realworld projects with team collbration.</p>
                    </div>
                </header>

                <div className="w-full h-full lg:p-5 md:p-5 mt-10 gap-5 flex flex-wrap justify-center">
                    {
                      Workdata.map((data, index) => {
                        return (
                          <BlurFade
                            inView
                            delay={index * 0.15}
                            duration={0.6}
                            offset={20}
                            blur="8px"
                            viewport={{ once: true}}
                            direction="up"
                            key={index}>
                            <Link href={`/project/${data.name.toLowerCase().replace(/\s+/g, '-')}`}>
                              <li className='w-80 h-95 md:h-95 md:w-90 lg:h-95 lg:w-90 bg-[#ffffff]/10 ring-1 ring-[#ffffff]/20 list-none rounded-3xl flex flex-col overflow-hidden transition-all duration-300 hover:ring-1 hover:ring-[#c8f75c]/40 hover:-mt-1 maincard'>
                                <div className='h-[75%] overflow-hidden'>
                                  <div style={{ backgroundImage: `url(${ Workcover[index].src })`}} className='maincardimg w-full h-full border-b border-[#ffffff]/20 bg-cover bg-center'></div>
                                </div>

                                <div className='w-full h-[25%] pl-5 pr-5 pt-5 pb-5'>
                                  <span className='font-[LilitaOne] text-[#ffffff]/70 text-[13px] font-light'>PROJECT { index < 10 ? `0${index + 1}` : index}</span>
                                  <h3 className='text-[18px] font-[Inter] text-[#ffffff] font-bold mt-1'>{ data.name }</h3>
                                </div>
                              </li>
                            </Link>
                          </BlurFade>
                        )
                      })
                    }
                </div>
            </div>
        </div>
    )
}
