import Image from "next/image"

export const BlockInfo = () => {
    return (
        <div className="flex flex-col w-[100%] gap-[16px] mt-[16px]">
            <div className="flex items-center gap-[10px]">
                <div className="w-[91px] h-[91px] custom-shadow aspect-square rounded-[10px] bg-[#318497]"></div>
                <div className="flex flex-col w-[100%] text-[#ffffff] text-[14px]">
                    <div className="flex w-[100%] items-center justify-between">
                        Durov’s Cap
                        <p className="m-[0px] text-[#318497]">#3409</p>
                    </div>
                    <div className="flex flex-col gap-[5px]">
                        <div className="flex w-[100%] items-center justify-between">
                        <div className="flex flex-col leading-[12px]">
                            Corkwood
                            <p className="text-[8px] m-[0px] text-[#5A5C5E]">Model</p>
                        </div>
                        <div className="flex items-center justify-center h-[21px] custom-shadow w-[31px] py-[3px] text-[10px] text-[#ffffff] rounded-[20px] bg-[#318497]">
                            2%
                        </div>
                    </div>
                    <div className="flex w-[100%] items-center justify-between">
                        <div className="flex flex-col leading-[12px]">
                            Black
                            <p className="text-[8px] m-[0px] text-[#5A5C5E]">Backdrop</p>
                        </div>
                        <div className="flex items-center justify-center h-[21px] custom-shadow w-[31px] py-[3px] text-[10px] text-[#ffffff] rounded-[20px] bg-[#318497]">
                            0.3%
                        </div>
                    </div>
                    <div className="flex w-[100%] items-center justify-between">
                        <div className="flex flex-col leading-[12px]">
                            Hand of God 
                            <p className="text-[8px] m-[0px] text-[#5A5C5E]">Symbol</p>
                        </div>
                        <div className="flex items-center justify-center h-[21px] custom-shadow w-[31px] py-[3px] text-[10px] text-[#ffffff] rounded-[20px] bg-[#318497]">
                            2%
                        </div>
                    </div>
                    </div>
                </div>
            </div>
            
               
            <div className="flex w-[100%] cursor-pointer custom-shadow items-center justify-center gap-[7px] h-[30px] text-[12px] text-[#ffffff] rounded-[6px] bg-[#42484A]">
                Забрать
            </div>
        
        </div>
    )
}