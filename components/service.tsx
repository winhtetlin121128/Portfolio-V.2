
const service = ["Modern Frontend Development", "Software Testing", "Support and fixing bugs", "UI/UX Design"]

export default function Service() {
    return (
        <div className="w-full h-screen flex justify-center items-center mt-10 pt-20">
            <div className="w-full lg:w-320 h-screen pl-15">
                <header className="w-full flex flex-col items-start">
                    <span className="text-[#c8f75c] font-[Inter] flex justify-center items-center gap-5 font-medium text-[13px]">02 <div className="w-5 h-0.5 bg-[#c8f75c]"></div>  SERVICES</span>
                    
                    <div className="mt-3 w-full lg:w-150">
                        <h3 className="text-[#ffffff] font-[Inter] font-bold text-[40px] leading-10">How can I help you build.</h3>
                        <p className="font-[Inter] text-[15px] text-[#ffffff]/70"></p>
                    </div>
                </header>
            </div>
        </div>
    )
}